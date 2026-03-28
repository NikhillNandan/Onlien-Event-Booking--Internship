import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Calendar, User, LogOut, LayoutDashboard, CalendarDays } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="fixed top-0 w-full z-50 glass border-b border-white/5 bg-slate-900/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <CalendarDays className="w-8 h-8 text-blue-500" />
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-500">
              EventFlow
            </span>
          </Link>

          <div className="flex items-center gap-4">
            {user ? (
              <>
                {user.role === 'admin' && (
                  <Link to="/admin" className="text-slate-300 hover:text-white flex items-center gap-1.5 transition-colors">
                    <LayoutDashboard size={18} />
                    <span className="hidden sm:inline">Admin Panel</span>
                  </Link>
                )}
                <Link to="/my-bookings" className="text-slate-300 hover:text-white flex items-center gap-1.5 transition-colors">
                  <Calendar size={18} />
                  <span className="hidden sm:inline">My Bookings</span>
                </Link>
                <div className="h-4 w-px bg-white/10" />
                <span className="text-slate-200 font-medium hidden sm:inline">{user.name}</span>
                <button
                  onClick={handleLogout}
                  className="p-2 text-slate-400 hover:text-red-400 transition-colors"
                  aria-label="Logout"
                >
                  <LogOut size={20} />
                </button>
              </>
            ) : (
              <div className="flex items-center gap-4">
                <Link to="/login" className="text-slate-300 hover:text-white transition-colors">Login</Link>
                <Link to="/register" className="btn-primary">Register</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
