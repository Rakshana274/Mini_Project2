import { useNavigate } from 'react-router-dom';
import { User, LogOut } from 'lucide-react';
import { getUserSession, clearUserSession } from '../utils/auth';

export default function Navbar() {
  const navigate = useNavigate();
  const user = getUserSession();

  const handleLogout = () => {
    clearUserSession();
    navigate('/login');
  };

  return (
    <nav className="bg-black border-b border-white/10 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-white">SIDSS</h1>
            <span className="ml-2 text-sm text-white/80">Smart Institutional Decision Support System</span>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 bg-white/5 px-4 py-2 rounded-lg border border-white/10">
              <User className="w-5 h-5 text-white" />
              <div className="text-right">
                <p className="text-sm font-semibold text-white">{user?.name}</p>
                <p className="text-xs text-white/80">{user?.role}</p>
              </div>
            </div>
            
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 bg-white/5 hover:bg-white/10 text-white px-4 py-2 rounded-lg border border-white/10 transition-all duration-300"
            >
              <LogOut className="w-4 h-4 text-white" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
