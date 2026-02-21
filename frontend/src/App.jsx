import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Login from './pages/Login';
import Register from './pages/Register';
import ResidentDashboard from './pages/ResidentDashboard';
import StaffDashboard from './pages/StaffDashboard';
import AdminDashboard from './pages/AdminDashboard';
import RegisterComplaint from './pages/RegisterComplaint';
import PrivateRoute from './components/PrivateRoute';

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/register" element={<Register />} />
        
        <Route
          path="/resident-dashboard"
          element={
            <PrivateRoute user={user} role="resident">
              <ResidentDashboard user={user} onLogout={handleLogout} />
            </PrivateRoute>
          }
        />
        
        <Route
          path="/register-complaint"
          element={
            <PrivateRoute user={user} role="resident">
              <RegisterComplaint user={user} onLogout={handleLogout} />
            </PrivateRoute>
          }
        />
        
        <Route
          path="/staff-dashboard"
          element={
            <PrivateRoute user={user} role="staff">
              <StaffDashboard user={user} onLogout={handleLogout} />
            </PrivateRoute>
          }
        />
        
        <Route
          path="/admin-dashboard"
          element={
            <PrivateRoute user={user} role="admin">
              <AdminDashboard user={user} onLogout={handleLogout} />
            </PrivateRoute>
          }
        />
        
        <Route path="/" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;
