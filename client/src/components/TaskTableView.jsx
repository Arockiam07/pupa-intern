import React from 'react';

const TaskTableView = ({ searchQuery, statusFilter, taskData, onTaskClick }) => {
    const getInitials = (name) => {
        if (!name) return 'U';
        return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    };

    const styles = {
        container: {
            width: '100%',
            backgroundColor: '#ffffff',
            overflowX: 'auto',
        },
        table: {
            width: '100%',
            borderCollapse: 'collapse',
            fontSize: '14px',
            color: '#374151',
        },
        thead: {
            backgroundColor: '#f9fafb',
            borderBottom: '1px solid #f3f4f6',
        },
        th: {
            textAlign: 'left',
            padding: '12px 16px',
            fontWeight: '600',
            color: '#6b7280',
            fontSize: '12px',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
        },
        tr: {
            borderBottom: '1px solid #f3f4f6',
            transition: 'background-color 0.2s',
            cursor: 'pointer',
        },
        trHover: {
            backgroundColor: '#f9fafb',
        },
        td: {
            padding: '12px 16px',
            verticalAlign: 'middle',
        },
        title: {
            fontWeight: '600',
            color: '#111827',
        },
        statusTag: (status) => {
            const colors = {
                'Not Started': { bg: '#f3e8ff', color: '#9333ea' },
                'In Research': { bg: '#fef3c7', color: '#d97706' },
                'In Progress': { bg: '#fff7ed', color: '#ea580c' },
                'Complete': { bg: '#dcfce7', color: '#16a34a' },
                'Done': { bg: '#dcfce7', color: '#16a34a' },
            };
            const style = colors[status] || { bg: '#f3f4f6', color: '#6b7280' };
            return {
                backgroundColor: style.bg,
                color: style.color,
                padding: '4px 8px',
                borderRadius: '6px',
                fontSize: '11px',
                fontWeight: '700',
                display: 'inline-block',
            };
        },
        priorityTag: (priority) => {
            const colors = {
                'High': { bg: '#fee2e2', color: '#dc2626' },
                'Medium': { bg: '#ffedd5', color: '#ea580c' },
                'Low': { bg: '#eff6ff', color: '#2563eb' },
            };
            const style = colors[priority] || { bg: '#f3f4f6', color: '#6b7280' };
            return {
                backgroundColor: style.bg,
                color: style.color,
                padding: '4px 8px',
                borderRadius: '6px',
                fontSize: '11px',
                fontWeight: '700',
                display: 'inline-block',
            };
        },
        avatarGroup: {
            display: 'flex',
            alignItems: 'center',
        },
        avatar: {
            width: '24px',
            height: '24px',
            borderRadius: '50%',
            border: '2px solid #ffffff',
            backgroundColor: '#6366f1',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '10px',
            color: '#ffffff',
            fontWeight: '700',
            overflow: 'hidden',
        }
    };

    const allTasks = taskData ? [
        ...taskData.todo.map(t => ({ ...t, column: 'todo' })),
        ...taskData.inProgress.map(t => ({ ...t, column: 'inProgress' })),
        ...taskData.done.map(t => ({ ...t, column: 'done' }))
    ] : [];

    const filteredTasks = allTasks.filter(task => {
        const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            (task.description && task.description.toLowerCase().includes(searchQuery.toLowerCase()));
        const matchesStatus = statusFilter === 'All' || task.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    return (
        <div style={styles.container}>
            <table style={styles.table}>
                <thead style={styles.thead}>
                    <tr>
                        <th style={styles.th}>Task Title</th>
                        <th style={styles.th}>Status</th>
                        <th style={styles.th}>Priority</th>
                        <th style={styles.th}>Assignees</th>
                        <th style={styles.th}>Due Date</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredTasks.map((task) => (
                        <tr
                            key={task._id || task.id}
                            style={styles.tr}
                            onClick={() => onTaskClick(task)}
                            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = styles.trHover.backgroundColor}
                            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                        >
                            <td style={styles.td}>
                                <div style={styles.title}>{task.title}</div>
                            </td>
                            <td style={styles.td}>
                                <span style={styles.statusTag(task.status)}>{task.status}</span>
                            </td>
                            <td style={styles.td}>
                                <span style={styles.priorityTag(task.priority)}>{task.priority}</span>
                            </td>
                            <td style={styles.td}>
                                <div style={styles.avatarGroup}>
                                    {task.assignees && task.assignees.length > 0 ? (
                                        task.assignees.map((assignee, idx) => {
                                            const avatar = assignee.avatar || assignee.profileImage;
                                            const name = assignee.name || 'User';
                                            return (
                                                <div
                                                    key={assignee._id || idx}
                                                    style={{
                                                        ...styles.avatar,
                                                        marginLeft: idx === 0 ? 0 : '-8px',
                                                        zIndex: 10 - idx,
                                                        backgroundColor: avatar ? 'transparent' : '#6366f1'
                                                    }}
                                                    title={name}
                                                >
                                                    {avatar ? (
                                                        <img src={avatar} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                                    ) : (
                                                        getInitials(name)
                                                    )}
                                                </div>
                                            );
                                        })
                                    ) : (
                                        <div style={{ ...styles.avatar, backgroundColor: '#f3f4f6', color: '#9ca3af' }}>?</div>
                                    )}
                                </div>
                            </td>
                            <td style={styles.td}>
                                <div style={{ color: '#6b7280', fontSize: '13px' }}>{task.date}</div>
                            </td>
                        </tr>
                    ))}
                    {filteredTasks.length === 0 && (
                        <tr>
                            <td colSpan="5" style={{ ...styles.td, textAlign: 'center', padding: '48px', color: '#9ca3af' }}>
                                No tasks found matching your filters.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default TaskTableView;
