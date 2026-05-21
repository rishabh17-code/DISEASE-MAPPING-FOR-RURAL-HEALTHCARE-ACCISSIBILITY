import { Link, useNavigate } from "react-router-dom";
import { Activity, LayoutDashboard, LogOut, Menu, User } from "lucide-react";
import useAuth from "../hooks/useAuth.js"; // Aapka auth hook

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Logo & Brand */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="bg-blue-600 p-1.5 rounded-lg">
              <Activity className="text-white" size={20} />
            </div>
            <span className="text-xl font-bold text-gray-900 tracking-tight">
              Rural<span className="text-blue-600">Health</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">
              Home
            </Link>
            
            {/* Conditional Links based on User Role */}
            {user?.role === "admin" && (
              <Link to="/admin/dashboard" className="flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-blue-600">
                <LayoutDashboard size={16} /> Admin Panel
              </Link>
            )}

            {user?.role === "healthworker" && (
              <Link to="/worker/dashboard" className="text-sm font-medium text-gray-600 hover:text-blue-600">
                Worker Portal
              </Link>
            )}

            {/* Auth Buttons */}
            {user ? (
              <div className="flex items-center space-x-4 border-l pl-8 ml-4">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                    <User size={16} />
                  </div>
                  <span className="text-sm font-semibold text-gray-700">{user.name}</span>
                </div>
                <button 
                  onClick={handleLogout}
                  className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                  title="Logout"
                >
                  <LogOut size={18} />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Link to="/login" className="text-sm font-medium text-gray-600 hover:text-blue-600 px-3 py-2">
                  Sign In
                </Link>
                <Link to="/register" className="bg-blue-600 text-white text-sm font-bold px-5 py-2.5 rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all">
                  Join Us
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Icon */}
          <div className="md:hidden">
            <Menu className="text-gray-600" />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;