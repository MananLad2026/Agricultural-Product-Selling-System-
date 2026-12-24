import React, { useEffect, useState } from "react";
import api from "../api";
import "./AdminOrdersPage.css";

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);

  // ✅ Safe Auth Config
  const getAuthConfig = () => {
    const userInfo = JSON.parse(localStorage.getItem("userInfo"));

    if (!userInfo || !userInfo.token) {
      alert("Please login again");
      window.location.href = "/login";
      return null;
    }

    return {
      headers: {
        Authorization: `Bearer ${userInfo.token}`,
        "Content-Type": "application/json",
      },
    };
  };

  // ✅ Fetch Orders
  const fetchOrders = async () => {
    try {
      setLoading(true);
      const config = getAuthConfig();
      if (!config) return;

      const { data } = await api.get("/orders", config);
      setOrders(data);
    } catch (error) {
      console.error(error.response?.data || error.message);

      if (error.response?.status === 401) {
        localStorage.removeItem("userInfo");
        alert("Session expired. Please login again.");
        window.location.href = "/login";
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  useEffect(() => {
    filterOrders();
  }, [orders, searchTerm, statusFilter]);

  const filterOrders = () => {
    let filtered = orders;

    if (searchTerm) {
      filtered = filtered.filter(order =>
        order.user?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order._id.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (statusFilter) {
      filtered = filtered.filter(order => order.status === statusFilter);
    }

    setFilteredOrders(filtered);
  };

  // ✅ Confirm Order
  const confirmOrder = async (id) => {
    try {
      const config = getAuthConfig();
      if (!config) return;

      await api.put(`/orders/${id}/confirm`, {}, config);

      alert("Order Confirmed ✅");
      fetchOrders();
    } catch (error) {
      console.error(error.response?.data || error.message);

      if (error.response?.status === 401) {
        localStorage.removeItem("userInfo");
        alert("Session expired. Please login again.");
        window.location.href = "/login";
      }
    }
  };

  // ✅ Ship Order
  const shipOrder = async (id) => {
    try {
      const config = getAuthConfig();
      if (!config) return;

      await api.put(`/orders/${id}/ship`, {}, config);

      alert("Order Shipped 🚚");
      fetchOrders();
    } catch (error) {
      console.error(error.response?.data || error.message);

      if (error.response?.status === 401) {
        localStorage.removeItem("userInfo");
        alert("Session expired. Please login again.");
        window.location.href = "/login";
      }
    }
  };

  // ✅ Status Color and Icon
  const getStatusConfig = (status) => {
    const configs = {
      Pending: { color: "#f59e0b", bgColor: "#fef3c7", icon: "⏳", label: "Pending" },
      Confirmed: { color: "#3b82f6", bgColor: "#dbeafe", icon: "✅", label: "Confirmed" },
      Shipped: { color: "#8b5cf6", bgColor: "#ede9fe", icon: "🚚", label: "Shipped" },
      Delivered: { color: "#10b981", bgColor: "#d1fae5", icon: "📦", label: "Delivered" },
      Cancelled: { color: "#ef4444", bgColor: "#fee2e2", icon: "❌", label: "Cancelled" }
    };
    return configs[status] || { color: "#6b7280", bgColor: "#f3f4f6", icon: "❓", label: status };
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getOrderStats = () => {
    const stats = {
      total: orders.length,
      pending: orders.filter(o => o.status === 'Pending').length,
      confirmed: orders.filter(o => o.status === 'Confirmed').length,
      shipped: orders.filter(o => o.status === 'Shipped').length,
      delivered: orders.filter(o => o.status === 'Delivered').length,
      totalRevenue: orders
        .filter(o => o.status !== 'Cancelled')
        .reduce((sum, order) => sum + (order.totalPrice || 0), 0)
    };
    return stats;
  };

  const stats = getOrderStats();

  return (
    <div className="admin-orders-page">
      {/* Header Section */}
      <div className="admin-header">
        <div className="header-content">
          <div className="header-left">
            <h1 className="page-title">📦 Order Management</h1>
            <p className="page-subtitle">Monitor and manage all customer orders</p>
          </div>
          <div className="header-right">
            <div className="refresh-btn" onClick={fetchOrders}>
              <span className="btn-icon">🔄</span>
              Refresh
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">📊</div>
            <div className="stat-info">
              <h3>{stats.total}</h3>
              <p>Total Orders</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">⏳</div>
            <div className="stat-info">
              <h3>{stats.pending}</h3>
              <p>Pending</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <div className="stat-info">
              <h3>{stats.confirmed}</h3>
              <p>Confirmed</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🚚</div>
            <div className="stat-info">
              <h3>{stats.shipped}</h3>
              <p>Shipped</p>
            </div>
          </div>
          <div className="stat-card revenue-card">
            <div className="stat-icon">💰</div>
            <div className="stat-info">
              <h3>₹{stats.totalRevenue.toLocaleString()}</h3>
              <p>Total Revenue</p>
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
              placeholder="Search by customer name or order ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <span className="search-icon">🔍</span>
          </div>

          <div className="status-filter">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="status-select"
            >
              <option value="">All Statuses</option>
              <option value="Pending">⏳ Pending</option>
              <option value="Confirmed">✅ Confirmed</option>
              <option value="Shipped">🚚 Shipped</option>
              <option value="Delivered">📦 Delivered</option>
              <option value="Cancelled">❌ Cancelled</option>
            </select>
          </div>

          <div className="results-count">
            <span>{filteredOrders.length} orders found</span>
          </div>
        </div>
      </div>

      {/* Orders Section */}
      <div className="orders-section">
        {loading ? (
          <div className="loading-state">
            <div className="loading-spinner"></div>
            <p>Loading orders...</p>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📦</div>
            <h3>No orders found</h3>
            <p>Try adjusting your search or filter criteria.</p>
          </div>
        ) : (
          <div className="orders-grid">
            {filteredOrders.map((order) => {
              const statusConfig = getStatusConfig(order.status);
              return (
                <div key={order._id} className="order-card">
                  <div className="order-header">
                    <div className="order-info">
                      <h3 className="order-id">Order #{order._id.slice(-8)}</h3>
                      <p className="customer-name">👤 {order.user?.name || 'Unknown Customer'}</p>
                      <p className="order-date">📅 {formatDate(order.createdAt)}</p>
                    </div>
                    <div className="order-status">
                      <span
                        className="status-badge"
                        style={{
                          backgroundColor: statusConfig.bgColor,
                          color: statusConfig.color
                        }}
                      >
                        {statusConfig.icon} {statusConfig.label}
                      </span>
                    </div>
                  </div>

                  <div className="order-details">
                    <div className="detail-item">
                      <span className="detail-label">Total Amount:</span>
                      <span className="detail-value total-amount">₹{order.totalPrice}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Items:</span>
                      <span className="detail-value">{order.orderItems?.length || 0} items</span>
                    </div>
                  </div>

                  {/* Order Items Preview */}
                  {order.orderItems && order.orderItems.length > 0 && (
                    <div className="order-items">
                      <div className="items-header">
                        <span>Order Items:</span>
                        <button
                          className="view-details-btn"
                          onClick={() => setSelectedOrder(selectedOrder === order._id ? null : order._id)}
                        >
                          {selectedOrder === order._id ? 'Hide Details' : 'View Details'}
                        </button>
                      </div>

                      {selectedOrder === order._id && (
                        <div className="items-list">
                          {order.orderItems.map((item, index) => (
                            <div key={index} className="item-row">
                              <div className="item-info">
                                <span className="item-name">{item.name}</span>
                                <span className="item-quantity">Qty: {item.quantity}</span>
                              </div>
                              <span className="item-price">₹{item.price}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  <div className="order-actions">
                    {order.status === "Pending" && (
                      <button
                        className="action-btn confirm-btn"
                        onClick={() => confirmOrder(order._id)}
                      >
                        ✅ Confirm Order
                      </button>
                    )}

                    {order.status === "Confirmed" && (
                      <button
                        className="action-btn ship-btn"
                        onClick={() => shipOrder(order._id)}
                      >
                        🚚 Ship Order
                      </button>
                    )}

                    {order.status === "Shipped" && (
                      <div className="status-message">
                        Order is being delivered
                      </div>
                    )}

                    {order.status === "Delivered" && (
                      <div className="status-message delivered">
                        ✅ Order completed successfully
                      </div>
                    )}

                    {order.status === "Cancelled" && (
                      <div className="status-message cancelled">
                        ❌ Order was cancelled
                      </div>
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

export default AdminOrders;