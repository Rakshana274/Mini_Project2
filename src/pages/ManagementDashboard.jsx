import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Users, GraduationCap, Briefcase } from 'lucide-react';
import { departmentStats, yearWisePerformance, placementStats } from '../data/sampleData';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

export default function ManagementDashboard() {
  const departmentChartData = departmentStats.map(dept => ({
    name: dept.department,
    'Average GPA': dept.avgGPA,
    'Placement Rate (%)': dept.placementRate,
  }));

  const yearChartData = yearWisePerformance.map(year => ({
    name: year.year,
    'Average GPA': year.avgGPA,
    'Attendance (%)': year.attendance,
  }));

  const placementPieData = placementStats.map(stat => ({
    name: stat.department,
    value: stat.placed,
    total: stat.total,
  }));

  return (
    <div className="min-h-screen bg-black p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-8">Management Dashboard</h1>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white/5 rounded-xl p-6 border border-white/10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm mb-1">Total Students</p>
                <p className="text-3xl font-bold text-white">325</p>
              </div>
              <Users className="w-12 h-12 text-white" />
            </div>
          </div>

          <div className="bg-white/5 rounded-xl p-6 border border-white/10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm mb-1">Average GPA</p>
                <p className="text-3xl font-bold text-white">8.4</p>
              </div>
              <TrendingUp className="w-12 h-12 text-white" />
            </div>
          </div>

          <div className="bg-white/5 rounded-xl p-6 border border-white/10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm mb-1">Placement Rate</p>
                <p className="text-3xl font-bold text-white">81%</p>
              </div>
              <Briefcase className="w-12 h-12 text-white" />
            </div>
          </div>

          <div className="bg-white/5 rounded-xl p-6 border border-white/10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm mb-1">Departments</p>
                <p className="text-3xl font-bold text-white">3</p>
              </div>
              <GraduationCap className="w-12 h-12 text-white" />
            </div>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Department-wise Performance */}
          <div className="bg-white/5 rounded-xl p-6 border border-white/10">
            <h2 className="text-xl font-semibold text-white mb-4">Department-wise Performance</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={departmentChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.7)" />
                <YAxis stroke="rgba(255,255,255,0.7)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(0,0,0,0.8)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: '8px',
                    color: '#fff'
                  }}
                />
                <Legend wrapperStyle={{ color: '#fff' }} />
                <Bar dataKey="Average GPA" fill="#3b82f6" />
                <Bar dataKey="Placement Rate (%)" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Year-wise Student Performance */}
          <div className="bg-white/5 rounded-xl p-6 border border-white/10">
            <h2 className="text-xl font-semibold text-white mb-4">Year-wise Student Performance</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={yearChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.7)" />
                <YAxis stroke="rgba(255,255,255,0.7)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(0,0,0,0.8)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: '8px',
                    color: '#fff'
                  }}
                />
                <Legend wrapperStyle={{ color: '#fff' }} />
                <Line type="monotone" dataKey="Average GPA" stroke="#3b82f6" strokeWidth={3} />
                <Line type="monotone" dataKey="Attendance (%)" stroke="#10b981" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Placement Statistics by Department */}
          <div className="bg-white/5 rounded-xl p-6 border border-white/10">
            <h2 className="text-xl font-semibold text-white mb-4">Placement Statistics by Department</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={placementPieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value, total }) => `${name}: ${value}/${total}`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {placementPieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(0,0,0,0.8)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: '8px',
                    color: '#fff'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Department Statistics Table */}
          <div className="bg-white/5 rounded-xl p-6 border border-white/10">
            <h2 className="text-xl font-semibold text-white mb-4">Department Statistics</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-3 px-4 text-white/80 font-semibold">Department</th>
                    <th className="text-center py-3 px-4 text-white/80 font-semibold">Students</th>
                    <th className="text-center py-3 px-4 text-white/80 font-semibold">Avg GPA</th>
                    <th className="text-center py-3 px-4 text-white/80 font-semibold">Placement %</th>
                  </tr>
                </thead>
                <tbody>
                  {departmentStats.map((dept, index) => (
                    <tr key={index} className="border-b border-white/10 hover:bg-white/5">
                      <td className="py-3 px-4 text-white font-medium">{dept.department}</td>
                      <td className="py-3 px-4 text-center text-white">{dept.students}</td>
                      <td className="py-3 px-4 text-center">
                        <span className="text-green-400 font-semibold">{dept.avgGPA}</span>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <span className="text-blue-400 font-semibold">{dept.placementRate}%</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
