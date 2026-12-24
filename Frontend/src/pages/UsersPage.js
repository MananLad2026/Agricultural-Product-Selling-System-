import React, { useEffect, useState, useContext, useMemo } from "react";
import api from "../api";
import { AuthContext } from "../contexts/AuthContext";
import "./UsersPage.css";

const UsersPage = () => {
  const { user, token } = useContext(AuthContext);
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRole, setSelectedRole] = useState("all");

  useEffect(() => {
    if (user?.isAdmin) {
      api
        .get("/users", { headers: { Authorization: `Bearer ${token}` } })
        .then((res) => setUsers(res.data))
        .catch((err) => console.error(err));
    }
  }, [user, token]);

  // Calculate statistics
  const stats = useMemo(() => {
    const filteredUsers = users.filter(u => u._id !== user._id);
    return {
      total: filteredUsers.length,
      active: filteredUsers.filter(u => u.isActive !== false).length,
      inactive: filteredUsers.filter(u => u.isActive === false).length,
      admins: filteredUsers.filter(u => u.isAdmin).length,
    };
  }, [users, user]);

  // Filter users based on search and role
  const filteredUsers = useMemo(() => {
    return users
      .filter(u => u._id !== user._id)
      .filter(u => {
        const matchesSearch = u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            u.email.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesRole = selectedRole === "all" ||
                          (selectedRole === "admin" && u.isAdmin) ||
                          (selectedRole === "user" && !u.isAdmin);
        return matchesSearch && matchesRole;
      });
  }, [users, searchTerm, selectedRole, user]);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getUserStatus = (user) => {
    if (user.isActive === false) return { status: 'Inactive', color: '#e53e3e' };
    return { status: 'Active', color: '#48bb78' };
  };

  if (!user?.isAdmin) return <div>Not authorized</div>;

  return (
    <div className="admin-users-page">
      {/* Header Section */}
      <div className="admin-header">
        <div className="header-content">
          <div className="header-left">
            <h1 className="page-title">👥 User Management</h1>
            <p className="page-subtitle">Manage customer accounts and user data</p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <div className="stat-info">
              <h3>{stats.total}</h3>
              <p>Total Users</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <div className="stat-info">
              <h3>{stats.active}</h3>
              <p>Active Users</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">⏸️</div>
            <div className="stat-info">
              <h3>{stats.inactive}</h3>
              <p>Inactive Users</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">👑</div>
            <div className="stat-info">
              <h3>{stats.admins}</h3>
              <p>Administrators</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters Section */}
      <div className="filters-section">
        <div className="filters-content">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search users by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <span className="search-icon">🔍</span>
          </div>

          <div className="role-filter">
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              className="role-select"
            >
              <option value="all">All Users</option>
              <option value="admin">Administrators</option>
              <option value="user">Regular Users</option>
            </select>
          </div>

          <div className="results-count">
            <span>{filteredUsers.length} users found</span>
          </div>
        </div>
      </div>

      {/* Users Section */}
      <div className="users-section">
        {filteredUsers.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">👥</div>
            <h3>No users found</h3>
            <p>No users match your current search criteria.</p>
          </div>
        ) : (
          <div className="users-grid">
            {filteredUsers.map((u) => {
              const userStatus = getUserStatus(u);
              return (
                <div key={u._id} className="user-card">
                  <div className="user-header">
                    <div className="user-avatar">
                      <span>{u.name.charAt(0).toUpperCase()}</span>
                    </div>
                    <div className="user-info">
                      <h3 className="user-name">{u.name}</h3>
                      <p className="user-email">{u.email}</p>
                      <div className="user-badges">
                        {u.isAdmin && (
                          <span className="role-badge admin">👑 Admin</span>
                        )}
                        <span
                          className="status-badge"
                          style={{ backgroundColor: `${userStatus.color}20`, color: userStatus.color }}
                        >
                          {userStatus.status}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="user-details">
                    <div className="detail-row">
                      <span className="detail-label">Orders:</span>
                      <span className="detail-value">{u.orderCount || 0}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Joined:</span>
                      <span className="detail-value">{formatDate(u.createdAt || u.date)}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Last Login:</span>
                      <span className="detail-value">
                        {u.lastLogin ? formatDate(u.lastLogin) : 'Never'}
                      </span>
                    </div>
                  </div>

                  <div className="user-actions">
                    <button className="action-btn view-orders">
                      📦 View Orders
                    </button>
                    <button className="action-btn contact-user">
                      📧 Contact
                    </button>
                    {u.isActive !== false ? (
                      <button className="action-btn deactivate">
                        ⏸️ Deactivate
                      </button>
                    ) : (
                      <button className="action-btn activate">
                        ✅ Activate
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default UsersPage;
