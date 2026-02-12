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
import { getUserSession } from '../utils/auth';
import StaffSidebar from '../components/StaffSidebar';

export default function StaffDashboard() {
  const [activeView, setActiveView] = useState('overview');
  const [expandedClass, setExpandedClass] = useState(null);
  const [staffList, setStaffList] = useState([]);
  const [studentsByYear, setStudentsByYear] = useState({ firstYear: [], secondYear: [], thirdYear: [], finalYear: [] });
  const [currentUser, setCurrentUser] = useState(null);
  const [currentStaffProfile, setCurrentStaffProfile] = useState(null);

  useEffect(() => {
    setStaffList(getStaff());
    setStudentsByYear(getStudents());
    const user = getUserSession();
    setCurrentUser(user);
    if (user) {
      // Find staff profile by matching email or name if possible, otherwise mock it for demo.
      const allStaff = getStaff();
      const matchedStaff = allStaff.find(s => s.email === user.email) || allStaff[0]; // Fallback to first staff for demo if not found
      // Allow the logged-in user's name to override the fallback staff name for display purposes
      setCurrentStaffProfile({ ...matchedStaff, name: user.name || matchedStaff.name, email: user.email || matchedStaff.email });
    }
  }, []);

  const toggleClass = (classId) => {
    setExpandedClass(expandedClass === classId ? null : classId);
  };

  const allStudents = useMemo(() => {
    const { firstYear = [], secondYear = [], thirdYear = [], finalYear = [] } = studentsByYear;
    return [...firstYear, ...secondYear, ...thirdYear, ...finalYear];
  }, [studentsByYear]);

  // Filter classes: Only show classes that match the staff's department or assigned classes list
  const myClasses = useMemo(() => {
    if (!currentStaffProfile) return [];

    // In a real app, we'd filter by staff ID. Here we use department matching as a proxy for the demo 
    // or if the staff object has explicit assignedClasses (which sampleData does!)
    // Let's try to match by name or code if possible, or fall back to department.

    return staffClasses.filter(c => c.department === currentStaffProfile.department);
  }, [currentStaffProfile]);

  const allAssignedStudents = useMemo(() => {
    return myClasses.flatMap(c => c.students);
  }, [myClasses]);

  const myMentees = useMemo(() => {
    if (!currentStaffProfile) return [];

    // Updated to use explicit mentorship assignment
    return allStudents.filter(
      (stu) => stu.mentorId === currentStaffProfile.id
    );
  }, [currentStaffProfile, allStudents]);


  const renderContent = () => {
    if (!currentStaffProfile) return <div className="text-white">Loading profile...</div>;

    switch (activeView) {
      case 'overview':
        return (
          <>
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-white mb-2">Welcome, {currentStaffProfile.name}</h1>
              <p className="text-white/60">{currentStaffProfile.department} Department</p>
            </div>
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white/60 text-sm mb-1">Assigned Classes</p>
                    <p className="text-3xl font-bold text-white">{myClasses.length}</p>
                  </div>
                  <BookOpen className="w-8 h-8 text-white/60" />
                </div>
              </div>

              <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white/60 text-sm mb-1">Total Mentees</p>
                    <p className="text-3xl font-bold text-white">{myMentees.length}</p>
                  </div>
                  <Users className="w-8 h-8 text-white/60" />
                </div>
              </div>

              <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white/60 text-sm mb-1">Class Students</p>
                    <p className="text-3xl font-bold text-white">{allAssignedStudents.length}</p>
                  </div>
                  <GraduationCap className="w-8 h-8 text-white/60" />
                </div>
              </div>

              <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white/60 text-sm mb-1">Average GPA</p>
                    <p className="text-3xl font-bold text-white">
                      {allAssignedStudents.length > 0
                        ? (allAssignedStudents.reduce((acc, s) => acc + s.gpa, 0) / allAssignedStudents.length).toFixed(1)
                        : (myMentees.length > 0
                          ? (myMentees.reduce((acc, s) => acc + s.gpa, 0) / myMentees.length).toFixed(1)
                          : '0.0')}
                    </p>
                  </div>
                  <GraduationCap className="w-8 h-8 text-white/60" />
                </div>
              </div>
            </div>

            {/* Assigned Classes Quick View */}
            <div className="space-y-4 mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">Assigned Classes</h2>
              {myClasses.length > 0 ? (
                myClasses.map((classItem) => (
                  <div key={classItem.id} className="bg-white/5 rounded-xl border border-white/10 p-6 flex items-center justify-between hover:bg-white/10 transition-colors cursor-pointer" onClick={() => setActiveView('classes')}>
                    <div className="flex items-center space-x-4">
                      <div className="bg-white/10 p-3 rounded-lg">
                        <BookOpen className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white">{classItem.name}</h3>
                        <p className="text-white/60 text-sm">{classItem.code} • {classItem.department}</p>
                      </div>
                    </div>
                    <span className="text-white/60">{classItem.students.length} students</span>
                  </div>
                ))
              ) : (
                <p className="text-white/40 italic">No classes assigned.</p>
              )}
            </div>
          </>
        );

      case 'classes':
        return (
          <div className="space-y-4 mb-8 animate-fade-in">
            <h2 className="text-3xl font-bold text-white mb-6">Assigned Classes</h2>
            {myClasses.map((classItem) => (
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
                                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${student.gpa >= 8.5 && student.attendance >= 90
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
        );

      case 'mentees':
        return (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-3xl font-bold text-white">Your Mentees</h2>
            <div className="grid grid-cols-1 gap-6">

              <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-white text-xl font-semibold mb-1">{currentStaffProfile.name}</p>
                    <p className="text-white/60 text-sm">{currentStaffProfile.department} Department</p>
                  </div>
                  <span className="bg-blue-500/20 text-blue-400 px-4 py-2 rounded-full text-sm font-medium">{myMentees.length} Mentees Assigned</span>
                </div>
                {myMentees.length === 0 ? (
                  <div className="text-center py-12 border-2 border-dashed border-white/10 rounded-xl">
                    <Users className="w-12 h-12 text-white/20 mx-auto mb-4" />
                    <p className="text-white/60">No mentees assigned yet.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {myMentees.map((m) => (
                      <div key={m.id} className="bg-black/40 border border-white/10 rounded-xl p-4 hover:border-white/30 transition-all group">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <p className="text-white font-semibold text-lg">{m.name}</p>
                            <p className="text-white/50 text-xs">ID: {m.rollNumber || `STU${m.id}`}</p>
                          </div>
                          <div className={`w-2 h-2 rounded-full ${m.gpa < 7.5 ? 'bg-red-500' : 'bg-green-500'}`}></div>
                        </div>

                        <div className="space-y-2 mb-4">
                          <div className="flex justify-between text-sm">
                            <span className="text-white/60">CGPA</span>
                            <span className={`font-semibold ${m.gpa >= 8.5 ? 'text-green-400' : m.gpa >= 7.5 ? 'text-yellow-400' : 'text-red-400'}`}>{m.gpa}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-white/60">Attendance</span>
                            <span className={`font-semibold ${m.attendance >= 85 ? 'text-green-400' : 'text-yellow-400'}`}>{m.attendance}%</span>
                          </div>
                        </div>

                        <button className="w-full py-2 bg-white/5 hover:bg-white/10 text-white/80 rounded-lg text-sm transition-colors border border-white/10">
                          View Profile
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        );

      case 'placement-status':
        return (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-3xl font-bold text-white mb-6">Placement Status - Final Year</h2>
            <div className="bg-white/5 rounded-xl p-6 border border-white/10">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left py-3 px-4 text-white/80 font-semibold">Name</th>
                      <th className="text-left py-3 px-4 text-white/80 font-semibold">Department</th>
                      <th className="text-center py-3 px-4 text-white/80 font-semibold">GPA</th>
                      <th className="text-center py-3 px-4 text-white/80 font-semibold">Status</th>
                      <th className="text-center py-3 px-4 text-white/80 font-semibold">Company</th>
                    </tr>
                  </thead>
                  <tbody>
                    {myMentees.map((student) => (
                      <tr key={student.id} className="border-b border-white/10 hover:bg-white/5">
                        <td className="py-3 px-4 text-white">{student.name}</td>
                        <td className="py-3 px-4 text-white/70">{student.department}</td>
                        <td className="py-3 px-4 text-center text-white">{student.gpa}</td>
                        <td className="py-3 px-4 text-center">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${student.placementStatus === 'Placed'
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
        );

      default:
        // Placeholder for other views (same as before)
        return (
          <div className="flex flex-col items-center justify-center h-[60vh] text-center animate-fade-in">
            <div className="bg-white/5 p-8 rounded-full mb-6">
              <GraduationCap className="w-16 h-16 text-white/20" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-2 capitalize">{activeView.replace('-', ' ')}</h2>
            <p className="text-white/60 max-w-md">
              This module is under development. Soon it will display detailed insights and analytics for {activeView.replace('-', ' ')}.
            </p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-black flex">
      <StaffSidebar activeView={activeView} setActiveView={setActiveView} />
      <div className="flex-1 ml-64 p-8">
        {renderContent()}
      </div>
    </div>
  );
}
