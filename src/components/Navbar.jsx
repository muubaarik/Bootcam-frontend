import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold tracking-tight">
          🎓 Bootcam
        </Link>

        {/* Nav Links */}
        <div className="flex items-center gap-6">
          <Link to="/bootcamps" className="hover:text-blue-200 transition">
            Bootcamps
          </Link>

          {user ? (
            <>
              <span className="text-blue-200 text-sm">
                Hi, {user.name} ({user.role})
              </span>
              {(user.role === 'publisher' || user.role === 'admin') && (
                <Link
                  to="/add-bootcamp"
                  className="bg-white text-blue-600 px-4 py-1.5 rounded-lg font-semibold hover:bg-blue-50 transition text-sm"
                >
                  + Add Bootcamp
                </Link>
              )}
              <button
                onClick={handleLogout}
                className="bg-blue-700 hover:bg-blue-800 px-4 py-1.5 rounded-lg text-sm transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-blue-200 transition">
                Login
              </Link>
              <Link
                to="/register"
                className="bg-white text-blue-600 px-4 py-1.5 rounded-lg font-semibold hover:bg-blue-50 transition text-sm"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
