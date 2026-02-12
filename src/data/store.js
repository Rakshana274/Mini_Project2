import { students as initialStudents, staff as initialStaff } from './sampleData';

const STORAGE_KEYS = {
  students: 'sidss_students_v4',
  staff: 'sidss_staff_v4',
  broadcasts: 'sidss_broadcasts_v4',
  departments: 'sidss_departments_v1'
};

function safeParse(json, fallback) {
  try {
    const v = JSON.parse(json);
    return v ?? fallback;
  } catch {
    return fallback;
  }
}

export function getDepartments() {
  const raw = localStorage.getItem(STORAGE_KEYS.departments);
  // Default to empty if not set, or maybe the initial sample departments?
  // User said "remove all... if i add... then only it should show".
  // So likely wants empty start.
  return safeParse(raw, []);
}

export function addDepartment(name) {
  const list = getDepartments();
  if (list.includes(name)) return list;
  const next = [...list, name];
  localStorage.setItem(STORAGE_KEYS.departments, JSON.stringify(next));
  return next;
}

function getNextId(items) {
  const maxId = items.reduce((m, it) => (typeof it.id === 'number' && it.id > m ? it.id : m), 0);
  return maxId + 1;
}

function flattenStudentsByYearGroup(studentsByYear) {
  return {
    firstYear: studentsByYear.firstYear ?? [],
    secondYear: studentsByYear.secondYear ?? [],
    thirdYear: studentsByYear.thirdYear ?? [],
    finalYear: studentsByYear.finalYear ?? [],
  };
}

export function ensureSeeded() {
  const hasStudents = !!localStorage.getItem(STORAGE_KEYS.students);
  const hasStaff = !!localStorage.getItem(STORAGE_KEYS.staff);
  const hasBroadcasts = !!localStorage.getItem(STORAGE_KEYS.broadcasts);

  if (!hasStudents) {
    localStorage.setItem(STORAGE_KEYS.students, JSON.stringify(flattenStudentsByYearGroup(initialStudents)));
  }
  if (!hasStaff) {
    localStorage.setItem(STORAGE_KEYS.staff, JSON.stringify(initialStaff));
  }
  if (!hasBroadcasts) {
    localStorage.setItem(STORAGE_KEYS.broadcasts, JSON.stringify([]));
  }
}

export function getStudents() {
  ensureSeeded();
  const raw = localStorage.getItem(STORAGE_KEYS.students);
  return safeParse(raw, flattenStudentsByYearGroup(initialStudents));
}

export function setStudents(studentsByYear) {
  localStorage.setItem(STORAGE_KEYS.students, JSON.stringify(flattenStudentsByYearGroup(studentsByYear)));
}

export function addStudent(yearKey, student) {
  const s = getStudents();
  const year = s[yearKey] ?? [];
  const next = {
    ...s,
    [yearKey]: [
      ...year,
      {
        id: getNextId([...s.firstYear, ...s.secondYear, ...s.thirdYear, ...s.finalYear]),
        ...student,
      },
    ],
  };
  setStudents(next);
  return next;
}

export function getStaff() {
  ensureSeeded();
  const raw = localStorage.getItem(STORAGE_KEYS.staff);
  return safeParse(raw, initialStaff);
}

export function setStaff(staffList) {
  localStorage.setItem(STORAGE_KEYS.staff, JSON.stringify(staffList ?? []));
}

export function addStaff(staffMember) {
  const list = getStaff();
  const next = [
    ...list,
    {
      id: getNextId(list),
      assignedClasses: [],
      schedule: '',
      ...staffMember,
    },
  ];
  setStaff(next);
  return next;
}

export function assignClassToStaff(staffId, classItem) {
  const list = getStaff();
  const next = list.map((s) => {
    if (s.id !== staffId) return s;
    return {
      ...s,
      assignedClasses: [...(s.assignedClasses ?? []), classItem],
    };
  });
  setStaff(next);
  return next;
}

export function getBroadcasts() {
  ensureSeeded();
  const raw = localStorage.getItem(STORAGE_KEYS.broadcasts);
  return safeParse(raw, []);
}

export function addBroadcast(entry) {
  const list = getBroadcasts();
  const next = [
    {
      id: getNextId(list),
      title: entry.title || 'Announcement',
      message: entry.message || '',
      author: entry.author || 'Admin',
      audience: entry.audience || 'All',
      timestamp: entry.timestamp || entry.createdAt || new Date().toISOString(),
    },
    ...list.slice(0, 99), // cap length to keep localStorage small
  ];
  localStorage.setItem(STORAGE_KEYS.broadcasts, JSON.stringify(next));
  return next;
}


export function deleteBroadcast(id) {
  const list = getBroadcasts();
  const next = list.filter(b => b.id !== id);
  localStorage.setItem(STORAGE_KEYS.broadcasts, JSON.stringify(next));
  return next;
}

export function assignMentorToStudents(studentIds, mentorId) {
  const allStudents = getStudents();
  // We need to iterate over all years and update the matching students
  const nextStudents = { ...allStudents };

  Object.keys(nextStudents).forEach(yearKey => {
    nextStudents[yearKey] = nextStudents[yearKey].map(student => {
      if (studentIds.includes(student.id)) {
        return { ...student, mentorId: mentorId };
      }
      return student;
    });
  });

  setStudents(nextStudents);
  return nextStudents;
}

export function checkEmailExists(email) {
  const staff = getStaff();
  if (staff.some(s => s.email === email)) return true;

  const students = getStudents();
  const allStudents = [
    ...(students.firstYear || []),
    ...(students.secondYear || []),
    ...(students.thirdYear || []),
    ...(students.finalYear || [])
  ];

  return allStudents.some(s => s.email === email);
}

