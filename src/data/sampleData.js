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
  firstYear: [],
  secondYear: [],
  thirdYear: [],
  finalYear: []
};

export const staffClasses = [
  {
    id: 1,
    name: 'Data Structures',
    code: 'CS301',
    students: students.firstYear.filter(s => s.department === 'Computer Science').slice(0, 3),
    department: 'Computer Science'
  },
  {
    id: 2,
    name: 'Circuit Analysis',
    code: 'EE302',
    students: students.secondYear.filter(s => s.department === 'Electrical Engineering').slice(0, 3),
    department: 'Electrical Engineering'
  },
  {
    id: 3,
    name: 'Thermodynamics',
    code: 'ME303',
    students: students.thirdYear.filter(s => s.department === 'Mechanical Engineering').slice(0, 3),
    department: 'Mechanical Engineering'
  }
];

export const staff = [];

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
