const Navbar = ({ user, onLogout }) => {
  return (
    <nav className="navbar">
      <h2>Community Complaint System</h2>
      <div className="navbar-right">
        <span>Welcome, {user.name}</span>
        <span>({user.role})</span>
        <button className="btn-danger" onClick={onLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
