import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../services/api';

const StaffDashboard = ({ user, onLogout }) => {
  const [complaints, setComplaints] = useState([]);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [newStatus, setNewStatus] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchAssignedComplaints();
  }, []);

  const fetchAssignedComplaints = async () => {
    try {
      const response = await api.get('/staff/assigned-complaints');
      setComplaints(response.data);
    } catch (err) {
      console.error('Error fetching complaints:', err);
    }
  };

  const handleUpdateStatus = async (complaintId, status) => {
    try {
      await api.put(`/complaints/${complaintId}/status`, { status });
      setSuccess('Status updated successfully!');
      fetchAssignedComplaints();
      setSelectedComplaint(null);
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error('Error updating status:', err);
    }
  };

  const handleLogout = () => {
    onLogout();
    navigate('/login');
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

  const stats = {
    total: complaints.length,
    pending: complaints.filter(c => c.status === 'Pending').length,
    inProgress: complaints.filter(c => c.status === 'In Progress').length,
    resolved: complaints.filter(c => c.status === 'Resolved').length
  };

  return (
    <div className="dashboard">
      <Navbar user={user} onLogout={handleLogout} />
      <div className="dashboard-content">
        <div className="dashboard-header">
          <h1>Staff Dashboard</h1>
        </div>

        {success && <div className="success-message">{success}</div>}

        <div className="stats-grid">
          <div className="stat-card total">
            <h3>Total Assigned</h3>
            <p>{stats.total}</p>
          </div>
          <div className="stat-card pending">
            <h3>Pending</h3>
            <p>{stats.pending}</p>
          </div>
          <div className="stat-card progress">
            <h3>In Progress</h3>
            <p>{stats.inProgress}</p>
          </div>
          <div className="stat-card resolved">
            <h3>Resolved</h3>
            <p>{stats.resolved}</p>
          </div>
        </div>

        <div className="card">
          <h2>Assigned Complaints</h2>
          {complaints.length === 0 ? (
            <div className="empty-state">
              <h3>No complaints assigned yet</h3>
              <p>Wait for admin to assign complaints to you</p>
            </div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Priority</th>
                  <th>Resident</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {complaints.map((complaint) => (
                  <tr key={complaint._id}>
                    <td>{complaint.title}</td>
                    <td>{formatCategory(complaint.category, complaint.customCategory)}</td>
                    <td>
                      {complaint.priority && (
                        <span className={`priority-badge ${getPriorityClass(complaint.priority)}`}>
                          {complaint.priority}
                        </span>
                      )}
                    </td>
                    <td>{complaint.user.name}</td>
                    <td>
                      <span className={`status-badge ${getStatusClass(complaint.status)}`}>
                        {complaint.status}
                      </span>
                    </td>
                    <td>{new Date(complaint.createdAt).toLocaleDateString()}</td>
                    <td>
                      <button
                        className="btn-primary"
                        onClick={() => {
                          setSelectedComplaint(complaint);
                          setNewStatus(complaint.status);
                        }}
                      >
                        Update
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {selectedComplaint && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Update Complaint Status</h2>
            <div className="form-group">
              <label><strong>Title:</strong> {selectedComplaint.title}</label>
            </div>
            <div className="form-group">
              <label><strong>Category:</strong> {formatCategory(selectedComplaint.category, selectedComplaint.customCategory)}</label>
            </div>
            {selectedComplaint.priority && (
              <div className="form-group">
                <label><strong>Priority:</strong> <span className={`priority-badge ${getPriorityClass(selectedComplaint.priority)}`}>{selectedComplaint.priority}</span></label>
              </div>
            )}
            {selectedComplaint.location && (
              <div className="form-group">
                <label><strong>Location:</strong> {selectedComplaint.location}</label>
              </div>
            )}
            <div className="form-group">
              <label><strong>Description:</strong> {selectedComplaint.description}</label>
            </div>
            <div className="form-group">
              <label><strong>Resident:</strong> {selectedComplaint.user.name} ({selectedComplaint.user.email})</label>
            </div>
            <div className="form-group">
              <label>Status</label>
              <select
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value)}
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>
            <div className="modal-actions">
              <button
                className="btn-secondary"
                onClick={() => setSelectedComplaint(null)}
              >
                Cancel
              </button>
              <button
                className="btn-success"
                onClick={() => handleUpdateStatus(selectedComplaint._id, newStatus)}
              >
                Update Status
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StaffDashboard;
