import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaGraduationCap, FaBars, FaTimes, FaUser } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
    setMenuOpen(false);
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 text-2xl font-bold gradient-text">
            <FaGraduationCap className="text-purple-600" />
            <span>Scholars</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-gray-700 hover:text-purple-600 transition">
              Home
            </Link>
            <Link to="/scholarships" className="text-gray-700 hover:text-purple-600 transition">
              Browse
            </Link>
            {user && user.role === 'student' && (
              <Link to="/dashboard" className="text-gray-700 hover:text-purple-600 transition">
                Dashboard
              </Link>
            )}
            {user && user.role === 'admin' && (
              <Link to="/admin/dashboard" className="text-gray-700 hover:text-purple-600 transition">
                Admin Panel
              </Link>
            )}
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <FaUser className="text-purple-600" />
                  <span className="text-gray-700">{user.fullName}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                >
                  Logout
                </button>
              </div>
            ) : (
              <>
                <Link to="/login" className="px-4 py-2 text-purple-600 border border-purple-600 rounded-lg hover:bg-purple-50 transition">
                  Login
                </Link>
                <Link to="/register" className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition">
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-gray-700 text-2xl"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden pb-4 space-y-4">
            <Link to="/" className="block text-gray-700 hover:text-purple-600 py-2">
              Home
            </Link>
            <Link to="/scholarships" className="block text-gray-700 hover:text-purple-600 py-2">
              Browse Scholarships
            </Link>
            {user && user.role === 'student' && (
              <Link to="/dashboard" className="block text-gray-700 hover:text-purple-600 py-2">
                Dashboard
              </Link>
            )}
            {user && user.role === 'admin' && (
              <Link to="/admin/dashboard" className="block text-gray-700 hover:text-purple-600 py-2">
                Admin Panel
              </Link>
            )}
            <div className="pt-4 border-t">
              {user ? (
                <>
                  <p className="text-gray-700 mb-2">{user.fullName}</p>
                  <p className="text-xs text-gray-500 mb-2">({user.role === 'admin' ? 'Administrator' : 'Student'})</p>
                  <button
                    onClick={handleLogout}
                    className="w-full px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <div className="space-y-2">
                  <Link to="/login" className="block text-center px-4 py-2 text-purple-600 border border-purple-600 rounded-lg hover:bg-purple-50 transition">
                    Student Login
                  </Link>
                  <Link to="/admin/login" className="block text-center px-4 py-2 text-indigo-600 border border-indigo-600 rounded-lg hover:bg-indigo-50 transition">
                    Admin Login
                  </Link>
                  <Link to="/register" className="block text-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition">
                    Register
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
