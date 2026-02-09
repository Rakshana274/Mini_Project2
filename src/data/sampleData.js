// Sample data for the application

export const users = {
  admin: {
    email: 'admin@institution.edu',
    password: 'admin123',
    name: 'Admin User',
    role: 'Admin'
  },
  staff: {
    email: 'staff@institution.edu',
    password: 'staff123',
    name: 'Staff Member',
    role: 'Staff'
  },
  management: {
    email: 'management@institution.edu',
    password: 'management123',
    name: 'Management User',
    role: 'Management'
  }
};

export const students = {
  firstYear: [
    { id: 1, name: 'John Doe', gpa: 8.5, attendance: 92, department: 'Computer Science' },
    { id: 2, name: 'Jane Smith', gpa: 9.2, attendance: 95, department: 'Electrical Engineering' },
    { id: 3, name: 'Mike Johnson', gpa: 7.8, attendance: 88, department: 'Mechanical Engineering' },
    { id: 4, name: 'Sarah Williams', gpa: 9.0, attendance: 94, department: 'Computer Science' },
    { id: 5, name: 'David Brown', gpa: 8.3, attendance: 90, department: 'Electrical Engineering' },
  ],
  secondYear: [
    { id: 6, name: 'Emily Davis', gpa: 8.7, attendance: 93, department: 'Computer Science' },
    { id: 7, name: 'Chris Wilson', gpa: 8.1, attendance: 89, department: 'Mechanical Engineering' },
    { id: 8, name: 'Amy Martinez', gpa: 9.1, attendance: 96, department: 'Electrical Engineering' },
    { id: 9, name: 'Robert Taylor', gpa: 7.9, attendance: 87, department: 'Computer Science' },
    { id: 10, name: 'Lisa Anderson', gpa: 8.6, attendance: 91, department: 'Mechanical Engineering' },
  ],
  thirdYear: [
    { id: 11, name: 'Mark Thompson', gpa: 8.4, attendance: 90, department: 'Computer Science' },
    { id: 12, name: 'Jennifer Garcia', gpa: 8.9, attendance: 94, department: 'Electrical Engineering' },
    { id: 13, name: 'Kevin Lee', gpa: 7.7, attendance: 85, department: 'Mechanical Engineering' },
    { id: 14, name: 'Nicole White', gpa: 9.3, attendance: 97, department: 'Computer Science' },
    { id: 15, name: 'Daniel Harris', gpa: 8.2, attendance: 88, department: 'Electrical Engineering' },
  ],
  finalYear: [
    { id: 16, name: 'Olivia Clark', gpa: 8.8, attendance: 93, department: 'Computer Science', placementStatus: 'Placed', company: 'Tech Corp' },
    { id: 17, name: 'James Lewis', gpa: 9.0, attendance: 95, department: 'Electrical Engineering', placementStatus: 'Placed', company: 'Electro Systems' },
    { id: 18, name: 'Sophia Walker', gpa: 8.5, attendance: 91, department: 'Mechanical Engineering', placementStatus: 'Placed', company: 'Auto Industries' },
    { id: 19, name: 'William Hall', gpa: 7.6, attendance: 82, department: 'Computer Science', placementStatus: 'Not Placed', company: '-' },
    { id: 20, name: 'Emma Young', gpa: 9.2, attendance: 96, department: 'Electrical Engineering', placementStatus: 'Placed', company: 'Power Solutions' },
  ]
};

export const staffClasses = [
  {
    id: 1,
    name: 'Data Structures',
    code: 'CS301',
    students: students.firstYear.slice(0, 3),
    department: 'Computer Science'
  },
  {
    id: 2,
    name: 'Circuit Analysis',
    code: 'EE302',
    students: students.secondYear.slice(0, 2),
    department: 'Electrical Engineering'
  },
  {
    id: 3,
    name: 'Thermodynamics',
    code: 'ME303',
    students: students.thirdYear.slice(0, 2),
    department: 'Mechanical Engineering'
  }
];

export const staff = [
  {
    id: 1,
    name: 'Dr. Aisha Khan',
    email: 'aisha.khan@institution.edu',
    phone: '+91-90000-00001',
    department: 'Computer Science',
    designation: 'Assistant Professor',
    joiningDate: '2022-07-15',
    education: 'Ph.D. in Computer Science, IIT Delhi (2018)',
    previousWork: 'Software Engineer at Microsoft (2018-2020), Research Associate at IIT Delhi (2020-2022)',
    yearsOfTeaching: 5,
    assignedClasses: [
      { className: 'Data Structures', code: 'CS301', section: 'A', year: 'Second Year' },
      { className: 'OOP in Java', code: 'CS204', section: 'B', year: 'First Year' },
    ],
    schedule: 'Mon–Fri: 9:00–13:00 | Lab: Wed 14:00–16:00',
  },
  {
    id: 2,
    name: 'Mr. Rahul Verma',
    email: 'rahul.verma@institution.edu',
    phone: '+91-90000-00002',
    department: 'Electrical Engineering',
    designation: 'Lecturer',
    joiningDate: '2023-01-10',
    education: 'M.Tech in Electrical Engineering, NIT Surathkal (2020)',
    previousWork: 'Design Engineer at BHEL (2020-2022)',
    yearsOfTeaching: 2,
    assignedClasses: [
      { className: 'Circuit Analysis', code: 'EE302', section: 'A', year: 'Second Year' },
    ],
    schedule: 'Mon–Thu: 10:00–15:00 | Tutorial: Fri 11:00–12:00',
  },
  {
    id: 3,
    name: 'Dr. Meera Iyer',
    email: 'meera.iyer@institution.edu',
    phone: '+91-90000-00003',
    department: 'Mechanical Engineering',
    designation: 'Associate Professor',
    joiningDate: '2021-06-01',
    education: 'Ph.D. in Mechanical Engineering, IISc Bangalore (2015)',
    previousWork: 'Senior Engineer at Tata Motors (2015-2018), Assistant Professor at NIT Trichy (2018-2021)',
    yearsOfTeaching: 8,
    assignedClasses: [
      { className: 'Thermodynamics', code: 'ME303', section: 'C', year: 'Third Year' },
      { className: 'Manufacturing Processes', code: 'ME210', section: 'A', year: 'Second Year' },
    ],
    schedule: 'Tue–Sat: 9:30–14:30 | Lab: Sat 15:00–17:00',
  },
];

export const departmentStats = [
  { department: 'Computer Science', students: 120, avgGPA: 8.6, placementRate: 85 },
  { department: 'Electrical Engineering', students: 95, avgGPA: 8.4, placementRate: 80 },
  { department: 'Mechanical Engineering', students: 110, avgGPA: 8.2, placementRate: 75 },
];

export const yearWisePerformance = [
  { year: 'First Year', students: 45, avgGPA: 8.3, attendance: 90 },
  { year: 'Second Year', students: 42, avgGPA: 8.5, attendance: 91 },
  { year: 'Third Year', students: 38, avgGPA: 8.4, attendance: 89 },
  { year: 'Final Year', students: 40, avgGPA: 8.7, attendance: 92 },
];

export const placementStats = [
  { department: 'Computer Science', placed: 34, total: 40, percentage: 85 },
  { department: 'Electrical Engineering', placed: 30, total: 38, percentage: 79 },
  { department: 'Mechanical Engineering', placed: 28, total: 35, percentage: 80 },
];
