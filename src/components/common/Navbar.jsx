import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Scissors, User, LogOut, Home } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <Scissors size={24} />
          <span>TailorPro</span>
        </Link>
        
        <div className="nav-links">
          <Link to="/" className="nav-link">
            <Home size={18} />
            Home
          </Link>
          {user ? (
            <>
              <Link to="/dashboard" className="nav-link">
                <User size={18} />
                Dashboard
              </Link>
              <Link to="/search" className="nav-link">Find Tailors</Link>
              <Link to="/measurement" className="nav-link">Body Measurement</Link>
              <button onClick={handleLogout} className="nav-link logout-btn">
                <LogOut size={18} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/signup" className="nav-link signup-btn">Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;