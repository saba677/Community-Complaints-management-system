import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../services/api';

const AdminDashboard = ({ user, onLogout }) => {
  const [complaints, setComplaints] = useState([]);
  const [staff, setStaff] = useState([]);
  const [stats, setStats] = useState({
    totalComplaints: 0,
    pendingComplaints: 0,
    inProgressComplaints: 0,
    resolvedComplaints: 0
  });
  const [showStaffModal, setShowStaffModal] = useState(false);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [staffFormData, setStaffFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [selectedStaffId, setSelectedStaffId] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [complaintsRes, staffRes, statsRes] = await Promise.all([
        api.get('/admin/complaints'),
        api.get('/admin/staff'),
        api.get('/admin/dashboard-stats')
      ]);
      setComplaints(complaintsRes.data);
      setStaff(staffRes.data);
      setStats(statsRes.data);
    } catch (err) {
      console.error('Error fetching data:', err);
    }
  };

  const handleStaffChange = (e) => {
    setStaffFormData({
      ...staffFormData,
      [e.target.name]: e.target.value
    });
  };

  const handleCreateStaff = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      await api.post('/admin/staff', staffFormData);
      setSuccess('Staff created successfully!');
      setStaffFormData({ name: '', email: '', password: '' });
      setShowStaffModal(false);
      fetchDashboardData();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create staff');
    }
  };

  const handleAssignComplaint = async () => {
    if (!selectedStaffId) {
      setError('Please select a staff member');
      return;
    }

    try {
      await api.put(`/admin/complaints/${selectedComplaint._id}/assign`, {
        staffId: selectedStaffId
      });
      setSuccess('Complaint assigned successfully!');
      setShowAssignModal(false);
      setSelectedComplaint(null);
      setSelectedStaffId('');
      fetchDashboardData();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to assign complaint');
    }
  };

  const handleDeleteStaff = async (staffId) => {
    if (window.confirm('Are you sure you want to delete this staff member?')) {
      try {
        await api.delete(`/admin/staff/${staffId}`);
        setSuccess('Staff deleted successfully!');
        fetchDashboardData();
        setTimeout(() => setSuccess(''), 3000);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to delete staff');
      }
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

  return (
    <div className="dashboard">
      <Navbar user={user} onLogout={handleLogout} />
      <div className="dashboard-content">
        <div className="dashboard-header">
          <h1>Admin Dashboard</h1>
        </div>

        {success && <div className="success-message">{success}</div>}
        {error && <div className="error-message">{error}</div>}

        <div className="stats-grid">
          <div className="stat-card total">
            <h3>Total Complaints</h3>
            <p>{stats.totalComplaints}</p>
          </div>
          <div className="stat-card pending">
            <h3>Pending</h3>
            <p>{stats.pendingComplaints}</p>
          </div>
          <div className="stat-card progress">
            <h3>In Progress</h3>
            <p>{stats.inProgressComplaints}</p>
          </div>
          <div className="stat-card resolved">
            <h3>Resolved</h3>
            <p>{stats.resolvedComplaints}</p>
          </div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h2>Staff Management</h2>
            <button className="btn-success" onClick={() => setShowStaffModal(true)}>
              Add New Staff
            </button>
          </div>
          {staff.length === 0 ? (
            <div className="empty-state">
              <h3>No staff members yet</h3>
              <p>Click "Add New Staff" to create staff accounts</p>
            </div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {staff.map((member) => (
                  <tr key={member._id}>
                    <td>{member.name}</td>
                    <td>{member.email}</td>
                    <td>{member.role}</td>
                    <td>
                      <button
                        className="btn-danger"
                        onClick={() => handleDeleteStaff(member._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div className="card">
          <h2>All Complaints</h2>
          {complaints.length === 0 ? (
            <div className="empty-state">
              <h3>No complaints yet</h3>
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
                  <th>Assigned To</th>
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
                    <td>{complaint.staff ? complaint.staff.name : 'Unassigned'}</td>
                    <td>{new Date(complaint.createdAt).toLocaleDateString()}</td>
                    <td>
                      <button
                        className="btn-primary"
                        onClick={() => {
                          setSelectedComplaint(complaint);
                          setShowAssignModal(true);
                          setSelectedStaffId(complaint.staff?._id || '');
                        }}
                      >
                        Assign
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {showStaffModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Add New Staff</h2>
            {error && <div className="error-message">{error}</div>}
            <form onSubmit={handleCreateStaff}>
              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  name="name"
                  value={staffFormData.name}
                  onChange={handleStaffChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={staffFormData.email}
                  onChange={handleStaffChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  name="password"
                  value={staffFormData.password}
                  onChange={handleStaffChange}
                  required
                />
              </div>
              <div className="modal-actions">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => {
                    setShowStaffModal(false);
                    setError('');
                  }}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-success">
                  Create Staff
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showAssignModal && selectedComplaint && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Assign Complaint</h2>
            {error && <div className="error-message">{error}</div>}
            <div className="form-group">
              <label><strong>Complaint:</strong> {selectedComplaint.title}</label>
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
              <label>Assign to Staff</label>
              <select
                value={selectedStaffId}
                onChange={(e) => setSelectedStaffId(e.target.value)}
              >
                <option value="">Select Staff</option>
                {staff.map((member) => (
                  <option key={member._id} value={member._id}>
                    {member.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="modal-actions">
              <button
                className="btn-secondary"
                onClick={() => {
                  setShowAssignModal(false);
                  setSelectedComplaint(null);
                  setError('');
                }}
              >
                Cancel
              </button>
              <button className="btn-success" onClick={handleAssignComplaint}>
                Assign
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
