import React, { useState } from 'react';
import axios from 'axios';
import {
    Plus,
    MoreHorizontal,
} from 'lucide-react';
import {
    DndContext,
    closestCorners,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    DragOverlay,
    defaultDropAnimationSideEffects,
    useDroppable,
} from '@dnd-kit/core';
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import Task from './Task';

const API_URL = 'https://pupa-intern.onrender.com/api/tasks';

const KanbanColumn = ({ id, title, count, tasks, color, user, onCardClick, onPlusClick, onDelete }) => {
    const { setNodeRef } = useDroppable({
        id: id,
    });

    const styles = {
        column: {
            flex: 1,
            backgroundColor: '#f8fafc',
            borderRadius: '16px',
            padding: '16px',
            minWidth: '250px',
            display: 'flex',
            flexDirection: 'column',
        },
        header: {
            display: 'flex',
            alignItems: 'center',
            marginBottom: '20px',
            padding: '0 4px',
        },
        dot: {
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            backgroundColor: color,
            marginRight: '8px',
        },
        title: {
            fontSize: '16px',
            fontWeight: '700',
            color: '#111827',
            margin: 0,
        },
        count: {
            backgroundColor: '#6366f1',
            color: '#ffffff',
            fontSize: '12px',
            fontWeight: '700',
            padding: '2px 8px',
            borderRadius: '12px',
            marginLeft: '8px',
        },
        headerActions: {
            marginLeft: 'auto',
            display: 'flex',
            gap: '8px',
            color: '#9ca3af',
        },
        taskList: {
            display: 'flex',
            flexDirection: 'column',
            minHeight: '100px',
        }
    };

    return (
        <div style={styles.column}>
            <div style={styles.header}>
                <div style={styles.dot}></div>
                <h2 style={styles.title}>{title}</h2>
                <span style={styles.count}>{count}</span>
                <div style={styles.headerActions}>
                    <Plus
                        size={18}
                        style={{ cursor: 'pointer' }}
                        onClick={(e) => {
                            e.stopPropagation();
                            onPlusClick(title);
                        }}
                    />
                    <MoreHorizontal size={18} style={{ cursor: 'pointer' }} />
                </div>
            </div>
            <div ref={setNodeRef} style={styles.taskList}>
                <SortableContext id={id} items={tasks.map(t => t._id || t.id)} strategy={verticalListSortingStrategy}>
                    {tasks.map((task) => (
                        <Task key={task._id || task.id} task={task} user={user} onClick={onCardClick} onDelete={onDelete} />
                    ))}
                </SortableContext>
            </div>
        </div>
    );
};

