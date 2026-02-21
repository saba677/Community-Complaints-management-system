import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../services/api';

const RegisterComplaint = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    setError('');
  };

  const validateForm = () => {
    if (!formData.title.trim()) {
      setError('Please enter a complaint title');
      return false;
    }
    if (!formData.description.trim()) {
      setError('Please provide a detailed description');
      return false;
    }
    if (formData.description.trim().length < 10) {
      setError('Description must be at least 10 characters long');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const complaintData = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        category: 'other', // Default category
        priority: 'Medium', // Default priority
        location: formData.location.trim() || null
      };

      await api.post('/complaints', complaintData);
      
      setSuccess('✅ Complaint registered successfully! Redirecting to dashboard...');
      
      setTimeout(() => {
        navigate('/resident-dashboard');
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to register complaint. Please try again.');
      setIsSubmitting(false);
    }
  };

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  const handleCancel = () => {
    navigate('/resident-dashboard');
  };

  return (
    <div className="dashboard">
      <Navbar user={user} onLogout={handleLogout} />
      <div className="complaint-form-container">
        <div className="complaint-form-wrapper">
          <div className="form-header">
            <h1>📝 Register Your Complaint</h1>
            <p>Tell us about the issue you're facing in the community</p>
          </div>

          {error && <div className="error-message">❌ {error}</div>}
          {success && <div className="success-message">{success}</div>}

          <form onSubmit={handleSubmit} className="complaint-form">
            {/* Complaint Title */}
            <div className="form-section">
              <label className="form-label">
                What's the issue? <span className="required">*</span>
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g., Water leakage in Block A, Broken street light, Security concern"
                className="form-input"
                maxLength="150"
                disabled={isSubmitting}
                autoFocus
              />
              <small className="form-hint">
                Provide a brief, clear title for your complaint ({formData.title.length}/150)
              </small>
            </div>

            {/* Location */}
            <div className="form-section">
              <label className="form-label">
                Where is this happening?
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g., Block A, Apartment 205, Near Main Gate, Community Park"
                className="form-input"
                maxLength="150"
                disabled={isSubmitting}
              />
              <small className="form-hint">
                Specific location helps us resolve your complaint faster (Optional)
              </small>
            </div>

            {/* Description */}
            <div className="form-section">
              <label className="form-label">
                Describe the problem in detail <span className="required">*</span>
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Please describe your complaint in detail. Include:&#10;• What is the problem?&#10;• When did it start?&#10;• How is it affecting you?&#10;• Any other relevant information"
                className="form-textarea"
                rows="8"
                maxLength="2000"
                disabled={isSubmitting}
              />
              <small className="form-hint">
                Provide as much detail as possible ({formData.description.length}/2000 characters, minimum 10 required)
              </small>
            </div>

            {/* Information Box */}
            <div className="info-box">
              <div className="info-icon">ℹ️</div>
              <div className="info-content">
                <strong>What happens next?</strong>
                <p>Your complaint will be reviewed by our admin team and assigned to the appropriate staff member for resolution. You can track the status of your complaint from your dashboard.</p>
              </div>
            </div>

            {/* Form Actions */}
            <div className="form-actions">
              <button
                type="button"
                className="btn-secondary"
                onClick={handleCancel}
                disabled={isSubmitting}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? '⏳ Submitting...' : '✅ Submit Complaint'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RegisterComplaint;
