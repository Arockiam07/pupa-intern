import React from 'react';
import { MoreHorizontal, MessageSquare, Link as LinkIcon, Flag, Calendar, User } from 'lucide-react';

const TaskRow = ({ task, user, onClick }) => {
    const getInitials = (name) => {
        if (!name) return 'U';
        return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    };

    const styles = {
        row: {
            display: 'flex',
            alignItems: 'center',
            padding: '16px 24px',
            backgroundColor: '#ffffff',
            borderBottom: '1px solid #f3f4f6',
            cursor: 'pointer',
            transition: 'background-color 0.2s',
            gap: '24px',
        },
        statusCol: {
            display: 'flex',
            alignItems: 'center',
            width: '120px',
            gap: '8px',
        },
        statusDot: (color) => ({
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            backgroundColor: color,
        }),
        statusText: (color) => ({
            fontSize: '13px',
            fontWeight: '600',
            color: color,
        }),
        titleCol: {
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
        },
        title: {
            fontSize: '15px',
            fontWeight: '700',
            color: '#111827',
            margin: 0,
        },
        description: {
            fontSize: '13px',
            color: '#6b7280',
            margin: 0,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            maxWidth: '400px',
        },
        assigneeCol: {
            width: '100px',
            display: 'flex',
            justifyContent: 'center',
        },
        avatarGroup: {
            display: 'flex',
            alignItems: 'center',
        },
        avatar: {
            width: '28px',
            height: '28px',
            borderRadius: '50%',
            border: '2px solid #ffffff',
            marginLeft: '-8px',
            backgroundColor: '#6366f1',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '10px',
            color: '#ffffff',
            fontWeight: '700',
        },
        dateCol: {
            width: '120px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '13px',
            color: '#6b7280',
        },
        priorityCol: {
            width: '100px',
            display: 'flex',
            justifyContent: 'center',
        },
        priorityTag: (bg, color) => ({
            fontSize: '11px',
            fontWeight: '700',
            padding: '4px 8px',
            borderRadius: '6px',
            backgroundColor: bg,
            color: color,
            minWidth: '60px',
            textAlign: 'center',
        }),
        actionsCol: {
            width: '40px',
            display: 'flex',
            justifyContent: 'center',
            color: '#9ca3af',
        }
    };

    const statusColors = {
        'Not Started': '#9333ea',
        'In Research': '#d97706',
        'In Progress': '#ea580c',
        'Complete': '#16a34a',
        'Done': '#16a34a',
    };

    const priorityColors = {
        'High': { bg: '#fee2e2', color: '#dc2626' },
        'Medium': { bg: '#ffedd5', color: '#ea580c' },
        'Low': { bg: '#eff6ff', color: '#2563eb' },
    };

    const color = statusColors[task.status] || '#6b7280';
    const priority = priorityColors[task.priority] || { bg: '#f3f4f6', color: '#6b7280' };

    return (
        <div
            style={styles.row}
            onClick={() => onClick(task)}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f9fafb'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#ffffff'}
        >
            <div style={styles.statusCol}>
                <div style={styles.statusDot(color)}></div>
                <span style={styles.statusText(color)}>{task.status}</span>
            </div>

            <div style={styles.titleCol}>
                <h3 style={styles.title}>{task.title}</h3>
                <p style={styles.description}>{task.description}</p>
            </div>

            <div style={styles.assigneeCol}>
                <div style={styles.avatarGroup}>
                    {(task.assignees && task.assignees.length > 0) ? task.assignees.map((assignee, idx) => {
                        const currentUserId = user?.id || user?._id;
                        const assigneeId = assignee._id || assignee;
                        const nameToDisplay = assignee.name || ((assigneeId === currentUserId) ? user?.name : null);

                        return (
                            <div key={assignee._id || assignee || idx} style={{
                                ...styles.avatar,
                                marginLeft: idx === 0 ? 0 : '-8px',
                                zIndex: 10 - idx,
                                backgroundColor: (assignee.avatar || assignee.profileImage) ? 'transparent' : '#6366f1',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }} title={nameToDisplay || 'Unknown User'}>
                                {(assignee.avatar || assignee.profileImage) ? (
                                    <img src={assignee.avatar || assignee.profileImage} alt={nameToDisplay} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
                                ) : (
                                    getInitials(nameToDisplay)
                                )}
                            </div>
                        );
                    }) : (
                        <div style={{ ...styles.avatar, backgroundColor: '#f3f4f6', color: '#9ca3af' }}>?</div>
                    )}
                </div>
            </div>

            <div style={styles.dateCol}>
                <Calendar size={14} />
                <span>{task.date}</span>
            </div>

            <div style={styles.priorityCol}>
                <span style={styles.priorityTag(priority.bg, priority.color)}>
                    {task.priority}
                </span>
            </div>

            <div style={styles.actionsCol}>
                <MoreHorizontal size={18} />
            </div>
        </div>
    );
};

const TaskListView = ({ searchQuery = '', statusFilter = 'All', user, taskData, onTaskClick }) => {
    const allTasks = [...taskData.todo, ...taskData.inProgress, ...taskData.done];

    const filteredTasks = allTasks.filter(task => {
        const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            task.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = statusFilter === 'All' || task.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const styles = {
        container: {
            display: 'flex',
            flexDirection: 'column',
            width: '100%',
            backgroundColor: '#ffffff',
            minHeight: '100%',
        },
        header: {
            display: 'flex',
            alignItems: 'center',
            padding: '12px 24px',
            backgroundColor: '#f9fafb',
            borderBottom: '1px solid #e5e7eb',
            fontSize: '12px',
            fontWeight: '600',
            color: '#6b7280',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            gap: '24px',
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <div style={{ width: '120px' }}>Status</div>
                <div style={{ flex: 1 }}>Task Name</div>
                <div style={{ width: '100px', textAlign: 'center' }}>Assignee</div>
                <div style={{ width: '120px' }}>Due Date</div>
                <div style={{ width: '100px', textAlign: 'center' }}>Priority</div>
                <div style={{ width: '40px' }}></div>
            </div>
            {filteredTasks.map(task => (
                <TaskRow
                    key={task._id || task.id}
                    task={task}
                    user={user}
                    onClick={onTaskClick}
                />
            ))}
            {filteredTasks.length === 0 && (
                <div style={{ padding: '40px', textAlign: 'center', color: '#6b7280' }}>
                    No tasks found matching your criteria.
                </div>
            )}
        </div>
    );
};

export default TaskListView;
