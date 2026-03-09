import React from 'react';
import {
    ChevronRight,
    ArrowLeft,
    Search,
    HelpCircle,
    Bell,
    UserPlus,
    Share2,
    LayoutGrid,
    List,
    Table as TableIcon,
    Clock,
    Filter,
    Layers,
    ArrowUpDown,
    MoreHorizontal
} from 'lucide-react';

const TaskNavbar = ({ searchQuery, onSearchChange, statusFilter, onStatusChange, activeView = 'board', onViewChange, taskData }) => {
    const [showStatusDropdown, setShowStatusDropdown] = React.useState(false);

    const getInitials = (name) => {
        if (!name) return 'U';
        return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    };

    // Extract unique assignees from all tasks
    const allTasks = taskData ? [...taskData.todo, ...taskData.inProgress, ...taskData.done] : [];
    const uniqueAssignees = [];
    const seenIds = new Set();

    allTasks.forEach(task => {
        if (task.assignees) {
            task.assignees.forEach(assignee => {
                const id = assignee._id || assignee;
                if (!seenIds.has(id)) {
                    seenIds.add(id);
                    uniqueAssignees.push(assignee);
                }
            });
        }
    });

    const displayAssignees = uniqueAssignees.slice(0, 4);
    const extraCount = uniqueAssignees.length > 4 ? uniqueAssignees.length - 4 : 0;

    const styles = {
        container: {
            display: 'flex',
            flexDirection: 'column',
            width: '100%',
            backgroundColor: '#ffffff',
            padding: '16px 32px 0 32px',
            boxSizing: 'border-box',
            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
        },
        // Top Row Styles
        topRow: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '32px',
        },
        breadcrumbs: {
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            color: '#6b7280',
            fontSize: '14px',
        },
        breadcrumbLink: {
            cursor: 'pointer',
        },
        breadcrumbActive: {
            color: '#111827',
            fontWeight: '600',
        },
        topActions: {
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
        },
        searchContainer: {
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
        },
        searchInput: {
            padding: '8px 12px 8px 36px',
            borderRadius: '8px',
            border: '1px solid #e5e7eb',
            backgroundColor: '#f9fafb',
            fontSize: '14px',
            width: '240px',
            outline: 'none',
        },
        searchIcon: {
            position: 'absolute',
            left: '12px',
            color: '#9ca3af',
        },
        statusSelect: {
            padding: '8px 12px',
            borderRadius: '8px',
            border: '1px solid #e5e7eb',
            backgroundColor: '#ffffff',
            fontSize: '14px',
            fontWeight: '600',
            color: '#374151',
            outline: 'none',
            cursor: 'pointer',
        },
        iconButton: {
            cursor: 'pointer',
            color: '#6b7280',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '4px',
            borderRadius: '6px',
            transition: 'background-color 0.2s',
        },
        // Header Row Styles
        headerRow: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: '32px',
        },
        titleSection: {
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
        },
        title: {
            fontSize: '32px',
            fontWeight: '800',
            color: '#111827',
            margin: 0,
        },
        description: {
            fontSize: '14px',
            color: '#6b7280',
            margin: 0,
        },
        headerActions: {
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
        },
        avatarGroup: {
            display: 'flex',
            alignItems: 'center',
            marginRight: '8px',
        },
        avatar: {
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            border: '2px solid #ffffff',
            marginLeft: '-8px',
            backgroundColor: '#e5e7eb',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '12px',
            color: '#4b5563',
            overflow: 'hidden',
        },
        avatarCount: {
            marginLeft: '-8px',
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            border: '2px solid #ffffff',
            backgroundColor: '#f3f4f6',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '12px',
            fontWeight: '600',
            color: '#6b7280',
        },
        primaryButton: {
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            backgroundColor: '#6366f1',
            color: '#ffffff',
            padding: '8px 16px',
            borderRadius: '8px',
            border: 'none',
            fontSize: '14px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'background-color 0.2s',
        },
        secondaryButton: {
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            backgroundColor: '#ffffff',
            color: '#374151',
            padding: '8px 16px',
            borderRadius: '8px',
            border: '1px solid #e5e7eb',
            fontSize: '14px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'background-color 0.2s',
        },
        // Bottom Row Styles
        bottomRow: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid #f3f4f6',
        },
        tabs: {
            display: 'flex',
            gap: '24px',
        },
        tab: {
            padding: '0 0 12px 0',
            fontSize: '14px',
            fontWeight: '600',
            color: '#6b7280',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            position: 'relative',
        },
        tabActive: {
            color: '#6366f1',
        },
        tabIndicator: {
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '2px',
            backgroundColor: '#6366f1',
            borderRadius: '2px',
        },
        filterActions: {
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            paddingBottom: '12px',
        },
        filterItem: {
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '14px',
            fontWeight: '600',
            color: '#4b5563',
            cursor: 'pointer',
            position: 'relative',
        },
        statusLabel: {
            color: '#374151',
            fontWeight: '600',
            transition: 'color 0.2s',
        },
        dropdownMenu: {
            position: 'absolute',
            top: '100%',
            left: '0',
            backgroundColor: '#ffffff',
            borderRadius: '12px',
            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
            border: '1px solid #f3f4f6',
            padding: '8px',
            zIndex: 100,
            minWidth: '160px',
            marginTop: '8px',
        },
        dropdownItem: (isActive) => ({
            padding: '8px 12px',
            borderRadius: '8px',
            fontSize: '14px',
            fontWeight: '500',
            color: isActive ? '#6366f1' : '#374151',
            backgroundColor: isActive ? '#f5f7ff' : 'transparent',
            cursor: 'pointer',
            transition: 'all 0.2s',
            display: 'block',
            textAlign: 'left',
            width: '100%',
            border: 'none',
        })
    };

    const statuses = ['All', 'Not Started', 'In Research', 'In Progress', 'Done'];

    return (
        <div style={styles.container}>
            {/* Top Row */}
            <div style={styles.topRow}>
                <div style={styles.breadcrumbs}>
                    <div style={styles.iconButton}><ArrowLeft size={18} /></div>
                    <span style={styles.breadcrumbLink}>Team spaces</span>
                    <ChevronRight size={14} />
                    <span style={styles.breadcrumbActive}>Tasks</span>
                </div>
                <div style={styles.topActions}>
                    <div style={styles.searchContainer}>
                        <Search size={16} style={styles.searchIcon} />
                        <input
                            type="text"
                            placeholder="Search"
                            style={styles.searchInput}
                            value={searchQuery}
                            onChange={(e) => onSearchChange(e.target.value)}
                        />
                    </div>
                    <div style={styles.iconButton}><HelpCircle size={20} /></div>
                    <div style={styles.iconButton}><Bell size={20} /></div>
                </div>
            </div>

            {/* Header Row */}
            <div style={styles.headerRow}>
                <div style={styles.titleSection}>
                    <h1 style={styles.title}>Tasks</h1>
                    <p style={styles.description}>Short description will be placed here</p>
                </div>
                <div style={styles.headerActions}>
                    <div style={styles.avatarGroup}>
                        {displayAssignees.map((assignee, idx) => {
                            const name = assignee.name || 'User';
                            const avatar = assignee.avatar || assignee.profileImage;
                            return (
                                <div key={assignee._id || idx} style={{
                                    ...styles.avatar,
                                    zIndex: 10 - idx,
                                    backgroundColor: avatar ? 'transparent' : '#6366f1',
                                    color: '#ffffff',
                                    fontWeight: '700'
                                }} title={name}>
                                    {avatar ? (
                                        <img src={avatar} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    ) : (
                                        getInitials(name)
                                    )}
                                </div>
                            );
                        })}
                        {extraCount > 0 && <div style={styles.avatarCount}>+{extraCount}</div>}
                        {uniqueAssignees.length === 0 && (
                            <div style={{ ...styles.avatar, backgroundColor: '#f3f4f6', color: '#9ca3af', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px' }}>
                                ?
                            </div>
                        )}
                    </div>
                    <button style={styles.primaryButton}>
                        <UserPlus size={18} />
                        Invite Member
                    </button>
                    <button style={styles.secondaryButton}>
                        <Share2 size={18} />
                        Share
                    </button>
                </div>
            </div>

            {/* Bottom Row */}
            <div style={styles.bottomRow}>
                <div style={styles.tabs}>
                    <div
                        style={{ ...styles.tab, ...(activeView === 'overview' ? styles.tabActive : {}) }}
                        onClick={() => onViewChange?.('overview')}
                    >
                        Overview
                        {activeView === 'overview' && <div style={styles.tabIndicator}></div>}
                    </div>
                    <div
                        style={{ ...styles.tab, ...(activeView === 'board' ? styles.tabActive : {}) }}
                        onClick={() => onViewChange?.('board')}
                    >
                        <LayoutGrid size={16} />
                        Board
                        {activeView === 'board' && <div style={styles.tabIndicator}></div>}
                    </div>
                    <div
                        style={{ ...styles.tab, ...(activeView === 'list' ? styles.tabActive : {}) }}
                        onClick={() => onViewChange?.('list')}
                    >
                        <List size={16} />
                        List
                        {activeView === 'list' && <div style={styles.tabIndicator}></div>}
                    </div>
                    <div
                        style={{ ...styles.tab, ...(activeView === 'table' ? styles.tabActive : {}) }}
                        onClick={() => onViewChange?.('table')}
                    >
                        <TableIcon size={16} />
                        Table
                        {activeView === 'table' && <div style={styles.tabIndicator}></div>}
                    </div>
                    <div
                        style={{ ...styles.tab, ...(activeView === 'timeline' ? styles.tabActive : {}) }}
                        onClick={() => onViewChange?.('timeline')}
                    >
                        <Clock size={16} />
                        Timeline
                        {activeView === 'timeline' && <div style={styles.tabIndicator}></div>}
                    </div>
                </div>
                <div style={styles.filterActions}>
                    <div
                        style={styles.filterItem}
                        onClick={() => setShowStatusDropdown(!showStatusDropdown)}
                    >
                        <Filter size={18} />
                        Filter
                        {showStatusDropdown && (
                            <div style={styles.dropdownMenu} onClick={(e) => e.stopPropagation()}>
                                {statuses.map((status) => (
                                    <button
                                        key={status}
                                        style={styles.dropdownItem(statusFilter === status)}
                                        onClick={() => {
                                            onStatusChange(status);
                                            setShowStatusDropdown(false);
                                        }}
                                    >
                                        {status === 'All' ? 'All Statuses' : status}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                    <div style={styles.filterItem}>
                        <Layers size={18} />
                        Group by
                    </div>
                    <div style={styles.filterItem}>
                        <ArrowUpDown size={18} />
                        Sort
                    </div>

                </div>
            </div>
        </div>
    );
};

export default TaskNavbar;
