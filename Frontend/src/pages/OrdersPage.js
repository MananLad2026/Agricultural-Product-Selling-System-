import React, { useEffect, useState, useContext } from "react";
import api from "../api";
import { AuthContext } from "../contexts/AuthContext";
import { Link } from "react-router-dom";
import "./OrdersPage.css";   // ✅ added

const OrdersPage = () => {
  const { user, token } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrder, setExpandedOrder] = useState(null);

  const fetchOrders = async () => {
    try {
      if (user.isAdmin) {
        const res = await api.get("/orders", { headers: { Authorization: `Bearer ${token}` } });
        setOrders(res.data);
      } else {
        const res = await api.get("/orders/myorders", { headers: { Authorization: `Bearer ${token}` } });
        setOrders(res.data);
      }
    } catch (error) {
      console.error("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [user, token]);

  const act = async (id, action) => {
    try {
      await api.put(`/orders/${id}/${action}`, {}, { headers: { Authorization: `Bearer ${token}` } });
      fetchOrders(); // refetch instead of reload
    } catch (error) {
      console.error(error);
      alert(`Failed to ${action} order: ${error.response?.data?.message || error.message}`);
    }
  };

  const toggleOrderDetails = (orderId) => {
    setExpandedOrder(expandedOrder === orderId ? null : orderId);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Pending": return "#ff9800";
      case "Confirmed": return "#2196f3";
      case "Shipped": return "#9c27b0";
      case "Delivered": return "#4caf50";
      case "Cancelled": return "#f44336";
      default: return "#666";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "Pending": return "⏳";
      case "Confirmed": return "✅";
      case "Shipped": return "🚚";
      case "Delivered": return "📦";
      case "Cancelled": return "❌";
      default: return "📋";
    }
  };

  const getStatusProgress = (status) => {
    switch (status) {
      case "Pending": return 25;
      case "Confirmed": return 50;
      case "Shipped": return 75;
      case "Delivered": return 100;
      case "Cancelled": return 0;
      default: return 0;
    }
  };

  if (loading) {
    return (
      <div className="orders-page">
        <div className="orders-container">
          <div className="loading-state">
            <div className="loading-spinner"></div>
            <p>Loading your orders...</p>
          </div>
        </div>
      </div>
    );
  }

  // Admin view - professional dashboard
  if (user.isAdmin) {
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

        {/* Orders Grid */}
        <div className="orders-section">
          {orders.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📦</div>
              <h3>No orders found</h3>
              <p>Orders will appear here once customers place them.</p>
            </div>
          ) : (
            <div className="orders-grid">
              {orders.map((order) => (
                <div key={order._id} className="order-card">
                  <div className="order-header">
                    <div className="order-info">
                      <h3 className="order-id">Order #{order._id.slice(-8)}</h3>
                      <p className="customer-name">👤 {order.user?.email || 'Unknown Customer'}</p>
                      <p className="order-date">📅 {new Date(order.createdAt).toLocaleDateString('en-IN')}</p>
                    </div>
                    <div className="order-status">
                      <span
                        className="status-badge"
                        style={{
                          backgroundColor: `${getStatusColor(order.status)}20`,
                          color: getStatusColor(order.status)
                        }}
                      >
                        {getStatusIcon(order.status)} {order.status}
                      </span>
                    </div>
                  </div>

                  <div className="order-details">
                    <div className="detail-item">
                      <span className="detail-label">Total Amount:</span>
                      <span className="detail-value total-amount">₹{order.totalPrice}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Phone:</span>
                      <span className="detail-value">{order.shippingAddress?.phone || 'N/A'}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Address:</span>
                      <span className="detail-value address">{order.shippingAddress?.addressLine || 'N/A'}</span>
                    </div>
                  </div>

                  {/* Order Items Preview */}
                  {order.orderItems && order.orderItems.length > 0 && (
                    <div className="order-items">
                      <div className="items-header">
                        <span>Order Items ({order.orderItems.length})</span>
                        <button
                          className="view-details-btn"
                          onClick={() => toggleOrderDetails(order._id)}
                        >
                          {expandedOrder === order._id ? 'Hide Details' : 'View Details'}
                        </button>
                      </div>

                      {expandedOrder === order._id && (
                        <div className="items-list">
                          {order.orderItems.map((item, index) => (
                            <div key={index} className="item-row">
                              <div className="item-info">
                                <span className="item-name">{item.name}</span>
                                <span className="item-quantity">Qty: {item.qty}</span>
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
                        onClick={() => act(order._id, "confirm")}
                      >
                        ✅ Confirm Order
                      </button>
                    )}

                    {order.status === "Confirmed" && (
                      <button
                        className="action-btn ship-btn"
                        onClick={() => act(order._id, "ship")}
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
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // User view - cards
  return (
    <div className="orders-page">
      <div className="orders-container">
        <div className="orders-header">
          <h2>My Orders</h2>
          <p>Track and manage your recent purchases</p>
        </div>

        {orders.length === 0 ? (
          <div className="empty-orders">
            <div className="empty-icon">📦</div>
            <h3>No orders yet</h3>
            <p>You haven't placed any orders. Start shopping to see your orders here!</p>
            <Link to="/home" className="shop-now-btn">Browse Products</Link>
          </div>
        ) : (
          <div className="orders-grid">
            {orders.map((order) => (
              <div key={order._id} className="order-card">
                <div className="order-header">
                  <div className="order-info">
                    <div className="order-id">Order #{order._id.slice(-8)}</div>
                    <div className="order-date">
                      {new Date(order.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </div>
                  </div>
                  <button
                    className="expand-btn"
                    onClick={() => toggleOrderDetails(order._id)}
                  >
                    {expandedOrder === order._id ? '−' : '+'}
                  </button>
                </div>

                <div className="order-status-section">
                  <div className="order-status">
                    <span className="status-icon">{getStatusIcon(order.status)}</span>
                    <span
                      className="status-text"
                      style={{ color: getStatusColor(order.status) }}
                    >
                      {order.status}
                    </span>
                  </div>
                  <div className="status-progress">
                    <div
                      className="progress-bar"
                      style={{
                        width: `${getStatusProgress(order.status)}%`,
                        backgroundColor: getStatusColor(order.status)
                      }}
                    ></div>
                  </div>
                </div>

                <div className="order-summary">
                  <div className="order-total">
                    <span className="label">Total Amount:</span>
                    <span className="value">₹{order.totalPrice}</span>
                  </div>

                  {order.items && (
                    <div className="order-items-count">
                      <span className="label">Items:</span>
                      <span className="value">{order.items.length} product(s)</span>
                    </div>
                  )}
                </div>

                {order.status === "Shipped" && (
                  <button
                    className="receive-btn"
                    onClick={() => act(order._id, "receive")}
                  >
                    Mark as Received
                  </button>
                )}

                {expandedOrder === order._id && (
                  <div className="order-details-expanded">
                    <div className="order-timeline">
                      <h4>Order Timeline</h4>
                      <div className="timeline">
                        <div className={`timeline-item ${order.status === 'Pending' || order.status === 'Confirmed' || order.status === 'Shipped' || order.status === 'Delivered' ? 'completed' : ''}`}>
                          <div className="timeline-dot"></div>
                          <div className="timeline-content">
                            <div className="timeline-title">Order Placed</div>
                            <div className="timeline-date">{new Date(order.createdAt).toLocaleDateString()}</div>
                          </div>
                        </div>
                        <div className={`timeline-item ${order.status === 'Confirmed' || order.status === 'Shipped' || order.status === 'Delivered' ? 'completed' : ''}`}>
                          <div className="timeline-dot"></div>
                          <div className="timeline-content">
                            <div className="timeline-title">Order Confirmed</div>
                            <div className="timeline-date">Processing your order</div>
                          </div>
                        </div>
                        <div className={`timeline-item ${order.status === 'Shipped' || order.status === 'Delivered' ? 'completed' : ''}`}>
                          <div className="timeline-dot"></div>
                          <div className="timeline-content">
                            <div className="timeline-title">Order Shipped</div>
                            <div className="timeline-date">Out for delivery</div>
                          </div>
                        </div>
                        <div className={`timeline-item ${order.status === 'Delivered' ? 'completed' : ''}`}>
                          <div className="timeline-dot"></div>
                          <div className="timeline-content">
                            <div className="timeline-title">Order Delivered</div>
                            <div className="timeline-date">Successfully delivered</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {order.items && (
                      <div className="order-items-list">
                        <h4>Order Items</h4>
                        <div className="items-grid">
                          {order.items.map((item, index) => (
                            <div key={index} className="order-item">
                              <div className="item-image">
                                {item.image ? (
                                  <img src={`http://localhost:5000${item.image}`} alt={item.name} />
                                ) : (
                                  <div className="placeholder-image">📦</div>
                                )}
                              </div>
                              <div className="item-details">
                                <div className="item-name">{item.name}</div>
                                <div className="item-quantity">Qty: {item.qty}</div>
                                <div className="item-price">₹{item.price} each</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {order.shippingAddress && (
                      <div className="shipping-info">
                        <h4>Shipping Address</h4>
                        <div className="address-details">
                          <p>{order.shippingAddress.street}</p>
                          <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}</p>
                          <p>{order.shippingAddress.country}</p>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrdersPage;
