import React from 'react';
import {
    LayoutDashboard,
    Mail,
    Calendar,
    Plus,
    SquareCheckBig,
    FileText,
    Users,
    Settings,
    Info,
    MoreVertical,
    HomeIcon,
    LogOut
} from 'lucide-react';
const Sidebar = ({ user, onLogout, activeView, onViewChange }) => {
    const getInitials = (name) => {
        if (!name) return 'U';
        return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    };
    const styles = {
        container: {
            width: '280px',
            height: '100vh',
            backgroundColor: '#fcfcfc',
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '28px',
            borderRight: '1px solid #f0f0f0',
            color: '#6b7280',
            fontSize: '15px',
            boxSizing: 'border-box',
        },
        profileCard: {
            backgroundColor: '#ffffff',
            borderRadius: '10px',
            padding: '5px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            boxShadow: '0 4px 15px rgba(0, 0, 0, 0.04)',
            marginTop: '8px',
            position: 'relative',
        },
        avatar: {
            width: '44px',
            height: '44px',
            borderRadius: '50%',
            objectFit: 'cover',
        },
        profileInfo: {
            display: 'flex',
            flexDirection: 'column',
            flex: 1,
            overflow: 'hidden'
        },
        profileName: {
            fontSize: '15px',
            fontWeight: '800',
            color: '#111827',
            lineHeight: '1.1',
            textOverflow: 'ellipsis',
            overflow: 'hidden',
            whiteSpace: 'nowrap'
        },
        profileEmail: {
            paddingTop: '5px',
            fontSize: '13px',
            color: '#9ca3af',
            textOverflow: 'ellipsis',
            overflow: 'hidden',
            whiteSpace: 'nowrap'
        },

        section: {
            display: 'flex',
            flexDirection: 'column',
            gap: '6px',
        },
        sectionTitle: {
            fontSize: '11.5px',
            fontWeight: '600',
            color: '#9ca3af',
            paddingLeft: '12px',
            marginBottom: '8px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            textTransform: 'none',
        },
        navItem: {
            fontSize: '13.5px',
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
            padding: '10px 12px',
            borderRadius: '12px',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            fontWeight: '600',
            color: '#4b5563',
        },
        navItemActive: {
            backgroundColor: '#ffffff',
            border: '1px solid #f3f4f6',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.03)',
            color: '#111827',
            fontWeight: '700',
        },
        iconActive: {
            color: '#6366f1',
        },
        plusIcon: {
            cursor: 'pointer',
            color: '#9ca3af',
        },
        moreBtn: {
            color: '#9ca3af',
            cursor: 'pointer',
            padding: '6px',
            borderRadius: '50%',
            transition: 'all 0.2s ease',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'transparent',
            border: 'none'
        },
        moreBtnHover: {
            backgroundColor: '#f3f4f6',
            color: '#111827',
        },
        logoutBtn: {
            marginTop: 'auto',
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
            padding: '10px 12px',
            borderRadius: '12px',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            fontWeight: '600',
            color: '#ef4444',
            border: 'none',
            backgroundColor: 'transparent'
        },
    };

    return (
        <div style={styles.container}>
            {/* Profile Section */}
            <div style={styles.profileCard}>
                <div style={{
                    ...styles.avatar,
                    backgroundColor: '#6366f1',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '16px',
                    color: '#ffffff',
                    fontWeight: '700',
                    boxShadow: '0 4px 12px rgba(99, 102, 241, 0.15)',
                    flexShrink: 0
                }}>
                    {getInitials(user?.name)}
                </div>
                <div style={styles.profileInfo}>
                    <div style={styles.profileName}>{user?.name}</div>
                    <div style={styles.profileEmail}>{user?.email}</div>
                </div>
                <button
                    style={styles.moreBtn}
                    onMouseEnter={(e) => {
                        Object.assign(e.currentTarget.style, styles.moreBtnHover);
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = 'transparent';
                        e.currentTarget.style.color = '#9ca3af';
                    }}
                >
                    <MoreVertical size={20} />
                </button>

            </div>

            {/* Menu Section */}
            <div style={styles.section}>
                <div style={styles.sectionTitle}>Menu</div>
                <div style={styles.navItem}>
                    <HomeIcon size={20} />
                    <span>Dashboard</span>
                </div>
                <div style={styles.navItem}>
                    <Mail size={20} />
                    <span>Inbox</span>
                </div>
                <div style={styles.navItem}>
                    <Calendar size={20} />
                    <span>Calendar</span>
                </div>
            </div>

            {/* Team Spaces Section */}
            <div style={styles.section}>
                <div style={styles.sectionTitle}>
                    <span>Team space</span>
                    <Plus size={16} style={styles.plusIcon} />
                </div>
                <div
                    style={{ ...styles.navItem, ...(activeView === 'tasks' ? styles.navItemActive : {}) }}
                    onClick={() => onViewChange('tasks')}
                >
                    <SquareCheckBig size={20} style={activeView === 'tasks' ? styles.iconActive : {}} />
                    <span>Tasks</span>
                </div>
                <div style={styles.navItem}>
                    <FileText size={20} />
                    <span>Docs</span>
                </div>
                <div style={styles.navItem}>
                    <Users size={20} />
                    <span>Meeting</span>
                </div>
            </div>

            {/* Other Section */}
            <div style={styles.section}>
                <div style={styles.sectionTitle}>Other</div>
                <div
                    style={{ ...styles.navItem, ...(activeView === 'profile' ? styles.navItemActive : {}) }}
                    onClick={() => onViewChange('profile')}
                >
                    <Settings size={20} style={activeView === 'profile' ? styles.iconActive : {}} />
                    <span>Profile</span>
                </div>
                <div style={styles.navItem}>
                    <Info size={20} />
                    <span>Support</span>
                </div>
            </div>

            <button style={styles.logoutBtn} onClick={onLogout}>
                <LogOut size={20} />
                <span>Logout</span>
            </button>
        </div>
    );
};

export default Sidebar;
