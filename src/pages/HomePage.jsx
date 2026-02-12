import { useNavigate } from 'react-router-dom';
import { LogIn, UserPlus } from 'lucide-react';

export default function HomePage() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gray-950">
            {/* Subtle dark gradient background */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-950 to-black"></div>

            {/* Abstract dark shapes (subtle) */}
            <div className="absolute inset-0 overflow-hidden opacity-30">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-gray-800 rounded-full mix-blend-overlay filter blur-3xl animate-blob"></div>
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gray-800 rounded-full mix-blend-overlay filter blur-3xl animate-blob animation-delay-2000"></div>
            </div>

            {/* Main Content */}
            <div className="relative z-10 w-full max-w-2xl mx-4">
                <div className="bg-gray-900/50 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-800 p-12 animate-fade-in text-center">
                    <h1 className="text-5xl font-bold text-white mb-4 tracking-tight">SIDSS</h1>
                    <p className="text-xl text-gray-400 mb-12 font-light">Smart Institutional Decision Support System</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Login Button */}
                        <button
                            onClick={() => navigate('/login')}
                            className="group bg-gray-800 hover:bg-gray-700 text-white border border-gray-700 hover:border-gray-600 py-6 px-8 rounded-xl font-medium transition-all duration-300 shadow-lg hover:shadow-gray-900/20 flex flex-col items-center space-y-3"
                        >
                            <LogIn className="w-8 h-8 text-blue-400 group-hover:scale-110 transition-transform duration-300" />
                            <span className="text-lg">Login</span>
                        </button>

                        {/* Register Button */}
                        <button
                            onClick={() => navigate('/register')}
                            className="group bg-gray-800 hover:bg-gray-700 text-white border border-gray-700 hover:border-gray-600 py-6 px-8 rounded-xl font-medium transition-all duration-300 shadow-lg hover:shadow-gray-900/20 flex flex-col items-center space-y-3"
                        >
                            <UserPlus className="w-8 h-8 text-emerald-400 group-hover:scale-110 transition-transform duration-300" />
                            <span className="text-lg">Register</span>
                        </button>
                    </div>
                </div>
            </div>

            <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        .animate-blob {
          animation: blob 10s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
        </div>
    );
}
