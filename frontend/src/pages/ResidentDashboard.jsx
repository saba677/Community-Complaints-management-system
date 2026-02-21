import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../services/api';

const ResidentDashboard = ({ user, onLogout }) => {
  const [complaints, setComplaints] = useState([]);
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchComplaints();
    
    // Check if redirected from complaint registration
    const complaintSuccess = localStorage.getItem('complaintSuccess');
    if (complaintSuccess) {
      setSuccess(complaintSuccess);
      localStorage.removeItem('complaintSuccess');
      setTimeout(() => setSuccess(''), 5000);
    }
  }, []);

  const fetchComplaints = async () => {
    try {
      const response = await api.get('/complaints/my-complaints');
      setComplaints(response.data);
    } catch (err) {
      console.error('Error fetching complaints:', err);
    }
  };

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  const handleRegisterComplaint = () => {
    navigate('/register-complaint');
  };

  const getStatusClass = (status) => {
    if (status === 'Pending') return 'status-pending';
    if (status === 'In Progress') return 'status-progress';
    if (status === 'Resolved') return 'status-resolved';
    return '';
  };

  const getPriorityClass = (priority) => {
    if (priority === 'Low') return 'priority-low';
    if (priority === 'Medium') return 'priority-medium';
    if (priority === 'High') return 'priority-high';
    if (priority === 'Critical') return 'priority-critical';
    return '';
  };

  const formatCategory = (category, customCategory) => {
    if (category === 'other' && customCategory) {
      return customCategory;
    }
    return category.charAt(0).toUpperCase() + category.slice(1).replace('-', ' ');
  };

  return (
    <div className="dashboard">
      <Navbar user={user} onLogout={handleLogout} />
      <div className="dashboard-content">
        <div className="dashboard-header">
          <div>
            <h1>Resident Dashboard</h1>
            <p className="dashboard-subtitle">Welcome back, {user?.name}!</p>
          </div>
          <button className="btn-primary btn-large" onClick={handleRegisterComplaint}>
            📝 Register New Complaint
          </button>
        </div>

        {success && <div className="success-message">{success}</div>}

        <div className="card">
          <h2>My Complaints</h2>
          {complaints.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📋</div>
              <h3>No complaints yet</h3>
              <p>Click "Register New Complaint" to submit your first complaint</p>
              <button className="btn-primary" onClick={handleRegisterComplaint}>
                Get Started
              </button>
            </div>
          ) : (
            <div className="complaints-list">
              {complaints.map((complaint) => (
                <div key={complaint._id} className="complaint-item">
                  <div className="complaint-header">
                    <h3>{complaint.title}</h3>
                    <div className="complaint-badges">
                      {complaint.priority && (
                        <span className={`priority-badge ${getPriorityClass(complaint.priority)}`}>
                          {complaint.priority}
                        </span>
                      )}
                      <span className={`status-badge ${getStatusClass(complaint.status)}`}>
                        {complaint.status}
                      </span>
                    </div>
                  </div>
                  
                  <div className="complaint-details">
                    <p className="complaint-info">
                      <strong>Category:</strong> {formatCategory(complaint.category, complaint.customCategory)}
                    </p>
                    {complaint.location && (
                      <p className="complaint-info">
                        <strong>Location:</strong> {complaint.location}
                      </p>
                    )}
                    <p className="complaint-description">
                      <strong>Description:</strong> {complaint.description}
                    </p>
                    <p className="complaint-info">
                      <strong>Submitted:</strong> {new Date(complaint.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                    {complaint.staff && (
                      <p className="complaint-info">
                        <strong>Assigned to:</strong> {complaint.staff.name}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResidentDashboard;
