import React, { useState } from 'react';
import { Mail, User, Edit3, Calendar, Award, Trash2, AlertTriangle, Save, X } from 'lucide-react';

const Profile = ({ user, onLogout, onUpdateUser }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
    });
    const [loading, setLoading] = useState(false);

    const styles = {
        container: {
            padding: '40px',
            maxWidth: '900px',
            margin: '0 auto',
            fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif',
        },
        header: {
            marginBottom: '40px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
        },
        title: {
            fontSize: '32px',
            fontWeight: '800',
            color: '#111827',
            letterSpacing: '-0.5px',
        },
        editBtn: {
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '10px 20px',
            borderRadius: '12px',
            backgroundColor: isEditing ? '#f3f4f6' : '#111827',
            color: isEditing ? '#4b5563' : '#ffffff',
            fontWeight: '600',
            border: 'none',
            cursor: 'pointer',
            fontSize: '14px',
            transition: 'all 0.2s ease',
        },
        saveBtn: {
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '10px 20px',
            borderRadius: '12px',
            backgroundColor: '#6366f1',
            color: '#ffffff',
            fontWeight: '600',
            border: 'none',
            cursor: 'pointer',
            fontSize: '14px',
            transition: 'all 0.2s ease',
        },
        card: {
            backgroundColor: '#ffffff',
            borderRadius: '24px',
            padding: '40px',
            boxShadow: '0 4px 25px rgba(0, 0, 0, 0.03)',
            border: '1px solid #f3f4f6',
            display: 'flex',
            flexDirection: 'column',
            gap: '32px',
        },
        profileHeader: {
            display: 'flex',
            alignItems: 'center',
            gap: '24px',
        },
        avatar: {
            width: '100px',
            height: '100px',
            borderRadius: '32px',
            backgroundColor: '#6366f1',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '36px',
            color: '#ffffff',
            fontWeight: '700',
            boxShadow: '0 10px 30px rgba(99, 102, 241, 0.15)',
        },
        name: {
            fontSize: '24px',
            fontWeight: '700',
            color: '#111827',
            margin: 0,
        },
        role: {
            fontSize: '15px',
            color: '#6b7280',
            marginTop: '2px',
            margin: 0,
        },
        detailsGrid: {
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '24px',
        },
        detailSection: {
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
        },
        label: {
            fontSize: '12px',
            fontWeight: '600',
            color: '#9ca3af',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
        },
        value: {
            fontSize: '16px',
            fontWeight: '600',
            color: '#1f2937',
            padding: '14px 18px',
            backgroundColor: '#f9fafb',
            borderRadius: '14px',
            border: '1px solid #f3f4f6',
        },
        input: {
            fontSize: '16px',
            fontWeight: '600',
            color: '#1f2937',
            padding: '14px 18px',
            backgroundColor: '#ffffff',
            borderRadius: '14px',
            border: '2px solid #6366f1',
            outline: 'none',
            fontFamily: 'inherit',
        },
        dangerZone: {
            marginTop: '20px',
            padding: '32px',
            backgroundColor: '#fffafb',
            borderRadius: '24px',
            border: '1px solid #fee2e2',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
        },
        dangerTitle: {
            fontSize: '18px',
            fontWeight: '700',
            color: '#991b1b',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
        },
        dangerText: {
            fontSize: '14px',
            color: '#b91c1c',
            lineHeight: '1.5',
        },
        deleteBtn: {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            padding: '12px 24px',
            borderRadius: '12px',
            backgroundColor: '#ef4444',
            color: '#ffffff',
            fontWeight: '600',
            border: 'none',
            cursor: 'pointer',
            fontSize: '14px',
            transition: 'all 0.2s ease',
            width: 'fit-content',
        }
    };

    const handleSave = async () => {
        setLoading(true);
        try {
            const response = await fetch(`https://pupa-intern.onrender.com/api/user/${user.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                const data = await response.json();
                onUpdateUser(data.user);
                setIsEditing(false);
            } else {
                alert('Failed to update profile');
            }
        } catch (error) {
            console.error('Update error:', error);
            alert('An error occurred while updating profile');
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        setFormData({
            name: user?.name || '',
            email: user?.email || '',
        });
        setIsEditing(false);
    };

    const handleDelete = async () => {
        if (window.confirm("Are you sure you want to delete your account? This action is permanent and cannot be undone.")) {
            try {
                const response = await fetch(`https://pupa-intern.onrender.com/api/user/${user.id}`, {
                    method: 'DELETE',
                });

                if (response.ok) {
                    onLogout();
                } else {
                    alert('Failed to delete account');
                }
            } catch (error) {
                console.error('Delete error:', error);
                alert('An error occurred while deleting account');
            }
        }
    };

    const getInitials = (name) => {
        if (!name) return 'U';
        return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    };

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h1 style={styles.title}>My Profile</h1>
                <div style={{ display: 'flex', gap: '12px' }}>
                    {isEditing ? (
                        <>
                            <button style={styles.editBtn} onClick={handleCancel}>
                                <X size={18} />
                                Cancel
                            </button>
                            <button style={styles.saveBtn} onClick={handleSave} disabled={loading}>
                                <Save size={18} />
                                {loading ? 'Saving...' : 'Save Changes'}
                            </button>
                        </>
                    ) : (
                        <button style={styles.editBtn} onClick={() => setIsEditing(true)}>
                            <Edit3 size={18} />
                            Edit Profile
                        </button>
                    )}
                </div>
            </div>

            <div style={styles.card}>
                <div style={styles.profileHeader}>
                    <div style={styles.avatar}>
                        {getInitials(user?.name)}
                    </div>
                    <div>
                        <h2 style={styles.name}>{user?.name}</h2>
                        <p style={styles.role}>Platform Administrator</p>
                    </div>
                </div>

                <div style={styles.detailsGrid}>
                    <div style={styles.detailSection}>
                        <div style={styles.label}>
                            <User size={16} />
                            Full Name
                        </div>
                        {isEditing ? (
                            <input
                                style={styles.input}
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                        ) : (
                            <div style={styles.value}>{user?.name}</div>
                        )}
                    </div>

                    <div style={styles.detailSection}>
                        <div style={styles.label}>
                            <Mail size={16} />
                            Email Address
                        </div>
                        {isEditing ? (
                            <input
                                style={styles.input}
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />
                        ) : (
                            <div style={styles.value}>{user?.email}</div>
                        )}
                    </div>

                    <div style={styles.detailSection}>
                        <div style={styles.label}>
                            <Calendar size={16} />
                            Joined Date
                        </div>
                        <div style={styles.value}>February 19, 2026</div>
                    </div>

                    <div style={styles.detailSection}>
                        <div style={styles.label}>
                            <Award size={16} />
                            Account Accuracy
                        </div>
                        <div style={styles.value}>Verified Professional</div>
                    </div>
                </div>
            </div>

            {!isEditing && (
                <div style={styles.dangerZone}>
                    <div style={styles.dangerTitle}>
                        <AlertTriangle size={20} />
                        Delete My Account
                    </div>
                    <p style={styles.dangerText}>
                        Deleting your account will permanently remove all your data and access. This action cannot be reversed.
                    </p>
                    <button style={styles.deleteBtn} onClick={handleDelete}>
                        <Trash2 size={18} />
                        Delete
                    </button>
                </div>
            )}
        </div>
    );
};

export default Profile;
