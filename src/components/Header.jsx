import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

const Header = () => {
  const navigate = useNavigate();
  const isAuthenticated = !!localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  if (!isAuthenticated) return null;

  const linkStyle = ({ isActive }) => ({
    margin: '0 10px',
    color: isActive ? 'blue' : 'black',
    textDecoration: 'none',
  });

  return (
    <nav style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>
      <NavLink to="/home" style={linkStyle}>
        Home
      </NavLink>
      <NavLink to="/dashboard" style={linkStyle}>
        Dashboard
      </NavLink>
      <NavLink to="/settings" style={linkStyle}>
        Settings
      </NavLink>

    <NavLink to="/products" style={linkStyle}>
        Products
      </NavLink>
      <NavLink to="/profile" style={linkStyle}>
        Profile
      </NavLink>
      <button onClick={handleLogout} style={{ marginLeft: '20px' }}>
        Logout
      </button>
    </nav>
  );
};

export default Header;