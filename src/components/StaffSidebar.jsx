import {
    LayoutDashboard,
    BookOpen,
    Users,
    GraduationCap,
    Briefcase,
    AlertTriangle,
    Bell,
    Lightbulb,
    TrendingUp,
    BarChart2,
    PieChart,
    Activity,
    Calendar,
    ClipboardList,
    Target,
    Building,
    FileText,
    Settings,
    HelpCircle,
    LogOut,
    ArrowLeft
} from 'lucide-react';

export default function StaffSidebar({ activeView, setActiveView }) {
    const menuGroups = [
        {
            title: 'Dashboard',
            items: [
                { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
                { id: 'classes', label: 'Assigned Classes', icon: BookOpen },
                { id: 'mentees', label: 'Mentees', icon: Users },
                { id: 'performance', label: 'Student Performance', icon: GraduationCap },
                { id: 'placement-status', label: 'Placement Status', icon: Briefcase },
            ]
        },
        {
            title: 'Decision Support',
            items: [
                { id: 'at-risk', label: 'At-Risk Students', icon: AlertTriangle },
                { id: 'smart-alerts', label: 'Smart Alerts', icon: Bell },
                { id: 'recommendations', label: 'Recommendations', icon: Lightbulb },
                { id: 'predictions', label: 'Predictions & Insights', icon: TrendingUp },
            ]
        },
        {
            title: 'Analytics',
            items: [
                { id: 'performance-analytics', label: 'Performance Analytics', icon: BarChart2 },
                { id: 'class-analytics', label: 'Class Analytics', icon: PieChart },
                { id: 'dept-analytics', label: 'Department Analytics', icon: Activity },
            ]
        },
        {
            title: 'Mentoring',
            items: [
                { id: 'mentoring-planner', label: 'Mentoring Planner', icon: Calendar },
                { id: 'decision-log', label: 'Decision Log', icon: ClipboardList },
            ]
        },
        {
            title: 'Placement Intelligence',
            items: [
                { id: 'placement-readiness', label: 'Placement Readiness', icon: Target },
                { id: 'company-insights', label: 'Company Insights', icon: Building },
            ]
        },
        {
            title: 'System',
            items: [
                { id: 'reports', label: 'Reports', icon: FileText },
                { id: 'notifications', label: 'Notifications', icon: Bell },
                { id: 'settings', label: 'Settings', icon: Settings },
            ]
        },
    ];

    return (
        <div className="w-64 bg-black border-r border-white/10 h-screen fixed left-0 top-16 overflow-y-auto pb-20 custom-scrollbar">
            <nav className="p-4 space-y-6">
                {activeView !== 'overview' && (
                    <button
                        onClick={() => setActiveView('overview')}
                        className="w-full flex items-center space-x-3 px-4 py-3 mb-2 rounded-lg text-white/60 hover:text-white hover:bg-white/5 transition-all duration-200 border border-transparent hover:border-white/10"
                    >
                        <ArrowLeft className="w-5 h-5" />
                        <span className="font-medium">Back to Home</span>
                    </button>
                )}

                {menuGroups.map((group, groupIndex) => (
                    <div key={groupIndex}>
                        <h3 className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-3 px-4">
                            {group.title}
                        </h3>
                        <div className="space-y-1">
                            {group.items.map((item) => {
                                const Icon = item.icon;
                                const isActive = activeView === item.id;

                                return (
                                    <button
                                        key={item.id}
                                        onClick={() => setActiveView(item.id)}
                                        className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-lg transition-all duration-200 ${isActive
                                                ? 'bg-white/10 text-white border border-white/20'
                                                : 'text-white/60 hover:bg-white/5 hover:text-white'
                                            }`}
                                    >
                                        <Icon className="w-5 h-5" />
                                        <span className="text-sm font-medium">{item.label}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                ))}

                <div className="pt-4 border-t border-white/10">
                    <button className="w-full flex items-center space-x-3 px-4 py-2.5 rounded-lg text-white/60 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200">
                        <HelpCircle className="w-5 h-5" />
                        <span className="text-sm font-medium">Help / Decision Guide</span>
                    </button>
                </div>
            </nav>
        </div>
    );
}
