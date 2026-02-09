import { getUserSession } from '../../utils/auth';

export default function WelcomePage() {
  const user = getUserSession();

  return (
    <div className="min-h-screen bg-black p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white/5 rounded-2xl p-12 border border-white/10 text-center">
          <h1 className="text-5xl font-bold text-white mb-4">
            Welcome, {user?.name || 'Admin'}!
          </h1>
          <p className="text-xl text-white/70 mb-8">
            Smart Institutional Decision Support System
          </p>
          <p className="text-white/60 mb-8">
            Manage students, staff, departments, and institutional communications from one place.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="bg-white/5 rounded-xl p-6 border border-white/10">
              <div className="text-3xl font-bold text-white mb-2">Quick Access</div>
              <p className="text-white/60 text-sm">Use the sidebar to navigate</p>
            </div>
            <div className="bg-white/5 rounded-xl p-6 border border-white/10">
              <div className="text-3xl font-bold text-white mb-2">Manage</div>
              <p className="text-white/60 text-sm">Students, Staff & Departments</p>
            </div>
            <div className="bg-white/5 rounded-xl p-6 border border-white/10">
              <div className="text-3xl font-bold text-white mb-2">Communicate</div>
              <p className="text-white/60 text-sm">Broadcast messages to teams</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
