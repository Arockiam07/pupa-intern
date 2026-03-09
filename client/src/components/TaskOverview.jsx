import React from 'react';
import {
    LayoutGrid,
    CheckCircle2,
    Clock,
    AlertCircle,
    TrendingUp,
    RefreshCw,
    Calendar,
    ArrowRight
} from 'lucide-react';

const TaskOverview = ({ taskData, onTaskClick }) => {
    // Flatten all tasks
    const allTasks = [...taskData.todo, ...taskData.inProgress, ...taskData.done];
    const totalTasks = allTasks.length;
    const doneTasks = taskData.done.length;
    const inProgressTasks = taskData.inProgress.length;
    const todoTasks = taskData.todo.length;

    const completionRate = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;

    // Get upcoming deadlines (sorted by date)
    const upcomingTasks = allTasks
        .filter(t => t.date)
        .sort((a, b) => new Date(a.date) - new Date(b.date))
        .slice(0, 3);

    // Get recent activity (compiled from all tasks)
    const allActivities = allTasks
        .flatMap(t => (t.activities || []).map(a => ({ ...a, taskTitle: t.title })))
        .sort((a, b) => new Date(b.createdAt || b.time) - new Date(a.createdAt || a.time))
        .slice(0, 5);

    const isExpired = (dueDate) => {
        if (!dueDate) return false;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const due = new Date(dueDate);
        return due < today;
    };

    const styles = {
        container: {
            padding: '32px',
            backgroundColor: '#ffffff',
            display: 'flex',
            flexDirection: 'column',
            gap: '32px',
            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
        },
        statsGrid: {
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '24px',
        },
        card: {
            backgroundColor: '#ffffff',
            borderRadius: '24px',
            padding: '24px',
            border: '1px solid #f3f4f6',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.03)',
            display: 'flex',
            flexDirection: 'column',
            position: 'relative',
            overflow: 'hidden',
        },
        cardTitle: {
            fontSize: '16px',
            fontWeight: '700',
            color: '#111827',
            marginBottom: '20px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
        },
        // Total Tasks Card
        totalTasksIcon: {
            width: '40px',
            height: '40px',
            borderRadius: '12px',
            backgroundColor: '#eff6ff',
            color: '#3b82f6',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '16px',
        },
        trendBadge: {
            backgroundColor: '#ecfdf5',
            color: '#10b981',
            fontSize: '12px',
            fontWeight: '700',
            padding: '4px 8px',
            borderRadius: '100px',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
        },
        count: {
            fontSize: '36px',
            fontWeight: '800',
            color: '#111827',
            margin: '0 0 4px 0',
        },
        label: {
            fontSize: '14px',
            color: '#6b7280',
            fontWeight: '500',
        },
        // Completion Rate Card
        circularProgress: {
            position: 'relative',
            width: '120px',
            height: '120px',
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
        },
        progressValue: {
            fontSize: '24px',
            fontWeight: '800',
            color: '#111827',
        },
        // Distribution Card
        distRow: {
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            marginBottom: '16px',
        },
        distHeader: {
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '13px',
            fontWeight: '600',
            color: '#4b5563',
        },
        progressBar: {
            height: '8px',
            backgroundColor: '#f3f4f6',
            borderRadius: '100px',
            overflow: 'hidden',
        },
        progressFill: (color, width) => ({
            height: '100%',
            backgroundColor: color,
            width: `${width}%`,
            borderRadius: '100px',
        }),
        // List Sections (Deadlines & Activity)
        listContainer: {
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
            gap: '24px',
        },
        deadlineItem: {
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            padding: '16px',
            borderRadius: '16px',
            backgroundColor: '#f9fafb',
            marginBottom: '12px',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            border: '1px solid transparent',
        },
        dateBadge: {
            width: '50px',
            height: '50px',
            borderRadius: '12px',
            backgroundColor: '#fee2e2',
            color: '#ef4444',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '10px',
            fontWeight: '800',
        },
        taskInfo: {
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            gap: '2px',
        },
        taskName: {
            fontSize: '15px',
            fontWeight: '700',
            color: '#111827',
        },
        taskDesc: {
            fontSize: '12px',
            color: '#6b7280',
        },
        badgeGroup: {
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-end',
            gap: '4px',
        },
        statusBadge: (bg, color) => ({
            backgroundColor: bg,
            color: color,
            padding: '2px 8px',
            borderRadius: '4px',
            fontSize: '10px',
            fontWeight: '700',
        }),
        // Timeline
        timeline: {
            position: 'relative',
            paddingLeft: '24px',
        },
        timelineLine: {
            position: 'absolute',
            left: '4px',
            top: '8px',
            bottom: '8px',
            width: '2px',
            backgroundColor: '#f3f4f6',
        },
        timelineItem: {
            position: 'relative',
            marginBottom: '24px',
        },
        timelineDot: (color) => ({
            position: 'absolute',
            left: '-24px',
            top: '4px',
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            backgroundColor: color,
            border: '2px solid #ffffff',
            boxShadow: '0 0 0 2px #f3f4f6',
            zIndex: 1,
        }),
        activityUser: {
            fontSize: '14px',
            fontWeight: '700',
            color: '#111827',
        },
        activityAction: {
            fontSize: '14px',
            color: '#4b5563',
        },
        activityTarget: {
            fontSize: '14px',
            fontWeight: '700',
            color: '#6366f1',
        },
        activityTime: {
            fontSize: '12px',
            color: '#9ca3af',
            marginTop: '4px',
        },
        viewAll: {
            fontSize: '14px',
            color: '#6366f1',
            fontWeight: '700',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
        }
    };

    const formatDateBadge = (dateStr) => {
        if (!dateStr) return { month: '---', day: '--' };
        const date = new Date(dateStr);
        const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
        return {
            month: months[date.getMonth()],
            day: date.getDate()
        };
    };

    const getTimeAgo = (dateStr) => {
        const date = new Date(dateStr);
        const now = new Date();
        const seconds = Math.floor((now - date) / 1000);

        if (seconds < 60) return 'just now';
        const minutes = Math.floor(seconds / 60);
        if (minutes < 60) return `${minutes} minutes ago`;
        const hours = Math.floor(minutes / 60);
        if (hours < 24) return `${hours} hours ago`;
        const days = Math.floor(hours / 24);
        if (days === 1) return 'Yesterday';
        return `${days} days ago`;
    };

    return (
        <div style={styles.container}>
            {/* Top Cards */}
            <div style={styles.statsGrid}>
                {/* Total Tasks */}
                <div style={styles.card}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div style={styles.totalTasksIcon}>
                            <LayoutGrid size={24} />
                        </div>
                        <div style={styles.trendBadge}>
                            <TrendingUp size={14} />
                            +12%
                        </div>
                    </div>
                    <h2 style={styles.count}>{totalTasks}</h2>
                    <span style={styles.label}>Total Tasks</span>
                </div>

                {/* Completion Rate */}
                <div style={styles.card}>
                    <h3 style={styles.cardTitle}>Completion Rate</h3>
                    <div style={styles.circularProgress}>
                        <svg width="120" height="120" viewBox="0 0 120 120">
                            <circle
                                cx="60" cy="60" r="50"
                                fill="none" stroke="#f3f4f6" strokeWidth="10"
                            />
                            <circle
                                cx="60" cy="60" r="50"
                                fill="none" stroke="#6366f1" strokeWidth="10"
                                strokeDasharray={`${completionRate * 3.14}, 314`}
                                strokeLinecap="round"
                                transform="rotate(-90 60 60)"
                            />
                        </svg>
                        <div style={{ position: 'absolute', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            <span style={styles.progressValue}>{completionRate}%</span>
                        </div>
                    </div>
                    <div style={{ textAlign: 'center', marginTop: '12px' }}>
                        <span style={styles.label}>Average Performance</span>
                    </div>
                </div>

                {/* Task Distribution */}
                <div style={styles.card}>
                    <h3 style={styles.cardTitle}>Task Distribution</h3>
                    <div style={styles.distRow}>
                        <div style={styles.distHeader}>
                            <span>To Do</span>
                            <span>{todoTasks} Tasks</span>
                        </div>
                        <div style={styles.progressBar}>
                            <div style={styles.progressFill('#f59e0b', (todoTasks / (totalTasks || 1)) * 100)}></div>
                        </div>
                    </div>
                    <div style={styles.distRow}>
                        <div style={styles.distHeader}>
                            <span>In Progress</span>
                            <span>{inProgressTasks} Tasks</span>
                        </div>
                        <div style={styles.progressBar}>
                            <div style={styles.progressFill('#3b82f6', (inProgressTasks / (totalTasks || 1)) * 100)}></div>
                        </div>
                    </div>
                    <div style={styles.distRow}>
                        <div style={styles.distHeader}>
                            <span>Done</span>
                            <span>{doneTasks} Tasks</span>
                        </div>
                        <div style={styles.progressBar}>
                            <div style={styles.progressFill('#10b981', (doneTasks / (totalTasks || 1)) * 100)}></div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Sections */}
            <div style={styles.listContainer}>
                {/* Upcoming Deadlines */}
                <div style={styles.card}>
                    <div style={styles.cardTitle}>
                        <span>Upcoming Deadlines</span>
                        <div style={styles.viewAll}>View All</div>
                    </div>
                    <div style={{ marginTop: '8px' }}>
                        {upcomingTasks.map((task) => {
                            const dateBadge = formatDateBadge(task.date);
                            const expired = isExpired(task.date);
                            return (
                                <div
                                    key={task._id || task.id}
                                    style={styles.deadlineItem}
                                    onClick={() => onTaskClick(task)}
                                >
                                    <div style={{
                                        ...styles.dateBadge,
                                        backgroundColor: expired ? '#fee2e2' : '#f3f4f6',
                                        color: expired ? '#ef4444' : '#4b5563'
                                    }}>
                                        <span>{dateBadge.month}</span>
                                        <span style={{ fontSize: '18px' }}>{dateBadge.day}</span>
                                    </div>
                                    <div style={styles.taskInfo}>
                                        <div style={styles.taskName}>{task.title}</div>
                                        <div style={styles.taskDesc}>{task.description?.substring(0, 40)}...</div>
                                    </div>
                                    <div style={styles.badgeGroup}>
                                        <span style={styles.statusBadge(
                                            expired ? '#fee2e2' : '#fff7ed',
                                            expired ? '#ef4444' : '#ea580c'
                                        )}>
                                            {expired ? 'Expired' : 'Upcoming'}
                                        </span>
                                        <span style={styles.statusBadge(
                                            task.priority === 'High' ? '#fee2e2' : (task.priority === 'Medium' ? '#ffedd5' : '#eff6ff'),
                                            task.priority === 'High' ? '#dc2626' : (task.priority === 'Medium' ? '#ea580c' : '#2563eb')
                                        )}>
                                            {task.priority?.toUpperCase()}
                                        </span>
                                    </div>
                                </div>
                            );
                        })}
                        {upcomingTasks.length === 0 && (
                            <div style={{ textAlign: 'center', padding: '40px', color: '#9ca3af' }}>
                                No upcoming deadlines found.
                            </div>
                        )}
                    </div>
                </div>

                {/* Recent Activity */}
                <div style={styles.card}>
                    <div style={styles.cardTitle}>
                        <span>Recent Activity</span>
                        <div style={styles.iconButton}><RefreshCw size={16} /></div>
                    </div>
                    <div style={styles.timeline}>
                        <div style={styles.timelineLine}></div>
                        {allActivities.map((activity, idx) => (
                            <div key={idx} style={styles.timelineItem}>
                                <div style={styles.timelineDot(idx === 0 ? '#6366f1' : '#9ca3af')}></div>
                                <div style={styles.activityContent}>
                                    <p style={styles.activityText}>
                                        <span style={styles.activityUser}>{activity.user}</span>
                                        <span style={styles.activityAction}> {activity.action} </span>
                                        <span style={styles.activityTarget}>{activity.target || activity.taskTitle}</span>
                                    </p>
                                    <div style={styles.activityTime}>
                                        {getTimeAgo(activity.createdAt || activity.time)}
                                        {activity.taskTitle && ` • ${activity.taskTitle}`}
                                    </div>
                                </div>
                            </div>
                        ))}
                        {allActivities.length === 0 && (
                            <div style={{ textAlign: 'center', padding: '40px', color: '#9ca3af' }}>
                                No recent activity found.
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TaskOverview;
