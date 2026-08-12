import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Briefcase, LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getNavLinks = () => {
    if (!user) {
      return [
        { to: '/jobs', label: 'Browse Jobs' },
        { to: '/login', label: 'Login' },
        { to: '/register', label: 'Register' },
      ];
    }

    switch (user.role) {
      case 'CANDIDATE':
        return [
          { to: '/jobs', label: 'Browse Jobs' },
          { to: '/candidate/dashboard', label: 'Dashboard' },
          { to: '/candidate/profile', label: 'My Profile' },
          { to: '/candidate/applications', label: 'Applied Jobs' },
        ];
      case 'RECRUITER':
        return [
          { to: '/recruiter/dashboard', label: 'Dashboard' },
          { to: '/recruiter/jobs', label: 'My Jobs' },
          { to: '/recruiter/jobs/create', label: 'Post Job' },
        ];
      case 'ADMIN':
        return [
          { to: '/admin/dashboard', label: 'Dashboard' },
          { to: '/admin/users', label: 'Users' },
          { to: '/admin/jobs', label: 'Jobs' },
        ];
      default:
        return [];
    }
  };

  const links = getNavLinks();

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center gap-2 text-blue-600 font-bold text-xl">
            <Briefcase size={24} />
            RecruitR
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-gray-600 hover:text-blue-600 text-sm font-medium transition-colors"
              >
                {link.label}
              </Link>
            ))}
            {user && (
              <div className="flex items-center gap-4 ml-4 pl-4 border-l border-gray-200">
                <span className="text-sm text-gray-500">
                  {user.fullName}
                </span>
                <button
                  onClick={handleLogout}
                  className="text-gray-500 hover:text-red-500 transition-colors"
                  title="Logout"
                >
                  <LogOut size={18} />
                </button>
              </div>
            )}
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-gray-600"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {menuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="block px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-md text-sm"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            {user && (
              <button
                onClick={() => { handleLogout(); setMenuOpen(false); }}
                className="block w-full text-left px-3 py-2 text-red-500 hover:bg-gray-50 rounded-md text-sm"
              >
                Logout
              </button>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
