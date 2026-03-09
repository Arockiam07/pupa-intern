import React from 'react';
import { MoreHorizontal, MessageSquare, Link as LinkIcon, Flag } from 'lucide-react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

const Task = ({ task, user, isOverlay, onClick, onDelete }) => {
    const [showMenu, setShowMenu] = React.useState(false);

    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: task._id || task.id });

    const getInitials = (name) => {
        if (!name) return 'U';
        return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    };

    const isExpired = (dueDate) => {
        if (!dueDate) return false;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const due = new Date(dueDate);
        return due < today;
    };

    const handleMenuClick = (e) => {
        e.stopPropagation();
        setShowMenu(!showMenu);
    };

    const handleDeleteClick = (e) => {
        e.stopPropagation();
        if (window.confirm('Are you sure you want to delete this task?')) {
            onDelete && onDelete(task._id || task.id);
        }
        setShowMenu(false);
    };

    const styles = {
        card: {
            backgroundColor: '#ffffff',
            borderRadius: '12px',
            padding: '20px',
            marginBottom: '16px',
            boxShadow: isOverlay ? '0 10px 25px rgba(0, 0, 0, 0.1)' : '0 2px 8px rgba(0, 0, 0, 0.04)',
            border: '1px solid #f3f4f6',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            cursor: 'grab',
            transform: CSS.Transform.toString(transform),
            transition,
            opacity: isDragging ? 0.4 : 1,
            touchAction: 'none',
            position: 'relative',
        },
        cardHeader: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            position: 'relative',
        },
        deleteMenu: {
            position: 'absolute',
            top: '24px',
            right: '0',
            backgroundColor: '#ffffff',
            borderRadius: '8px',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
            zIndex: 100,
            padding: '4px',
            border: '1px solid #f3f4f6',
        },
        deleteButton: {
            backgroundColor: 'transparent',
            border: 'none',
            color: '#ef4444',
            padding: '8px 16px',
            fontSize: '13px',
            fontWeight: '600',
            cursor: 'pointer',
            borderRadius: '4px',
            width: '100%',
            textAlign: 'left',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            transition: 'background-color 0.2s',
        },
        tag: {
            fontSize: '11px',
            fontWeight: '700',
            padding: '4px 8px',
            borderRadius: '6px',
            textTransform: 'none',
        },
        statusColors: {
            'Not Started': { bg: '#f3e8ff', color: '#9333ea' },
            'In Research': { bg: '#fef3c7', color: '#d97706' },
            'Complete': { bg: '#dcfce7', color: '#16a34a' },
            'In Progress': { bg: '#fff7ed', color: '#ea580c' },
            'Done': { bg: '#dcfce7', color: '#16a34a' },
        },
        title: {
            fontSize: '16px',
            fontWeight: '700',
            color: '#111827',
            margin: 0,
        },
        description: {
            fontSize: '13px',
            color: '#6b7280',
            margin: 0,
            lineHeight: '1.4',
        },
        assigneeSection: {
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            marginTop: '8px',
        },
        assigneeLabel: {
            fontSize: '12px',
            color: '#9ca3af',
        },
        avatarGroup: {
            display: 'flex',
            alignItems: 'center',
            marginLeft: 'auto',
        },
        avatar: {
            width: '24px',
            height: '24px',
            borderRadius: '50%',
            border: '2px solid #ffffff',
            marginLeft: '-6px',
            backgroundColor: '#e5e7eb',
            overflow: 'hidden',
        },
        cardFooter: {
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: '8px',
            paddingTop: '12px',
            borderTop: '1px solid #f3f4f6',
            marginTop: '4px',
            color: '#9ca3af',
            fontSize: '12px',
        },
        footerTop: {
            display: 'flex',
            justifyContent: 'space-between',
            width: '100%',
            alignItems: 'center',
        },
        iconText: {
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
        },
        footerDetails: {
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
        },
        priorityTag: {
            fontSize: '11px',
            fontWeight: '700',
            padding: '4px 8px',
            borderRadius: '6px',
        },
        priorityColors: {
            'High': { bg: '#fee2e2', color: '#dc2626' },
            'Medium': { bg: '#ffedd5', color: '#ea580c' },
            'Low': { bg: '#eff6ff', color: '#2563eb' },
        }
    };

    const statusStyle = styles.statusColors[task.status] || { bg: '#f3f4f6', color: '#6b7280' };
    const priorityStyle = styles.priorityColors[task.priority] || { bg: '#f3f4f6', color: '#6b7280' };
    const commentCount = Array.isArray(task.comments) ? task.comments.length : (task.comments || 0);

    return (
        <div ref={setNodeRef} style={styles.card} {...attributes} {...listeners} onClick={(e) => {
            e.stopPropagation();
            onClick(task);
        }}>
            <div style={styles.cardHeader}>
                <span style={{ ...styles.tag, backgroundColor: statusStyle.bg, color: statusStyle.color }}>
                    {task.status}
                </span>
                <div style={{ position: 'relative' }}>
                    <MoreHorizontal
                        size={16}
                        color="#9ca3af"
                        style={{ cursor: 'pointer' }}
                        onClick={handleMenuClick}
                    />
                    {showMenu && (
                        <div style={styles.deleteMenu}>
                            <button style={styles.deleteButton} onClick={handleDeleteClick}>
                                Delete
                            </button>
                        </div>
                    )}
                </div>
            </div>
            <h3 style={styles.title}>{task.title}</h3>
            <p style={styles.description}>{task.description}</p>

            <div style={styles.assigneeSection}>
                <span style={styles.assigneeLabel}>Assignee :</span>
                <div style={styles.avatarGroup}>
                    {(task.assignees && task.assignees.length > 0) ? task.assignees.map((assignee, idx) => {
                        const currentUserId = user?.id || user?._id;
                        const assigneeId = assignee._id || assignee;
                        const nameToDisplay = assignee.name || ((assigneeId === currentUserId) ? user?.name : null);

                        return (
                            <div key={assignee._id || assignee || idx} style={{
                                ...styles.avatar,
                                backgroundColor: (assignee.avatar || assignee.profileImage) ? 'transparent' : '#6366f1',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '10px',
                                color: '#ffffff',
                                fontWeight: '700',
                                marginLeft: idx === 0 ? 0 : '-6px',
                                zIndex: 10 - idx
                            }} title={nameToDisplay || 'Unknown User'}>
                                {(assignee.avatar || assignee.profileImage) ? (
                                    <img src={assignee.avatar || assignee.profileImage} alt={nameToDisplay} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                ) : (
                                    getInitials(nameToDisplay)
                                )}
                            </div>
                        );
                    }) : (
                        <div style={{
                            ...styles.avatar,
                            backgroundColor: '#f3f4f6',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '10px',
                            color: '#9ca3af',
                            fontWeight: '700',
                            marginLeft: 0
                        }}>
                            ?
                        </div>
                    )}
                </div>
            </div>
                                
            {/* Task Footer Section */}

            <div style={styles.cardFooter}>
                <div style={styles.footerTop}>
                    <div style={styles.iconText}>
                        <Flag size={14} />
                        <span>{task.date}</span>
                        {isExpired(task.date) && (
                            <span style={{
                                backgroundColor: '#fee2e2',
                                color: '#ef4444',
                                padding: '1px 6px',
                                borderRadius: '4px',
                                fontSize: '10px',
                                fontWeight: '700',
                                marginLeft: '4px'
                            }}>Expired</span>
                        )}
                    </div>
                    <span style={{ ...styles.priorityTag, backgroundColor: priorityStyle.bg, color: priorityStyle.color }}>
                        {task.priority}
                    </span>
                </div>
                {(commentCount > 0 || task.links > 0) && (
                    <div style={styles.footerDetails}>
                        {commentCount > 0 && (
                            <div style={styles.iconText}>
                                <MessageSquare size={14} />
                                <span>{commentCount} Comments</span>
                            </div>
                        )}
                        {task.links > 0 && (
                            <div style={styles.iconText}>
                                <LinkIcon size={14} />
                                <span>{task.links} Links</span>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Task;