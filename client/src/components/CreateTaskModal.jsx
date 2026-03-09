import React, { useState } from 'react';
import { X } from 'lucide-react';

const CreateTaskModal = ({ columnTitle, onClose, onCreate }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('Low');
    const [dueDate, setDueDate] = useState('');
    const [tags, setTags] = useState('');

    const styles = {
        overlay: {
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
        },
        modal: {
            backgroundColor: '#ffffff',
            borderRadius: '24px',
            width: '100%',
            maxWidth: '500px',
            padding: '32px',
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.15)',
            position: 'relative',
        },
        header: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
        },
        title: {
            fontSize: '24px',
            fontWeight: '800',
            color: '#111827',
            margin: 0,
        },
        closeBtn: {
            cursor: 'pointer',
            color: '#6b7280',
        },
        formItem: {
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'flex-start',
            gap: '24px',
        },
        label: {
            width: '100px',
            fontSize: '14px',
            fontWeight: '600',
            color: '#4b5563',
            marginTop: '10px',
        },
        input: {
            flex: 1,
            padding: '12px 16px',
            borderRadius: '10px',
            border: '1px solid #e5e7eb',
            fontSize: '14px',
            color: '#111827',
            backgroundColor: '#ffffff',
            outline: 'none',
            fontFamily: 'inherit',
        },
        textarea: {
            flex: 1,
            padding: '12px 16px',
            borderRadius: '10px',
            border: '1px solid #e5e7eb',
            fontSize: '14px',
            color: '#111827',
            backgroundColor: '#ffffff',
            outline: 'none',
            minHeight: '100px',
            resize: 'vertical',
            fontFamily: 'inherit',
        },
        select: {
            flex: 1,
            padding: '12px 16px',
            borderRadius: '10px',
            border: '1px solid #e5e7eb',
            fontSize: '14px',
            color: '#111827',
            backgroundColor: '#ffffff',
            outline: 'none',
            cursor: 'pointer',
            fontFamily: 'inherit',
        },
        footer: {
            display: 'flex',
            justifyContent: 'flex-start',
            marginTop: '8px',
        },
        submitBtn: {
            backgroundColor: '#6366f1',
            color: '#ffffff',
            padding: '12px 24px',
            borderRadius: '10px',
            border: 'none',
            fontSize: '14px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'background-color 0.2s',
        },
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) return;

        onCreate({
            title,
            description,
            priority,
            date: dueDate || new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
            status: columnTitle === 'To do' ? 'Not Started' : (columnTitle === 'In Progress' ? 'In Progress' : 'Done'),
            assignees: [], // Initially empty, will be added via context in KanbanBoard if needed
            comments: [],
            links: 0,
            tags: tags.split(',').map(tag => tag.trim()).filter(tag => tag !== ''),
        });
        onClose();
    };

    return (
        <div style={styles.overlay} onClick={onClose}>
            <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
                <div style={styles.header}>
                    <h2 style={styles.title}>Create New Task in {columnTitle}</h2>
                    <X size={20} style={styles.closeBtn} onClick={onClose} />
                </div>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    <div style={styles.formItem}>
                        <label style={styles.label}>Title</label>
                        <input
                            type="text"
                            placeholder="Task Title"
                            style={styles.input}
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />
                    </div>

                    <div style={styles.formItem}>
                        <label style={styles.label}>Description</label>
                        <textarea
                            placeholder="Task Description"
                            style={styles.textarea}
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />
                    </div>

                    <div style={styles.formItem}>
                        <label style={styles.label}>Priority</label>
                        <select
                            style={styles.select}
                            value={priority}
                            onChange={(e) => setPriority(e.target.value)}
                        >
                            <option value="Low">Low</option>
                            <option value="Medium">Medium</option>
                            <option value="High">High</option>
                        </select>
                    </div>

                    <div style={styles.formItem}>
                        <label style={styles.label}>Due Date</label>
                        <input
                            type="date"
                            style={styles.input}
                            value={dueDate}
                            onChange={(e) => setDueDate(e.target.value)}
                        />
                    </div>

                    <div style={styles.footer}>
                        <button type="submit" style={styles.submitBtn}>
                            Create Task
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateTaskModal;
