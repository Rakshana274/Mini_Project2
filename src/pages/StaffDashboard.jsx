import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Users,
  GraduationCap,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { staffClasses } from '../data/sampleData';
import { getStaff, getStudents } from '../data/store';

export default function StaffDashboard() {
  const [expandedClass, setExpandedClass] = useState(null);
  const [staffList, setStaffList] = useState([]);
  const [studentsByYear, setStudentsByYear] = useState({ firstYear: [], secondYear: [], thirdYear: [], finalYear: [] });

  useEffect(() => {
    setStaffList(getStaff());
    setStudentsByYear(getStudents());
  }, []);

  const toggleClass = (classId) => {
    setExpandedClass(expandedClass === classId ? null : classId);
  };

  const allStudents = useMemo(() => {
    const { firstYear = [], secondYear = [], thirdYear = [], finalYear = [] } = studentsByYear;
    return [...firstYear, ...secondYear, ...thirdYear, ...finalYear];
  }, [studentsByYear]);

  const allAssignedStudents = useMemo(() => {
    return [
      ...(studentsByYear.firstYear || []).slice(0, 3),
      ...(studentsByYear.secondYear || []).slice(0, 2),
      ...(studentsByYear.thirdYear || []).slice(0, 2),
    ];
  }, [studentsByYear]);

  const menteesByStaff = useMemo(() => {
    return staffList.map((s) => {
      const mentees = allStudents.filter(
        (stu) => (stu.department || '').toLowerCase() === (s.department || '').toLowerCase()
      );
      return { ...s, mentees };
    });
  }, [staffList, allStudents]);

  return (
    <div className="min-h-screen bg-black p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-8">Staff Dashboard</h1>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white/5 rounded-xl p-6 border border-white/10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm mb-1">Assigned Classes</p>
                <p className="text-3xl font-bold text-white">{staffClasses.length}</p>
              </div>
              <BookOpen className="w-12 h-12 text-white" />
            </div>
          </div>

          <div className="bg-white/5 rounded-xl p-6 border border-white/10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm mb-1">Total Students</p>
                <p className="text-3xl font-bold text-white">{allAssignedStudents.length}</p>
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
              <GraduationCap className="w-12 h-12 text-white" />
            </div>
          </div>
        </div>

        {/* Mentees by Staff */}
        <div className="bg-white/5 rounded-xl p-6 border border-white/10 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-white">Mentees (same department)</h2>
            <span className="text-white/60 text-sm">Auto-grouped by department</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {menteesByStaff.map((s) => (
              <div key={s.id} className="bg-white/5 border border-white/10 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-white font-semibold">{s.name}</p>
                    <p className="text-white/60 text-sm">{s.department} • {s.designation || 'Staff'}</p>
                  </div>
                  <span className="text-white/60 text-sm">{s.mentees.length} mentees</span>
                </div>
                {s.mentees.length === 0 ? (
                  <p className="text-white/60 text-sm">No mentees yet for this department.</p>
                ) : (
                  <div className="space-y-2 max-h-48 overflow-auto pr-1">
                    {s.mentees.map((m) => (
                      <div key={m.id} className="flex items-center justify-between bg-white/5 border border-white/10 rounded-lg px-3 py-2">
                        <div>
                          <p className="text-white font-medium">{m.name}</p>
                          <p className="text-white/60 text-xs">GPA {m.gpa} • Attendance {m.attendance}%</p>
                        </div>
                        <span className={`text-xs font-semibold ${
                          m.gpa >= 8.5 ? 'text-green-400' : m.gpa >= 7.5 ? 'text-yellow-400' : 'text-red-400'
                        }`}>
                          {m.gpa >= 8.5 ? 'Excellent' : m.gpa >= 7.5 ? 'Good' : 'Focus'}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {menteesByStaff.length === 0 && (
              <p className="text-white/60 text-sm">No staff available yet. Ask admin to add staff.</p>
            )}
          </div>
        </div>

        {/* Assigned Classes */}
        <div className="space-y-4 mb-8">
          <h2 className="text-2xl font-bold text-white mb-4">Assigned Classes</h2>
          {staffClasses.map((classItem) => (
            <div
              key={classItem.id}
              className="bg-white/5 rounded-xl border border-white/10 overflow-hidden"
            >
              <div
                onClick={() => toggleClass(classItem.id)}
                className="p-6 cursor-pointer hover:bg-white/5 transition-all duration-300 flex items-center justify-between"
              >
                <div className="flex items-center space-x-4">
                  <div className="bg-white/5 border border-white/10 rounded-lg p-3">
                    <BookOpen className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white">{classItem.name}</h3>
                    <p className="text-white/60">{classItem.code} • {classItem.department}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <span className="text-white/60">{classItem.students.length} students</span>
                  {expandedClass === classItem.id ? (
                    <ChevronUp className="w-6 h-6 text-white" />
                  ) : (
                    <ChevronDown className="w-6 h-6 text-white" />
                  )}
                </div>
              </div>

              {expandedClass === classItem.id && (
                <div className="border-t border-white/10 p-6 animate-slide-up">
                  <h4 className="text-lg font-semibold text-white mb-4">Students List</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-white/10">
                          <th className="text-left py-3 px-4 text-white/80 font-semibold">Name</th>
                          <th className="text-left py-3 px-4 text-white/80 font-semibold">Department</th>
                          <th className="text-center py-3 px-4 text-white/80 font-semibold">GPA</th>
                          <th className="text-center py-3 px-4 text-white/80 font-semibold">Attendance</th>
                          <th className="text-center py-3 px-4 text-white/80 font-semibold">Performance</th>
                        </tr>
                      </thead>
                      <tbody>
                        {classItem.students.map((student) => (
                          <tr key={student.id} className="border-b border-white/10 hover:bg-white/5">
                            <td className="py-3 px-4 text-white">{student.name}</td>
                            <td className="py-3 px-4 text-white/70">{student.department}</td>
                            <td className="py-3 px-4 text-center">
                              <span className={`font-semibold ${student.gpa >= 8.5 ? 'text-green-400' : student.gpa >= 7.5 ? 'text-yellow-400' : 'text-red-400'}`}>
                                {student.gpa}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-center">
                              <span className={`font-semibold ${student.attendance >= 90 ? 'text-green-400' : student.attendance >= 75 ? 'text-yellow-400' : 'text-red-400'}`}>
                                {student.attendance}%
                              </span>
                            </td>
                            <td className="py-3 px-4 text-center">
                              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                student.gpa >= 8.5 && student.attendance >= 90
                                  ? 'bg-green-500/20 text-green-400'
                                  : student.gpa >= 7.5 && student.attendance >= 75
                                  ? 'bg-yellow-500/20 text-yellow-400'
                                  : 'bg-red-500/20 text-red-400'
                              }`}>
                                {student.gpa >= 8.5 && student.attendance >= 90
                                  ? 'Excellent'
                                  : student.gpa >= 7.5 && student.attendance >= 75
                                  ? 'Good'
                                  : 'Needs Improvement'}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Final Year Students with Placement */}
        <div className="bg-white/5 rounded-xl p-6 border border-white/10 mb-8">
          <h2 className="text-2xl font-bold text-white mb-6">Final Year Students - Placement Status</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-3 px-4 text-white/80 font-semibold">Name</th>
                  <th className="text-left py-3 px-4 text-white/80 font-semibold">Department</th>
                  <th className="text-center py-3 px-4 text-white/80 font-semibold">GPA</th>
                  <th className="text-center py-3 px-4 text-white/80 font-semibold">Attendance</th>
                  <th className="text-center py-3 px-4 text-white/80 font-semibold">Placement Status</th>
                  <th className="text-center py-3 px-4 text-white/80 font-semibold">Company</th>
                </tr>
              </thead>
              <tbody>
                {(studentsByYear.finalYear || []).map((student) => (
                  <tr key={student.id} className="border-b border-white/10 hover:bg-white/5">
                    <td className="py-3 px-4 text-white">{student.name}</td>
                    <td className="py-3 px-4 text-white/70">{student.department}</td>
                    <td className="py-3 px-4 text-center">
                      <span className={`font-semibold ${student.gpa >= 8.5 ? 'text-green-400' : student.gpa >= 7.5 ? 'text-yellow-400' : 'text-red-400'}`}>
                        {student.gpa}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className={`font-semibold ${student.attendance >= 90 ? 'text-green-400' : student.attendance >= 75 ? 'text-yellow-400' : 'text-red-400'}`}>
                        {student.attendance}%
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        student.placementStatus === 'Placed'
                          ? 'bg-green-500/20 text-green-400'
                          : 'bg-red-500/20 text-red-400'
                      }`}>
                        {student.placementStatus}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center text-white/70">
                      {student.company || '-'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
