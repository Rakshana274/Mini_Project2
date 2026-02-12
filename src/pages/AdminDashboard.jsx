import { useEffect, useState, useMemo } from 'react';
import { X, Trash2, ArrowLeft } from 'lucide-react';
import AdminSidebar from '../components/AdminSidebar';
import WelcomePage from './admin/WelcomePage';

import { getStudents, getStaff, addStudent, addStaff, getBroadcasts, addBroadcast, deleteBroadcast, checkEmailExists, getDepartments, addDepartment, assignMentorToStudents } from '../data/store';
import { departmentStats } from '../data/sampleData';
import toast from 'react-hot-toast';

export default function AdminDashboard() {
  const [activeView, setActiveView] = useState('welcome');
  const [studentsByYear, setStudentsByYear] = useState({ firstYear: [], secondYear: [], thirdYear: [], finalYear: [] });
  const [staffList, setStaffList] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [broadcasts, setBroadcasts] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [selectedDepartment, setSelectedDepartment] = useState(null);
  const [selectedStudentDept, setSelectedStudentDept] = useState(null); // For student view
  const [showAddForm, setShowAddForm] = useState(false);
  const [addFormType, setAddFormType] = useState('student'); // 'student' or 'staff'
  const [selectedAddYear, setSelectedAddYear] = useState(''); // To track year selection for conditional fields

  // Mentorship Wizard State
  const [mentorWizardStep, setMentorWizardStep] = useState(1); // 1: Select Dept, 2: Select Students, 3: Select Mentor
  const [assignmentDept, setAssignmentDept] = useState('');
  const [selectedMenteeIds, setSelectedMenteeIds] = useState([]);
  const [selectedMentorId, setSelectedMentorId] = useState(null);

  useEffect(() => {
    setStudentsByYear(getStudents());
    setStaffList(getStaff());
    setDepartments(getDepartments());
    setBroadcasts(getBroadcasts());
  }, []);

  const allStudents = useMemo(() => {
    return [
      ...studentsByYear.firstYear,
      ...studentsByYear.secondYear,
      ...studentsByYear.thirdYear,
      ...studentsByYear.finalYear,
    ];
  }, [studentsByYear]);

  const studentsByDept = useMemo(() => {
    const grouped = {};
    allStudents.forEach(student => {
      const dept = student.department || 'Other';
      if (!grouped[dept]) {
        grouped[dept] = [];
      }
      grouped[dept].push(student);
    });
    return grouped;
  }, [allStudents]);

  // departments derived state removed in favor of store state


  const stats = useMemo(() => {
    const totalStudents = allStudents.length;
    const totalStaff = staffList.length;
    const avgGPA = totalStudents > 0
      ? (allStudents.reduce((sum, s) => sum + (s.gpa || 0), 0) / totalStudents).toFixed(2)
      : 0;
    const placed = allStudents.filter(s => s.placementStatus === 'Placed').length;
    const placementRate = totalStudents > 0 ? ((placed / totalStudents) * 100).toFixed(1) : 0;
    const totalDepartments = departments.length;

    return { totalStudents, totalStaff, avgGPA, placementRate, totalDepartments, placed };
  }, [allStudents, staffList, departments]);

  const handleAddStudent = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const year = form.get('year');
    const name = form.get('name');
    const email = form.get('email');
    const department = form.get('department');
    const mentor = form.get('mentor');
    const gpa = parseFloat(form.get('gpa') || 0);
    const attendance = parseFloat(form.get('attendance') || 0);

    if (!name || !email || !department || !year) {
      toast.error('Please fill all required fields');
      return;
    }

    if (!email.endsWith('@gmail.com')) {
      toast.error('Email must be a valid @gmail.com address');
      return;
    }

    if (checkEmailExists(email)) {
      toast.error('This email is already registered to another member');
      return;
    }

    // If first year, GPA and attendance might be missing/not required yet
    // Default to 0 if not provided
    const next = addStudent(year, {
      name,
      email,
      department,
      gpa,
      attendance,
      mentorId: undefined, // Mentor assigned via separate flow
    });

    setStudentsByYear(next);
    setShowAddForm(false);
    toast.success('Student added successfully');
    e.currentTarget.reset();
    setSelectedAddYear(''); // Reset year selection
  };

  const handleAddStaff = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = form.get('name');
    const email = form.get('email');
    const phone = form.get('phone');
    const department = form.get('department');
    const designation = form.get('designation');
    const joiningDate = form.get('joiningDate');
    const schedule = form.get('schedule');
    const education = form.get('education');
    const previousWork = form.get('previousWork');
    const yearsOfTeaching = parseInt(form.get('yearsOfTeaching') || 0);

    if (!name || !email || !department || !designation) {
      toast.error('Please fill all required fields');
      return;
    }

    if (!email.endsWith('@gmail.com')) {
      toast.error('Email must be a valid @gmail.com address');
      return;
    }

    if (checkEmailExists(email)) {
      toast.error('This email is already registered to another member');
      return;
    }

    addStaff({
      name,
      email,
      phone,
      department,
      designation,
      joiningDate,
      schedule,
      education,
      previousWork,
      yearsOfTeaching,
    });

    setStaffList(getStaff());
    setShowAddForm(false);
    toast.success('Staff added successfully');
    e.currentTarget.reset();
  };

  const handleBroadcast = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const message = form.get('message');
    const audience = form.get('audience');

    if (!message) {
      toast.error('Please enter a message');
      return;
    }

    addBroadcast({
      message,
      audience,
      author: 'Admin',
      timestamp: new Date().toISOString(),
    });

    setBroadcasts(getBroadcasts());
    toast.success('Broadcast posted successfully');
    e.currentTarget.reset();
  };

  const handleAddDepartment = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = form.get('name');

    if (!name) {
      toast.error('Please enter a department name');
      return;
    }

    const updated = addDepartment(name);
    setDepartments(updated);
    toast.success('Department added successfully');
    e.currentTarget.reset();
  };

  const handleAssignMentor = () => {
    if (!selectedMentorId || selectedMenteeIds.length === 0) {
      toast.error('Please select both students and a mentor');
      return;
    }
    assignMentorToStudents(selectedMenteeIds, selectedMentorId);
    toast.success(`Assigned ${selectedMenteeIds.length} student(s) to mentor`);

    // Reset wizard
    setMentorWizardStep(1);
    setAssignmentDept('');
    setSelectedMenteeIds([]);
    setSelectedMentorId(null);

    // Refresh data
    setStudentsByYear(getStudents());
  };

  const toggleMenteeSelection = (id) => {
    if (selectedMenteeIds.includes(id)) {
      setSelectedMenteeIds(selectedMenteeIds.filter(sid => sid !== id));
    } else {
      setSelectedMenteeIds([...selectedMenteeIds, id]);
    }
  };

  const handleDeleteBroadcast = (id) => {
    if (window.confirm("Are you sure you want to delete this broadcast?")) {
      const updated = deleteBroadcast(id);
      setBroadcasts(updated);
      toast.success('Broadcast deleted');
    }
  };

  const renderView = () => {
    switch (activeView) {
      case 'welcome':
        return <WelcomePage />;

      case 'assign-mentors':
        return (
          <div className="p-8">
            <h1 className="text-3xl font-bold text-white mb-8">Assign Mentors</h1>

            <div className="flex items-center gap-4 mb-8">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${mentorWizardStep >= 1 ? 'bg-blue-500 text-white' : 'bg-white/10 text-white/40'}`}>1</div>
              <div className="w-20 h-1 bg-white/10">
                <div className={`h-full bg-blue-500 transition-all ${mentorWizardStep >= 2 ? 'w-full' : 'w-0'}`}></div>
              </div>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${mentorWizardStep >= 2 ? 'bg-blue-500 text-white' : 'bg-white/10 text-white/40'}`}>2</div>
              <div className="w-20 h-1 bg-white/10">
                <div className={`h-full bg-blue-500 transition-all ${mentorWizardStep >= 3 ? 'w-full' : 'w-0'}`}></div>
              </div>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${mentorWizardStep >= 3 ? 'bg-blue-500 text-white' : 'bg-white/10 text-white/40'}`}>3</div>
            </div>

            {mentorWizardStep === 1 && (
              <div className="space-y-6">
                <h2 className="text-xl text-white font-semibold">Select Department</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {departments.map((dept) => (
                    <div
                      key={dept}
                      onClick={() => {
                        setAssignmentDept(dept);
                        setMentorWizardStep(2);
                      }}
                      className="bg-white/5 rounded-xl p-6 border border-white/10 cursor-pointer hover:bg-white/10 transition-all hover:border-blue-500/50"
                    >
                      <h2 className="text-xl font-bold text-white mb-2">{dept}</h2>
                      <p className="text-white/60">
                        {(studentsByDept[dept] || []).length} Students
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {mentorWizardStep === 2 && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl text-white font-semibold">Select Students from {assignmentDept}</h2>
                  <div className="space-x-4">
                    <button
                      onClick={() => setMentorWizardStep(1)}
                      className="px-4 py-2 rounded-lg text-white/60 hover:text-white"
                    >
                      Back
                    </button>
                    <button
                      onClick={() => {
                        if (selectedMenteeIds.length === 0) return toast.error('Select at least one student');
                        setMentorWizardStep(3);
                      }}
                      className="px-6 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg border border-white/20"
                    >
                      Next
                    </button>
                  </div>
                </div>

                <div className="bg-white/5 rounded-xl border border-white/10 overflow-hidden">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-white/10 bg-black/20">
                        <th className="py-3 px-4 w-12">
                          <input
                            type="checkbox"
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedMenteeIds((studentsByDept[assignmentDept] || []).map(s => s.id));
                              } else {
                                setSelectedMenteeIds([]);
                              }
                            }}
                            checked={(studentsByDept[assignmentDept] || []).length > 0 && selectedMenteeIds.length === (studentsByDept[assignmentDept] || []).length}
                            className="rounded border-white/20 bg-white/5"
                          />
                        </th>
                        <th className="text-left py-3 px-4 text-white/80">Name</th>
                        <th className="text-left py-3 px-4 text-white/80">ID</th>
                        <th className="text-left py-3 px-4 text-white/80">Current Mentor</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(studentsByDept[assignmentDept] || []).map(student => (
                        <tr key={student.id} className="border-b border-white/5 hover:bg-white/5">
                          <td className="py-3 px-4">
                            <input
                              type="checkbox"
                              checked={selectedMenteeIds.includes(student.id)}
                              onChange={() => toggleMenteeSelection(student.id)}
                              className="rounded border-white/20 bg-white/5"
                            />
                          </td>
                          <td className="py-3 px-4 text-white">{student.name}</td>
                          <td className="py-3 px-4 text-white/60">{student.rollNumber || student.id}</td>
                          <td className="py-3 px-4 text-white/60">
                            {student.mentorId ? staffList.find(s => s.id === student.mentorId)?.name : 'Unassigned'}
                          </td>
                        </tr>
                      ))}
                      {(studentsByDept[assignmentDept] || []).length === 0 && (
                        <tr><td colSpan="4" className="text-center py-8 text-white/40">No students in this department</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {mentorWizardStep === 3 && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl text-white font-semibold">Select Mentor from {assignmentDept}</h2>
                  <div className="space-x-4">
                    <button
                      onClick={() => setMentorWizardStep(2)}
                      className="px-4 py-2 rounded-lg text-white/60 hover:text-white"
                    >
                      Back
                    </button>
                    <button
                      onClick={handleAssignMentor}
                      className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg"
                    >
                      Assign Selected
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {staffList.filter(s => s.department === assignmentDept).map(staff => (
                    <div
                      key={staff.id}
                      onClick={() => setSelectedMentorId(staff.id)}
                      className={`p-6 rounded-xl border cursor-pointer transition-all ${selectedMentorId === staff.id
                        ? 'bg-blue-500/20 border-blue-500'
                        : 'bg-white/5 border-white/10 hover:bg-white/10'
                        }`}
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          <h3 className="text-lg font-bold text-white">{staff.name}</h3>
                          <p className="text-white/60">{staff.designation}</p>
                        </div>
                        {selectedMentorId === staff.id && (
                          <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                        )}
                      </div>
                    </div>
                  ))}
                  {staffList.filter(s => s.department === assignmentDept).length === 0 && (
                    <div className="col-span-2 text-center py-8 text-white/40">No staff found in this department</div>
                  )}
                </div>
              </div>
            )}

          </div>
        );

      case 'dashboard':
        return (
          <div className="p-8">
            <h1 className="text-3xl font-bold text-white mb-8">Dashboard</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                <p className="text-white/60 text-sm mb-1">Total Students</p>
                <p className="text-3xl font-bold text-white">{stats.totalStudents}</p>
              </div>
              <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                <p className="text-white/60 text-sm mb-1">Total Departments</p>
                <p className="text-3xl font-bold text-white">{stats.totalDepartments}</p>
              </div>
              <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                <p className="text-white/60 text-sm mb-1">Average GPA</p>
                <p className="text-3xl font-bold text-white">{stats.avgGPA}</p>
              </div>
              <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                <p className="text-white/60 text-sm mb-1">Total Staff</p>
                <p className="text-3xl font-bold text-white">{stats.totalStaff}</p>
              </div>
              <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                <p className="text-white/60 text-sm mb-1">Placement Performance</p>
                <p className="text-3xl font-bold text-white">{stats.placementRate}%</p>
                <p className="text-white/60 text-sm mt-1">{stats.placed} placed</p>
              </div>
            </div>
          </div>
        );

      case 'students':
        const getRollNumber = (student) => {
          if (student.rollNumber) return student.rollNumber;
          // Generate roll number if not exists: DEPT-YEAR-ID format
          const deptCode = student.department?.substring(0, 2).toUpperCase() || 'XX';
          const year = new Date().getFullYear() - 3; // Approximate year
          return `${deptCode}${year}${String(student.id).padStart(3, '0')}`;
        };

        const getPerformance = (student) => {
          if (student.gpa >= 8.5 && student.attendance >= 90) return 'Excellent';
          if (student.gpa >= 7.5 && student.attendance >= 75) return 'Good';
          return 'Needs Improvement';
        };

        if (selectedStudentDept) {
          const students = studentsByDept[selectedStudentDept] || [];
          return (
            <div className="p-8">
              <div className="flex items-center gap-4 mb-8">
                <button
                  onClick={() => setSelectedStudentDept(null)}
                  className="p-2 hover:bg-white/10 rounded-full text-white/60 hover:text-white transition-colors"
                >
                  <ArrowLeft className="w-6 h-6" />
                </button>
                <h1 className="text-3xl font-bold text-white">{selectedStudentDept} Students</h1>
              </div>

              <div className="bg-white/5 rounded-xl border border-white/10 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-white/10">
                        <th className="text-left py-3 px-4 text-white/80 font-semibold">Name</th>
                        <th className="text-left py-3 px-4 text-white/80 font-semibold">Roll Number</th>
                        <th className="text-center py-3 px-4 text-white/80 font-semibold">CGPA</th>
                        <th className="text-center py-3 px-4 text-white/80 font-semibold">Attendance</th>
                        <th className="text-center py-3 px-4 text-white/80 font-semibold">Performance</th>
                      </tr>
                    </thead>
                    <tbody>
                      {students.length > 0 ? (
                        students.map((student) => (
                          <tr
                            key={student.id}
                            onClick={() => setSelectedStudent(student)}
                            className="border-b border-white/10 hover:bg-white/5 cursor-pointer"
                          >
                            <td className="py-3 px-4 text-white">{student.name}</td>
                            <td className="py-3 px-4 text-white/70">{getRollNumber(student)}</td>
                            <td className="py-3 px-4 text-center text-white">{student.gpa}</td>
                            <td className="py-3 px-4 text-center text-white">{student.attendance}%</td>
                            <td className="py-3 px-4 text-center">
                              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getPerformance(student) === 'Excellent'
                                ? 'bg-green-500/20 text-green-400'
                                : getPerformance(student) === 'Good'
                                  ? 'bg-yellow-500/20 text-yellow-400'
                                  : 'bg-red-500/20 text-red-400'
                                }`}>
                                {getPerformance(student)}
                              </span>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="5" className="py-8 text-center text-white/40">No students found in this department</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          );
        }

        return (
          <div className="p-8">
            <h1 className="text-3xl font-bold text-white mb-8">Students by Department</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {departments.map(dept => (
                <div
                  key={dept}
                  onClick={() => setSelectedStudentDept(dept)}
                  className="bg-white/5 rounded-xl p-6 border border-white/10 cursor-pointer hover:bg-white/10 transition-all group"
                >
                  <h2 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">{dept}</h2>
                  <p className="text-white/60 text-sm">
                    {(studentsByDept[dept] || []).length} Students
                  </p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'departments':
        return (
          <div className="p-8">
            <h1 className="text-3xl font-bold text-white mb-8">Departments</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {departments.map((dept) => (
                <div
                  key={dept}
                  onClick={() => setSelectedDepartment(dept)}
                  className="bg-white/5 rounded-xl p-6 border border-white/10 cursor-pointer hover:bg-white/10 transition-all"
                >
                  <h2 className="text-xl font-bold text-white mb-2">{dept}</h2>
                  <p className="text-white/60 text-sm">
                    {staffList.filter(s => s.department === dept).length} staff members
                  </p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'add-member':
        return (
          <div className="p-8">
            <h1 className="text-3xl font-bold text-white mb-8">Add Member</h1>
            <div className="flex gap-4 mb-6">
              <button
                onClick={() => setAddFormType('student')}
                className={`px-6 py-3 rounded-lg border ${addFormType === 'student'
                  ? 'bg-white/10 border-white/20 text-white'
                  : 'bg-white/5 border-white/10 text-white/80'
                  }`}
              >
                Add Student
              </button>
              <button
                onClick={() => setAddFormType('staff')}
                className={`px-6 py-3 rounded-lg border ${addFormType === 'staff'
                  ? 'bg-white/10 border-white/20 text-white'
                  : 'bg-white/5 border-white/10 text-white/80'
                  }`}
              >
                Add Staff
              </button>
              <button
                onClick={() => setAddFormType('department')}
                className={`px-6 py-3 rounded-lg border ${addFormType === 'department'
                  ? 'bg-white/10 border-white/20 text-white'
                  : 'bg-white/5 border-white/10 text-white/80'
                  }`}
              >
                Add Department
              </button>
            </div>

            {addFormType === 'student' ? (
              <form onSubmit={handleAddStudent} className="bg-white/5 rounded-xl p-6 border border-white/10 space-y-4">
                <div>
                  <label className="block text-white/80 mb-2">Year</label>
                  <select
                    name="year"
                    required
                    className="w-full bg-black border border-white/10 rounded-lg px-4 py-2 text-white"
                    onChange={(e) => setSelectedAddYear(e.target.value)}
                  >
                    <option value="">Choose an option</option>
                    <option value="firstYear">First Year</option>
                    <option value="secondYear">Second Year</option>
                    <option value="thirdYear">Third Year</option>
                    <option value="finalYear">Final Year</option>
                  </select>
                </div>
                <div>
                  <label className="block text-white/80 mb-2">Name</label>
                  <input name="name" required className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white" />
                </div>
                <div>
                  <label className="block text-white/80 mb-2">Gmail ID</label>
                  <input name="email" type="email" required placeholder="example@gmail.com" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white" />
                </div>
                <div>
                  <label className="block text-white/80 mb-2">Department</label>
                  <select name="department" required className="w-full bg-black border border-white/10 rounded-lg px-4 py-2 text-white">
                    <option value="">Choose an option</option>
                    {departments.map(dept => (
                      <option key={dept} value={dept}>{dept}</option>
                    ))}
                  </select>
                </div>

                {selectedAddYear !== 'firstYear' && (
                  <>
                    <div>
                      <label className="block text-white/80 mb-2">GPA</label>
                      <input name="gpa" type="number" step="0.1" min="0" max="10" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white" />
                    </div>
                    <div>
                      <label className="block text-white/80 mb-2">Attendance (%)</label>
                      <input name="attendance" type="number" step="0.1" min="0" max="100" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white" />
                    </div>
                  </>
                )}

                <button type="submit" className="bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-lg border border-white/20">
                  Add Student
                </button>
              </form>
            ) : addFormType === 'staff' ? (
              <form onSubmit={handleAddStaff} className="bg-white/5 rounded-xl p-6 border border-white/10 space-y-4">
                <div>
                  <label className="block text-white/80 mb-2">Name</label>
                  <input name="name" required className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white" />
                </div>
                <div>
                  <label className="block text-white/80 mb-2">Email</label>
                  <input name="email" type="email" required className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white" />
                </div>
                <div>
                  <label className="block text-white/80 mb-2">Phone</label>
                  <input name="phone" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white" />
                </div>
                <div>
                  <label className="block text-white/80 mb-2">Department</label>
                  <select name="department" required className="w-full bg-black border border-white/10 rounded-lg px-4 py-2 text-white">
                    <option value="">Choose an option</option>
                    {departments.map(dept => (
                      <option key={dept} value={dept}>{dept}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-white/80 mb-2">Designation</label>
                  <select name="designation" required className="w-full bg-black border border-white/10 rounded-lg px-4 py-2 text-white">
                    <option value="">Choose an option</option>
                    <option value="Professor">Professor</option>
                    <option value="Associate Professor">Associate Professor</option>
                    <option value="Assistant Professor">Assistant Professor</option>
                    <option value="Lecturer">Lecturer</option>
                  </select>
                </div>
                <div>
                  <label className="block text-white/80 mb-2">Joining Date</label>
                  <input name="joiningDate" type="date" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white" />
                </div>
                <div>
                  <label className="block text-white/80 mb-2">Schedule</label>
                  <input name="schedule" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white" placeholder="e.g., Mon-Fri: 9:00-17:00" />
                </div>
                <div>
                  <label className="block text-white/80 mb-2">Education</label>
                  <textarea name="education" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white" rows="2" />
                </div>
                <div>
                  <label className="block text-white/80 mb-2">Previous Work</label>
                  <textarea name="previousWork" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white" rows="2" />
                </div>
                <div>
                  <label className="block text-white/80 mb-2">Years of Teaching</label>
                  <input name="yearsOfTeaching" type="number" min="0" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white" />
                </div>
                <button type="submit" className="bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-lg border border-white/20">
                  Add Staff
                </button>
              </form>
            ) : (
              <form onSubmit={handleAddDepartment} className="bg-white/5 rounded-xl p-6 border border-white/10 space-y-4">
                <div>
                  <label className="block text-white/80 mb-2">Department Name</label>
                  <input name="name" required className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white" placeholder="e.g., Computer Science" />
                </div>
                <button type="submit" className="bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-lg border border-white/20">
                  Add Department
                </button>
              </form>
            )}
          </div>
        );

      case 'broadcast':
        return (
          <div className="p-8">
            <h1 className="text-3xl font-bold text-white mb-8">Broadcast Channel</h1>
            <form onSubmit={handleBroadcast} className="bg-white/5 rounded-xl p-6 border border-white/10 mb-6 space-y-4">
              <div>
                <label className="block text-white/80 mb-2">Message</label>
                <textarea name="message" required rows="4" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white" />
              </div>
              <div>
                <label className="block text-white/80 mb-2">Audience</label>
                <select name="audience" required className="w-full bg-black border border-white/10 rounded-lg px-4 py-2 text-white">
                  <option value="">Choose an option</option>
                  <option value="All">All</option>
                  <option value="Staff">Staff</option>
                  <option value="Management">Management</option>
                </select>
              </div>
              <button type="submit" className="bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-lg border border-white/20">
                Post Broadcast
              </button>
            </form>

            <div className="space-y-4">
              {broadcasts.map((broadcast, idx) => (
                <div key={broadcast.id || idx} className="bg-white/5 rounded-xl p-6 border border-white/10 relative group">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="text-white font-semibold">{broadcast.author}</p>
                      <p className="text-white/60 text-sm">{new Date(broadcast.timestamp).toLocaleString()}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="px-3 py-1 bg-white/10 rounded-full text-white text-sm">{broadcast.audience}</span>
                      {broadcast.id && (
                        <button
                          onClick={() => handleDeleteBroadcast(broadcast.id)}
                          className="text-white/40 hover:text-red-400 p-1 opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
                          title="Delete Broadcast"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      )}
                    </div>
                  </div>
                  <p className="text-white/80">{broadcast.message}</p>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return <WelcomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-black flex">
      <AdminSidebar activeView={activeView} setActiveView={setActiveView} />
      <div className="flex-1 ml-64">
        {renderView()}
      </div>

      {/* Student Detail Modal */}
      {selectedStudent && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-black rounded-2xl p-8 max-w-2xl w-full border border-white/10">
            <div className="flex justify-between items-start mb-6">
              <h3 className="text-3xl font-bold text-white">{selectedStudent.name}</h3>
              <button onClick={() => setSelectedStudent(null)} className="text-white/60 hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="space-y-4">
              <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                <p className="text-white/60 text-sm">Department</p>
                <p className="text-white font-semibold">{selectedStudent.department}</p>
              </div>
              <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                <p className="text-white/60 text-sm">GPA</p>
                <p className="text-white font-semibold text-2xl">{selectedStudent.gpa}</p>
              </div>
              <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                <p className="text-white/60 text-sm">Attendance</p>
                <p className="text-white font-semibold text-2xl">{selectedStudent.attendance}%</p>
              </div>
              {selectedStudent.placementStatus && (
                <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                  <p className="text-white/60 text-sm">Placement Status</p>
                  <p className={`font-semibold ${selectedStudent.placementStatus === 'Placed' ? 'text-green-400' : 'text-red-400'}`}>
                    {selectedStudent.placementStatus}
                  </p>
                  {selectedStudent.company && (
                    <p className="text-white/80 mt-1">Company: {selectedStudent.company}</p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Department Staff Modal */}
      {selectedDepartment && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-black rounded-2xl p-8 max-w-4xl w-full border border-white/10 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-start mb-6">
              <h3 className="text-3xl font-bold text-white">{selectedDepartment} - Staff Members</h3>
              <button onClick={() => setSelectedDepartment(null)} className="text-white/60 hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="space-y-4">
              {staffList.filter(s => s.department === selectedDepartment).map((staff) => (
                <div key={staff.id} className="bg-white/5 rounded-lg p-6 border border-white/10">
                  <h4 className="text-xl font-semibold text-white mb-4">{staff.name}</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-white/60 text-sm">Email</p>
                      <p className="text-white">{staff.email}</p>
                    </div>
                    <div>
                      <p className="text-white/60 text-sm">Phone</p>
                      <p className="text-white">{staff.phone}</p>
                    </div>
                    <div>
                      <p className="text-white/60 text-sm">Designation</p>
                      <p className="text-white">{staff.designation}</p>
                    </div>
                    <div>
                      <p className="text-white/60 text-sm">Years of Teaching</p>
                      <p className="text-white">{staff.yearsOfTeaching || 0} years</p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-white/60 text-sm">Education</p>
                      <p className="text-white">{staff.education || 'Not specified'}</p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-white/60 text-sm">Previous Work</p>
                      <p className="text-white">{staff.previousWork || 'Not specified'}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
