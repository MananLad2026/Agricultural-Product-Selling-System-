import React, { useEffect, useState, useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { Link } from "react-router-dom";
import api from "../api";
import "./OrdersPage.css";

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrder, setExpandedOrder] = useState(null);
  const { token } = useContext(AuthContext);

  const fetchOrders = async () => {
    try {
      const { data } = await api.get("/orders/myorders", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrders(data);
    } catch (error) {
      console.error("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [token]);

  const receiveOrder = async (id) => {
    try {
      await api.put(`/orders/${id}/receive`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchOrders(); // Refresh orders after update
    } catch (error) {
      console.error("Error receiving order:", error);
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
                    onClick={() => receiveOrder(order._id)}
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

export default MyOrders;