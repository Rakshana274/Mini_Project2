import { LayoutDashboard, Users, Building2, UserPlus, Megaphone, ArrowLeft } from 'lucide-react';

export default function AdminSidebar({ activeView, setActiveView }) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'students', label: 'Students', icon: Users },
    { id: 'departments', label: 'Departments', icon: Building2 },
    { id: 'add-member', label: 'Add Member', icon: UserPlus },
    { id: 'assign-mentors', label: 'Assign Mentors', icon: Users },
    { id: 'broadcast', label: 'Broadcast Channel', icon: Megaphone },
  ];

  return (
    <div className="w-64 bg-black border-r border-white/10 h-screen fixed left-0 top-16 overflow-y-auto">
      <nav className="p-4 space-y-2">
        {activeView !== 'welcome' && (
          <button
            onClick={() => setActiveView('welcome')}
            className="w-full flex items-center space-x-3 px-4 py-3 mb-4 rounded-lg text-white/60 hover:text-white hover:bg-white/5 transition-all duration-200 border border-transparent hover:border-white/10"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back to Home</span>
          </button>
        )}
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${isActive
                ? 'bg-white/10 text-white border border-white/20'
                : 'text-white/60 hover:bg-white/5 hover:text-white'
                }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
