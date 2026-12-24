
import React, { useEffect, useState } from "react";
import "./AdminMessagesPage.css";

const AdminMessagesPage = () => {
  const [messages, setMessages] = useState([]);
  const [filteredMessages, setFilteredMessages] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedMessage, setSelectedMessage] = useState(null);

  useEffect(() => {
    loadMessages();
  }, []);

  useEffect(() => {
    filterMessages();
  }, [messages, searchTerm, selectedSubject]);

  const loadMessages = () => {
    const storedMessages = JSON.parse(localStorage.getItem("contactMessages")) || [];
    // Sort by date (newest first)
    const sortedMessages = storedMessages.sort((a, b) => new Date(b.date) - new Date(a.date));
    setMessages(sortedMessages);
  };

  const filterMessages = () => {
    let filtered = messages;

    if (searchTerm) {
      filtered = filtered.filter(message =>
        message.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        message.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        message.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
        message.message.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedSubject) {
      filtered = filtered.filter(message => message.subject === selectedSubject);
    }

    setFilteredMessages(filtered);
  };

  const deleteMessage = (index) => {
    if (!window.confirm("Are you sure you want to delete this message?")) return;

    const updatedMessages = messages.filter((_, i) => i !== index);
    localStorage.setItem("contactMessages", JSON.stringify(updatedMessages));
    setMessages(updatedMessages);
  };

  const markAsRead = (index) => {
    const updatedMessages = [...messages];
    updatedMessages[index].read = true;
    localStorage.setItem("contactMessages", JSON.stringify(updatedMessages));
    setMessages(updatedMessages);
  };

  const getSubjectIcon = (subject) => {
    const icons = {
      "Order Support": "🛒",
      "Product Inquiry": "📦",
      "Delivery Issue": "🚚",
      "Return/Refund": "↩️",
      "Technical Support": "🔧",
      "Feedback": "💬",
      "Other": "📝"
    };
    return icons[subject] || "📧";
  };

  const getSubjectColor = (subject) => {
    const colors = {
      "Order Support": "#3b82f6",
      "Product Inquiry": "#10b981",
      "Delivery Issue": "#f59e0b",
      "Return/Refund": "#ef4444",
      "Technical Support": "#8b5cf6",
      "Feedback": "#06b6d4",
      "Other": "#6b7280"
    };
    return colors[subject] || "#6b7280";
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) return "Today";
    if (diffDays === 2) return "Yesterday";
    if (diffDays <= 7) return `${diffDays - 1} days ago`;

    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const getMessageStats = () => {
    const stats = {
      total: messages.length,
      unread: messages.filter(m => !m.read).length,
      today: messages.filter(m => {
        const today = new Date();
        const messageDate = new Date(m.date);
        return messageDate.toDateString() === today.toDateString();
      }).length
    };
    return stats;
  };

  const stats = getMessageStats();
  const uniqueSubjects = [...new Set(messages.map(m => m.subject))].filter(Boolean);

  return (
    <div className="admin-messages-page">
      {/* Header Section */}
      <div className="admin-header">
        <div className="header-content">
          <div className="header-left">
            <h1 className="page-title">💬 Message Center</h1>
            <p className="page-subtitle">Manage customer inquiries and support requests</p>
          </div>
          <div className="header-right">
            <div className="refresh-btn" onClick={loadMessages}>
              <span className="btn-icon">🔄</span>
              Refresh
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">📧</div>
            <div className="stat-info">
              <h3>{stats.total}</h3>
              <p>Total Messages</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📬</div>
            <div className="stat-info">
              <h3>{stats.unread}</h3>
              <p>Unread Messages</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📅</div>
            <div className="stat-info">
              <h3>{stats.today}</h3>
              <p>Messages Today</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📊</div>
            <div className="stat-info">
              <h3>{uniqueSubjects.length}</h3>
              <p>Subject Types</p>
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
              placeholder="Search messages by name, email, subject, or content..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <span className="search-icon">🔍</span>
          </div>

          <div className="subject-filter">
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="subject-select"
            >
              <option value="">All Subjects</option>
              {uniqueSubjects.map(subject => (
                <option key={subject} value={subject}>
                  {getSubjectIcon(subject)} {subject}
                </option>
              ))}
            </select>
          </div>

          <div className="results-count">
            <span>{filteredMessages.length} messages found</span>
          </div>
        </div>
      </div>

      {/* Messages Section */}
      <div className="messages-section">
        {filteredMessages.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <h3>No messages found</h3>
            <p>Messages will appear here when customers contact you.</p>
          </div>
        ) : (
          <div className="messages-grid">
            {filteredMessages.map((message, index) => (
              <div
                key={index}
                className={`message-card ${!message.read ? 'unread' : ''} ${selectedMessage === index ? 'expanded' : ''}`}
                onClick={() => setSelectedMessage(selectedMessage === index ? null : index)}
              >
                <div className="message-header">
                  <div className="message-info">
                    <div className="sender-info">
                      <h3 className="sender-name">{message.name}</h3>
                      <span className="sender-email">{message.email}</span>
                    </div>
                    <div className="message-meta">
                      <span
                        className="subject-badge"
                        style={{ backgroundColor: `${getSubjectColor(message.subject)}20`, color: getSubjectColor(message.subject) }}
                      >
                        {getSubjectIcon(message.subject)} {message.subject}
                      </span>
                      <span className="message-date">{formatDate(message.date)}</span>
                    </div>
                  </div>
                  <div className="message-actions">
                    {!message.read && (
                      <button
                        className="mark-read-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          markAsRead(index);
                        }}
                        title="Mark as read"
                      >
                        ✓
                      </button>
                    )}
                    <button
                      className="delete-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteMessage(index);
                      }}
                      title="Delete message"
                    >
                      🗑️
                    </button>
                  </div>
                </div>

                {selectedMessage === index && (
                  <div className="message-content">
                    <div className="content-details">
                      <div className="detail-row">
                        <span className="detail-label">Phone:</span>
                        <span className="detail-value">{message.phone || 'Not provided'}</span>
                      </div>
                      <div className="detail-row">
                        <span className="detail-label">Subject:</span>
                        <span className="detail-value">{message.subject}</span>
                      </div>
                      <div className="detail-row">
                        <span className="detail-label">Received:</span>
                        <span className="detail-value">{new Date(message.date).toLocaleString('en-IN')}</span>
                      </div>
                    </div>

                    <div className="message-text">
                      <h4>Message:</h4>
                      <p>{message.message}</p>
                    </div>

                    <div className="message-actions-expanded">
                      <a
                        href={`mailto:${message.email}?subject=Re: ${message.subject}`}
                        className="reply-btn"
                        onClick={(e) => e.stopPropagation()}
                      >
                        📧 Reply via Email
                      </a>
                      <a
                        href={`tel:${message.phone}`}
                        className="call-btn"
                        onClick={(e) => e.stopPropagation()}
                      >
                        📞 Call Customer
                      </a>
                    </div>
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

export default AdminMessagesPage;