import React, { useState, useEffect } from 'react';
import axios from 'axios';
import TaskNavbar from '../components/TaskNavbar';
import KanbanBoard from '../components/KanbanBoard';
import TaskListView from '../components/TaskListView';
import TaskTableView from '../components/TaskTableView';
import TaskDetailModal from '../components/TaskDetailModal';
import CreateTaskModal from '../components/CreateTaskModal';
import TaskOverview from '../components/TaskOverview';

const API_URL = 'https://pupa-intern.onrender.com/api/tasks';

const Task = ({ user }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [view, setView] = useState('overview');
    const [taskData, setTaskData] = useState({
        todo: [],
        inProgress: [],
        done: []
    });

    const [selectedTask, setSelectedTask] = useState(null);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [activeColumnTitle, setActiveColumnTitle] = useState('');

    useEffect(() => {
        if (user) {
            fetchTasks();
        }
    }, [user]);

    const fetchTasks = async () => {
        try {
            const userId = user?.id || user?._id;
            const response = await axios.get(`${API_URL}?userId=${userId}`);
            const tasks = response.data;

            setTaskData({
                todo: tasks.filter(t => t.column === 'todo'),
                inProgress: tasks.filter(t => t.column === 'inProgress'),
                done: tasks.filter(t => t.column === 'done')
            });
        } catch (error) {
            console.error('Error fetching tasks:', error);
        }
    };

    const handleCreateTask = async (newTask) => {
        const columnId = activeColumnTitle === 'To do' ? 'todo' : (activeColumnTitle === 'In Progress' ? 'inProgress' : 'done');
        const userId = user?.id || user?._id;

        try {
            const response = await axios.post(API_URL, {
                ...newTask,
                column: columnId,
                userId,
                assignees: [userId]
            });
            const savedTask = response.data;

            setTaskData(prev => ({
                ...prev,
                [columnId]: [...prev[columnId], savedTask]
            }));
            setIsCreateModalOpen(false);
        } catch (error) {
            console.error('Error creating task:', error);
            alert('Failed to create task.');
        }
    };

    const handleUpdateTask = (updatedTask) => {
        setTaskData(prev => {
            const newCols = { ...prev };
            for (const col in newCols) {
                newCols[col] = newCols[col].map(t => (t._id || t.id) === (updatedTask._id || updatedTask.id) ? updatedTask : t);
            }
            return newCols;
        });
        setSelectedTask(updatedTask);
    };

    const handleDeleteTask = async (taskId) => {
        try {
            await axios.delete(`${API_URL}/${taskId}`);
            setTaskData(prev => {
                const newCols = { ...prev };
                for (const col in newCols) {
                    newCols[col] = newCols[col].filter(t => (t._id || t.id) !== taskId);
                }
                return newCols;
            });
            if (selectedTask && (selectedTask._id || selectedTask.id) === taskId) {
                setSelectedTask(null);
            }
        } catch (error) {
            console.error('Error deleting task:', error);
            alert('Failed to delete task.');
        }
    };

    return (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
            <TaskNavbar
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                statusFilter={statusFilter}
                onStatusChange={setStatusFilter}
                user={user}
                activeView={view}
                onViewChange={setView}
                taskData={taskData}
            />
            <div style={{ flex: 1, overflowY: 'auto', backgroundColor: '#ffffff' }}>
                {view === 'board' ? (
                    <KanbanBoard
                        searchQuery={searchQuery}
                        statusFilter={statusFilter}
                        user={user}
                        taskData={taskData}
                        setTaskData={setTaskData}
                        onTaskClick={setSelectedTask}
                        onCreateTaskClick={(title) => {
                            setActiveColumnTitle(title);
                            setIsCreateModalOpen(true);
                        }}
                        onDeleteTask={handleDeleteTask}
                    />
                ) : view === 'list' ? (
                    <TaskListView
                        searchQuery={searchQuery}
                        statusFilter={statusFilter}
                        user={user}
                        taskData={taskData}
                        onTaskClick={setSelectedTask}
                    />
                ) : view === 'table' ? (
                    <TaskTableView
                        searchQuery={searchQuery}
                        statusFilter={statusFilter}
                        user={user}
                        taskData={taskData}
                        onTaskClick={setSelectedTask}
                    />
                ) : view === 'overview' ? (
                    <TaskOverview
                        taskData={taskData}
                        onTaskClick={setSelectedTask}
                    />
                ) : (
                    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', color: '#6b7280', fontSize: '18px' }}>
                        {view.charAt(0).toUpperCase() + view.slice(1)} view is coming soon!
                    </div>
                )}
            </div>

            {selectedTask && (
                <TaskDetailModal
                    task={selectedTask}
                    user={user}
                    onClose={() => setSelectedTask(null)}
                    onUpdate={handleUpdateTask}
                />
            )}

            {isCreateModalOpen && (
                <CreateTaskModal
                    columnTitle={activeColumnTitle}
                    onClose={() => setIsCreateModalOpen(false)}
                    onCreate={handleCreateTask}
                />
            )}
        </div>
    );
};

export default Task;