const KanbanBoard = ({ searchQuery = '', statusFilter = 'All', user, taskData, setTaskData, onTaskClick, onCreateTaskClick, onDeleteTask }) => {
    const [activeId, setActiveId] = useState(null);

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 8,
            },
        }),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    const findContainer = (id) => {
        if (id in taskData) return id;
        for (const key of Object.keys(taskData)) {
            if (taskData[key].find((task) => (task._id || task.id) === id)) return key;
        }
        return null;
    };

    const handleDragStart = (event) => {
        setActiveId(event.active.id);
    };

    const handleDragOver = (event) => {
        const { active, over } = event;
        if (!over) return;

        const activeId = active.id;
        const overId = over.id;

        const activeContainer = findContainer(activeId);
        const overContainer = findContainer(overId);

        if (!activeContainer || !overContainer || activeContainer === overContainer) return;

        const columnToStatus = {
            todo: 'Not Started',
            inProgress: 'In Progress',
            done: 'Done'
        };

        const newStatus = columnToStatus[overContainer];

        setTaskData((prev) => {
            const activeItems = prev[activeContainer];
            const overItems = prev[overContainer];
            const activeIndex = activeItems.findIndex((item) => (item._id || item.id) === activeId);
            const overIndex = overItems.findIndex((item) => (item._id || item.id) === overId);

            let newIndex;
            if (overId in prev) {
                newIndex = overItems.length + 1;
            } else {
                const isBelowLastItem = over && overIndex === overItems.length - 1;
                const modifier = isBelowLastItem ? 1 : 0;
                newIndex = overIndex >= 0 ? overIndex + modifier : overItems.length + 1;
            }

            const taskToMove = activeItems[activeIndex];

            // Update on backend (optimistic UI update handled by state change)
            axios.put(`${API_URL}/${activeId}`, {
                column: overContainer,
                status: newStatus
            })
                .catch(err => console.error('Error updating task column and status:', err));

            return {
                ...prev,
                [activeContainer]: activeItems.filter((item) => (item._id || item.id) !== activeId),
                [overContainer]: [
                    ...overItems.slice(0, newIndex),
                    { ...taskToMove, column: overContainer, status: newStatus },
                    ...overItems.slice(newIndex, overItems.length),
                ],
            };
        });
    };

    const handleDragEnd = (event) => {
        const { active, over } = event;
        setActiveId(null);

        if (!over) return;

        const activeId = active.id;
        const overId = over.id;

        const activeContainer = findContainer(activeId);
        const overContainer = findContainer(overId);

        if (!activeContainer || !overContainer || activeContainer !== overContainer) return;

        const activeIndex = taskData[activeContainer].findIndex((task) => (task._id || task.id) === activeId);
        const overIndex = taskData[overContainer].findIndex((task) => (task._id || task.id) === overId);

        if (activeIndex !== overIndex) {
            setTaskData((items) => ({
                ...items,
                [overContainer]: arrayMove(items[overContainer], activeIndex, overIndex),
            }));
        }
    };

    const styles = {
        container: {
            display: 'flex',
            gap: '24px',
            padding: '24px 32px',
            backgroundColor: '#ffffff',
            flex: 1,
            overflowX: 'auto',
            alignItems: 'flex-start',
        }
    };

    const getActiveTask = () => {
        if (!activeId) return null;
        for (const container in taskData) {
            const task = taskData[container].find(t => (t._id || t.id) === activeId);
            if (task) return task;
        }
        return null;
    };

    const dropAnimation = {
        sideEffects: defaultDropAnimationSideEffects({
            styles: {
                active: {
                    opacity: '0.5',
                },
            },
        }),
    };

    const filterTasks = (tasks) => {
        return tasks.filter(task => {
            const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesStatus = statusFilter === 'All' || task.status === statusFilter;
            return matchesSearch && matchesStatus;
        });
    };

    return (
        <div style={styles.container}>
            <DndContext
                sensors={sensors}
                collisionDetection={closestCorners}
                onDragStart={handleDragStart}
                onDragOver={handleDragOver}
                onDragEnd={handleDragEnd}
            >
                <KanbanColumn
                    id="todo"
                    title="To do"
                    count={filterTasks(taskData.todo).length}
                    tasks={filterTasks(taskData.todo)}
                    color="#f59e0b"
                    user={user}
                    onCardClick={onTaskClick}
                    onPlusClick={onCreateTaskClick}
                    onDelete={onDeleteTask}
                />
                <KanbanColumn
                    id="inProgress"
                    title="In Progress"
                    count={filterTasks(taskData.inProgress).length}
                    tasks={filterTasks(taskData.inProgress)}
                    color="#3b82f6"
                    user={user}
                    onCardClick={onTaskClick}
                    onPlusClick={onCreateTaskClick}
                    onDelete={onDeleteTask}
                />
                <KanbanColumn
                    id="done"
                    title="Done"
                    count={filterTasks(taskData.done).length}
                    tasks={filterTasks(taskData.done)}
                    color="#ef4444"
                    user={user}
                    onCardClick={onTaskClick}
                    onPlusClick={onCreateTaskClick}
                    onDelete={onDeleteTask}
                />

                <DragOverlay dropAnimation={dropAnimation}>
                    {activeId ? (
                        <Task task={getActiveTask()} user={user} isOverlay />
                    ) : null}
                </DragOverlay>
            </DndContext>
        </div>
    );
};

export default KanbanBoard;
