import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
    Plus,
    Search,
    X,
    Clock,
    Star,
    MoreVertical,
    Calendar,
    Tag,
    User,
    CheckCircle2,
    Settings,
    Shield,
    Paperclip,
    AtSign,
    Send,
    Heart,
    FileText,
    Download
} from 'lucide-react';

const TaskDetailModal = ({ task, onClose, user, onUpdate }) => {
    const [activeTab, setActiveTab] = useState('Activity');
    const [newComment, setNewComment] = useState('');
    const [isAnimating, setIsAnimating] = useState(false);
    const [isAddAssigneeModalOpen, setIsAddAssigneeModalOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [allUsers, setAllUsers] = useState([]);
    const [selectedUserForAssignment, setSelectedUserForAssignment] = useState(null);
    const [isAddingTag, setIsAddingTag] = useState(false);
    const [newTag, setNewTag] = useState('');

    useEffect(() => {
        if (isAddAssigneeModalOpen) {
            fetchUsers();
        }
    }, [isAddAssigneeModalOpen]);

    const fetchUsers = async () => {
        try {
            const res = await axios.get('https://pupa-intern.onrender.com/api/users');
            setAllUsers(res.data);
        } catch (error) {
            console.error('Error fetching users:', error);
        }
    };

    const handleAddAssignee = async () => {
        if (!selectedUserForAssignment) return;

        // Avoid duplicates
        const currentAssignees = task.assignees || [];
        const isAlreadyAssigned = currentAssignees.some(a => (a._id || a) === selectedUserForAssignment._id);

        if (isAlreadyAssigned) {
            setIsAddAssigneeModalOpen(false);
            setSelectedUserForAssignment(null);
            return;
        }

        const newAssignees = [...currentAssignees.map(a => a._id || a), selectedUserForAssignment._id];

        try {
            const res = await axios.put(`https://pupa-intern.onrender.com/api/tasks/${task._id || task.id}`, {
                assignees: newAssignees,
                updatedBy: user?.name,
                userAvatar: user?.avatar || user?.profileImage
            });
            onUpdate && onUpdate(res.data);
            setIsAddAssigneeModalOpen(false);
            setSelectedUserForAssignment(null);
        } catch (error) {
            console.error('Error adding assignee:', error);
        }
    };

    useEffect(() => {
        // Trigger animation after mount
        const timer = setTimeout(() => setIsAnimating(true), 10);
        return () => clearTimeout(timer);
    }, []);

    const handleClose = () => {
        setIsAnimating(false);
        setTimeout(onClose, 300); // Wait for animation to finish
    };

    const getInitials = (name) => {
        if (!name) return 'U';
        const nameStr = String(name);
        return nameStr.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    };

    if (!task) return null;

    const handleAddComment = async () => {
        if (!newComment.trim()) return;
        try {
            const res = await axios.post(`https://pupa-intern.onrender.com/api/tasks/${task._id || task.id}/comments`, {
                text: newComment,
                user: user?.name,
                userAvatar: user?.avatar || user?.profileImage
            });
            onUpdate && onUpdate(res.data);
            setNewComment('');
        } catch (error) {
            console.error('Error adding comment:', error);
        }
    };

    const handleAddTag = async () => {
        if (!newTag.trim()) return;

        const tagValue = newTag.trim();
        const currentTags = task.tags || [];

        if (currentTags.includes(tagValue)) {
            setIsAddingTag(false);
            setNewTag('');
            return;
        }

        const updatedTags = [...currentTags, tagValue];

        try {
            const res = await axios.put(`https://pupa-intern.onrender.com/api/tasks/${task._id || task.id}`, {
                tags: updatedTags,
                updatedBy: user?.name,
                userAvatar: user?.avatar || user?.profileImage
            });

            // Ensure we use the tags from response
            onUpdate && onUpdate(res.data);
            setIsAddingTag(false);
            setNewTag('');
        } catch (error) {
            console.error('Error adding tag:', error);
            // Fallback: stay in edit mode or show error?
        }
    };

    const handleRemoveTag = async (tagToRemove) => {
        const updatedTags = (task.tags || []).filter(t => t !== tagToRemove);

        try {
            const res = await axios.put(`https://pupa-intern.onrender.com/api/tasks/${task._id || task.id}`, {
                tags: updatedTags,
                updatedBy: user?.name,
                userAvatar: user?.avatar || user?.profileImage
            });
            onUpdate && onUpdate(res.data);
        } catch (error) {
            console.error('Error removing tag:', error);
        }
    };
    const isExpired = (dueDate) => {
        if (!dueDate) return false;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const due = new Date(dueDate);
        return due < today;
    };

    const styles = {
        overlay: {
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: isAnimating ? 'rgba(0, 0, 0, 0.4)' : 'rgba(0, 0, 0, 0)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            zIndex: 1000,
            padding: '20px',
            transition: 'background-color 0.3s ease-out',
        },
        modal: {
            backgroundColor: '#ffffff',
            borderRadius: '24px',
            width: '100%',
            maxWidth: '600px',
            height: 'calc(100% - 10px)',
            display: 'flex',
            flexDirection: 'column',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.15)',
            position: 'relative',
            overflow: 'hidden',
            transform: isAnimating ? 'translateX(0)' : 'translateX(100%)',
            transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        },
        header: {
            padding: '20px 24px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
        },
        headerActions: {
            display: 'flex',
            gap: '20px',
            alignItems: 'center',
            color: '#6b7280',
        },
        content: {
            padding: '0 32px 32px',
            overflowY: 'auto',
            flex: 1,
        },
        title: {
            fontSize: '28px',
            fontWeight: '800',
            color: '#111827',
            margin: '0 0 24px 0',
        },
        detailRow: {
            display: 'flex',
            alignItems: 'center',
            marginBottom: '16px',
            fontSize: '14px',
        },
        detailLabel: {
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            width: '140px',
            color: '#6b7280',
        },
        detailValue: {
            color: '#111827',
            fontWeight: '500',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
        },
        statusTag: {
            backgroundColor: '#fef3c7',
            color: '#d97706',
            padding: '4px 10px',
            borderRadius: '6px',
            fontSize: '12px',
            fontWeight: '700',
        },
        priorityTag: {
            backgroundColor: '#eff6ff',
            color: '#2563eb',
            padding: '4px 10px',
            borderRadius: '6px',
            fontSize: '12px',
            fontWeight: '700',
        },
        greyTag: {
            backgroundColor: '#f3f4f6',
            color: '#4b5563',
            padding: '4px 10px',
            borderRadius: '6px',
            fontSize: '12px',
            fontWeight: '600',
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
            fontWeight: '700'
        },
        plusButton: {
            width: '24px',
            height: '24px',
            borderRadius: '50%',
            border: '1px dashed #e5e7eb',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#9ca3af',
            cursor: 'pointer',
            backgroundColor: '#ffffff',
            transition: 'all 0.2s ease',
        },
        descriptionBox: {
            backgroundColor: '#f9fafb',
            borderRadius: '12px',
            padding: '20px',
            marginTop: '24px',
        },
        descriptionTitle: {
            fontSize: '15px',
            fontWeight: '700',
            color: '#111827',
            marginBottom: '8px',
        },
        descriptionText: {
            fontSize: '14px',
            color: '#4b5563',
            lineHeight: '1.6',
            margin: 0,
        },
        tabBar: {
            display: 'flex',
            gap: '24px',
            marginTop: '32px',
            borderBottom: '1px solid #f3f4f6',
        },
        tab: (isActive) => ({
            padding: '12px 4px',
            fontSize: '14px',
            fontWeight: isActive ? '700' : '600',
            color: isActive ? '#6366f1' : '#6b7280',
            cursor: 'pointer',
            borderBottom: isActive ? '2px solid #6366f1' : '2px solid transparent',
            transition: 'all 0.2s ease',
        }),
        activitySection: {
            marginTop: '24px',
        },
        activityDate: {
            fontSize: '14px',
            fontWeight: '800',
            color: '#111827',
            marginBottom: '20px',
        },
        activityItem: {
            display: 'flex',
            gap: '12px',
            marginBottom: '20px',
        },
        activityAvatar: {
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            backgroundColor: '#e5e7eb',
        },
        activityContent: {
            flex: 1,
        },
        activityText: {
            fontSize: '14px',
            color: '#4b5563',
            margin: 0,
        },
        activityBold: {
            fontWeight: '700',
            color: '#111827',
        },
        activityTime: {
            fontSize: '12px',
            color: '#9ca3af',
            marginTop: '4px',
        },
        expiredTag: {
            backgroundColor: '#fee2e2',
            color: '#ef4444',
            padding: '2px 8px',
            borderRadius: '4px',
            fontSize: '11px',
            fontWeight: '700',
            marginLeft: '8px',
            display: 'inline-flex',
            alignItems: 'center',
        },
    };

    const activities = task.activities || [];

    return (
        <div style={styles.overlay} onClick={handleClose}>
            <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
                <div style={styles.header}>
                    <X size={20} style={{ cursor: 'pointer', color: '#6b7280' }} onClick={handleClose} />
                    <div style={styles.headerActions}>
                        <Clock size={20} style={{ cursor: 'pointer' }} />
                        <Star size={20} style={{ cursor: 'pointer' }} />
                        <MoreVertical size={20} style={{ cursor: 'pointer' }} />
                    </div>
                </div>

                <div style={styles.content}>
                    <h1 style={styles.title}>{task.title}</h1>

                    <div style={styles.detailRow}>
                        <div style={styles.detailLabel}>
                            <Clock size={16} /> Created time
                        </div>
                        <div style={styles.detailValue}>September 20, 2024 10:35 AM</div>
                    </div>

                    <div style={styles.detailRow}>
                        <div style={styles.detailLabel}>
                            <Settings size={16} /> Status
                        </div>
                        <div style={styles.detailValue}>
                            <span style={styles.statusTag}>{task.status}</span>
                        </div>
                    </div>

                    <div style={styles.detailRow}>
                        <div style={styles.detailLabel}>
                            <Shield size={16} /> Priority
                        </div>
                        <div style={styles.detailValue}>
                            <span style={styles.priorityTag}>{task.priority}</span>
                        </div>
                    </div>

                    <div style={styles.detailRow}>
                        <div style={styles.detailLabel}>
                            <Calendar size={16} /> Due Date
                        </div>
                        <div style={styles.detailValue}>
                            {task.date}
                            {isExpired(task.date) && (
                                <span style={styles.expiredTag}>Expired</span>
                            )}
                        </div>
                    </div>

                    <div style={styles.detailRow}>
                        <div style={styles.detailLabel}>
                            <Tag size={16} /> Tags
                        </div>
                        <div style={styles.detailValue}>
                            {task.tags && task.tags.length > 0 ? task.tags.map((tag, idx) => (
                                <span key={idx} style={{ ...styles.greyTag, display: 'flex', alignItems: 'center', gap: '4px', marginRight: '4px' }}>
                                    {tag}
                                    <X size={10} style={{ cursor: 'pointer' }} onClick={() => handleRemoveTag(tag)} />
                                </span>
                            )) : !isAddingTag && (
                                <span style={{ color: '#9ca3af', fontSize: '12px' }}>No tags</span>
                            )}
                            {isAddingTag ? (
                                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                    <input
                                        type="text"
                                        value={newTag}
                                        onChange={(e) => setNewTag(e.target.value)}
                                        onKeyDown={(e) => e.key === 'Enter' && handleAddTag()}
                                        autoFocus
                                        style={{
                                            padding: '2px 8px',
                                            borderRadius: '4px',
                                            border: '1px solid #6366f1',
                                            fontSize: '12px',
                                            outline: 'none',
                                            width: '80px'
                                        }}
                                    />
                                    <CheckCircle2 size={14} style={{ cursor: 'pointer', color: '#10b981' }} onClick={handleAddTag} />
                                    <X size={14} style={{ cursor: 'pointer', color: '#ef4444' }} onClick={() => { setIsAddingTag(false); setNewTag(''); }} />
                                </div>
                            ) : (
                                <div style={{ ...styles.plusButton, marginLeft: '8px' }} onClick={() => setIsAddingTag(true)}>
                                    <Plus size={14} />
                                </div>
                            )}
                        </div>
                    </div>

                    <div style={styles.detailRow}>
                        <div style={styles.detailLabel}>
                            <User size={16} /> Assignee
                        </div>
                        <div style={styles.detailValue}>
                            <div style={{ display: 'flex', marginLeft: '8px', alignItems: 'center' }}>
                                {(task.assignees && task.assignees.length > 0) ? task.assignees.map((assignee, idx) => {
                                    const avatar = assignee.avatar || assignee.profileImage;
                                    const name = assignee.name || 'User';
                                    return (
                                        <div
                                            key={assignee._id || idx}
                                            style={{
                                                ...styles.avatar,
                                                marginLeft: idx === 0 ? 0 : '-10px',
                                                zIndex: 10 - idx,
                                                backgroundColor: avatar ? 'transparent' : '#6366f1'
                                            }}
                                            title={name}
                                        >
                                            {avatar ? (
                                                <img src={avatar} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
                                            ) : (
                                                getInitials(name)
                                            )}
                                        </div>
                                    );
                                }) : (
                                    <div style={{ ...styles.avatar, marginLeft: 0, backgroundColor: '#f3f4f6', color: '#9ca3af' }}>
                                        ?
                                    </div>
                                )}
                                <div style={{ ...styles.plusButton, marginLeft: '8px' }} onClick={(e) => {
                                    e.stopPropagation();
                                    setIsAddAssigneeModalOpen(true);
                                }}>
                                    <Plus size={14} />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div style={styles.descriptionBox}>
                        <div style={styles.descriptionTitle}>Project Description</div>
                        <p style={styles.descriptionText}>
                            {task.description || 'Analyze top 5 competitors in the market. Focus on pricing strategies and feature sets.'}
                        </p>
                    </div>

                    <div style={styles.tabBar}>
                        {['Activity', 'My Work', 'Assigned', 'Comments'].map(tab => (
                            <div
                                key={tab}
                                style={styles.tab(activeTab === tab)}
                                onClick={() => setActiveTab(tab)}
                            >
                                {tab}
                            </div>
                        ))}
                    </div>

                    {activeTab === 'Activity' && (
                        <div style={styles.activitySection}>
                            {activities.length > 0 ? (
                                <>
                                    <div style={styles.activityDate}>Recent Activity</div>
                                    {activities.map((item, i) => (
                                        <div key={i} style={styles.activityItem}>
                                            <div style={{
                                                ...styles.activityAvatar,
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                backgroundColor: item.avatar ? 'transparent' : '#6366f1',
                                                color: '#ffffff',
                                                fontSize: '12px',
                                                fontWeight: '700'
                                            }}>
                                                {item.avatar ? (
                                                    <img src={item.avatar} alt={item.user} style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
                                                ) : (
                                                    getInitials(item.user)
                                                )}
                                            </div>
                                            <div style={styles.activityContent}>
                                                <p style={styles.activityText}>
                                                    <span style={styles.activityBold}>{item.user}</span> {item.action} <span style={styles.activityBold}>{item.target}</span>
                                                </p>
                                                <div style={styles.activityTime}>
                                                    {new Date(item.createdAt || item.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                    {' • '}
                                                    {new Date(item.createdAt || item.time).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </>
                            ) : (
                                <div style={{ textAlign: 'center', padding: '32px 0', color: '#6b7280', fontSize: '14px', backgroundColor: '#f9fafb', borderRadius: '16px', border: '1px dashed #e5e7eb' }}>
                                    No activity recorded yet for this task.
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'Assigned' && (
                        <div style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {(task.assignees && task.assignees.length > 0) ? task.assignees.map((assignee, i) => (
                                <div key={assignee._id || i} style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '16px',
                                    padding: '16px',
                                    backgroundColor: '#f9fafb',
                                    borderRadius: '16px',
                                    border: '1px solid #f3f4f6'
                                }}>
                                    <div style={{
                                        ...styles.avatar,
                                        marginLeft: 0,
                                        width: '40px',
                                        height: '40px',
                                        fontSize: '14px',
                                        backgroundColor: '#6366f1'
                                    }}>
                                        {getInitials(assignee.name)}
                                    </div>
                                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                                        <span style={{ fontWeight: '700', color: '#111827', fontSize: '15px' }}>{assignee.name}</span>
                                        <span style={{ fontSize: '13px', color: '#6b7280' }}>
                                            {assignee.email || allUsers.find(u => u._id === (assignee._id || assignee))?.email || 'No email provided'}
                                        </span>
                                    </div>
                                </div>
                            )) : (
                                <div style={{ textAlign: 'center', padding: '32px 0', color: '#6b7280', fontSize: '14px', backgroundColor: '#f9fafb', borderRadius: '16px', border: '1px dashed #e5e7eb' }}>
                                    No users assigned to this task.
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'Comments' && (
                        <div style={{ marginTop: '24px' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', paddingBottom: '24px', paddingRight: '4px' }}>
                                {(task.comments && task.comments.length > 0) ? task.comments.map((comment, i) => (
                                    <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                        <div style={{ display: 'flex', gap: '12px' }}>
                                            <div style={{
                                                width: '40px',
                                                height: '40px',
                                                borderRadius: '12px',
                                                backgroundColor: '#6366f1',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                fontSize: '14px',
                                                color: '#ffffff',
                                                fontWeight: '700',
                                                boxShadow: '0 4px 12px rgba(99, 102, 241, 0.15)',
                                                flexShrink: 0
                                            }}>
                                                {getInitials(comment.user)}
                                            </div>
                                            <div style={{ flex: 1 }}>
                                                <div style={{ backgroundColor: '#ffffff', border: '1px solid #f3f4f6', borderRadius: '16px', padding: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                                                        <span style={{ fontWeight: '600', color: '#111827', fontSize: '15px' }}>{comment.user}</span>
                                                        <span style={{ fontSize: '12px', color: '#9ca3af' }}>{new Date(comment.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                                    </div>
                                                    <p style={{ color: '#4b5563', fontSize: '15px', lineHeight: '1.5', margin: 0, wordBreak: 'break-word' }}>
                                                        {comment.text}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )) : (
                                    <div style={{ textAlign: 'center', padding: '32px 0', color: '#6b7280', fontSize: '14px', backgroundColor: '#f9fafb', borderRadius: '16px', border: '1px dashed #e5e7eb' }}>
                                        No comments yet. Be the first to start the conversation!
                                    </div>
                                )}
                            </div>

                            <div style={{ marginTop: 'auto', paddingTop: '16px', paddingBottom: '8px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', backgroundColor: '#ffffff', border: '1px solid #e5e7eb', borderRadius: '100px', padding: '8px 8px 8px 16px', boxShadow: '0 2px 6px rgba(0,0,0,0.02)' }}>

                                    <input
                                        type="text"
                                        value={newComment}
                                        onChange={(e) => setNewComment(e.target.value)}
                                        onKeyDown={(e) => e.key === 'Enter' && handleAddComment()}
                                        placeholder="Write a comment..."
                                        style={{ flex: 1, border: 'none', outline: 'none', fontSize: '15px', color: '#111827', backgroundColor: 'transparent' }}
                                    />

                                    <button
                                        onClick={handleAddComment}
                                        style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: '#6366f1', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', cursor: 'pointer', padding: 0 }}
                                    >
                                        <Send size={16} style={{ marginLeft: '-2px' }} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {isAddAssigneeModalOpen && (
                <div style={styles.overlay} onClick={() => {
                    setIsAddAssigneeModalOpen(false);
                    setSelectedUserForAssignment(null);
                }}>
                    <div style={{
                        ...styles.modal,
                        maxWidth: '400px',
                        height: 'auto',
                        padding: '32px',
                        gap: '24px',
                        position: 'fixed',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        display: 'flex',
                        flexDirection: 'column'
                    }} onClick={(e) => e.stopPropagation()}>
                        <div style={{ ...styles.header, padding: 0 }}>
                            <h2 style={{ ...styles.title, fontSize: '20px', margin: 0 }}>Add Assignee</h2>
                            <X size={20} style={{ cursor: 'pointer', color: '#6b7280' }} onClick={() => {
                                setIsAddAssigneeModalOpen(false);
                                setSelectedUserForAssignment(null);
                            }} />
                        </div>

                        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                            <Search size={20} style={{ position: 'absolute', left: '16px', color: '#9ca3af' }} />
                            <input
                                type="text"
                                placeholder="Search users..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                style={{
                                    width: '100%',
                                    padding: '14px 16px 14px 52px',
                                    borderRadius: '16px',
                                    border: '1px solid #e5e7eb',
                                    fontSize: '15px',
                                    outline: 'none',
                                    backgroundColor: '#f9fafb',
                                }}
                            />
                        </div>

                        <div style={{ maxHeight: '200px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            {allUsers
                                .filter(u =>
                                    u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                    (u.email && u.email.toLowerCase().includes(searchQuery.toLowerCase()))
                                )
                                .map(u => (
                                    <div
                                        key={u._id}
                                        onClick={() => setSelectedUserForAssignment(u)}
                                        style={{
                                            padding: '12px 16px',
                                            borderRadius: '12px',
                                            cursor: 'pointer',
                                            backgroundColor: selectedUserForAssignment?._id === u._id ? '#eff6ff' : 'transparent',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '12px',
                                            transition: 'all 0.2s ease',
                                            border: selectedUserForAssignment?._id === u._id ? '1px solid #6366f1' : '1px solid transparent'
                                        }}
                                    >
                                        <div style={{
                                            ...styles.avatar,
                                            marginLeft: 0,
                                            backgroundColor: '#6366f1',
                                            width: '32px',
                                            height: '32px'
                                        }}>
                                            {getInitials(u.name)}
                                        </div>
                                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                                            <span style={{ fontSize: '14px', fontWeight: '600', color: '#111827' }}>{u.name}</span>
                                            <span style={{ fontSize: '12px', color: '#6b7280' }}>{u.email}</span>
                                        </div>
                                    </div>
                                ))}
                            {allUsers.filter(u => u.name.toLowerCase().includes(searchQuery.toLowerCase())).length === 0 && (
                                <div style={{ textAlign: 'center', padding: '16px', color: '#6b7280', fontSize: '14px' }}>
                                    No users found
                                </div>
                            )}
                        </div>

                        <button
                            onClick={handleAddAssignee}
                            disabled={!selectedUserForAssignment}
                            style={{
                                backgroundColor: selectedUserForAssignment ? '#6366f1' : '#e5e7eb',
                                color: '#ffffff',
                                padding: '14px',
                                borderRadius: '16px',
                                border: 'none',
                                fontSize: '15px',
                                fontWeight: '700',
                                cursor: selectedUserForAssignment ? 'pointer' : 'not-allowed',
                                boxShadow: selectedUserForAssignment ? '0 4px 12px rgba(99, 102, 241, 0.2)' : 'none',
                                transition: 'all 0.2s ease',
                            }}
                        >
                            Add
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TaskDetailModal;
