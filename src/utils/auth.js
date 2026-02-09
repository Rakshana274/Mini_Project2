// Authentication utilities for frontend-only app

// Get registered users from localStorage
const getRegisteredUsers = () => {
  const users = localStorage.getItem('sidss_registered_users');
  return users ? JSON.parse(users) : {};
};

// Save registered users to localStorage
const saveRegisteredUsers = (users) => {
  localStorage.setItem('sidss_registered_users', JSON.stringify(users));
};

// Initialize with default demo users if not exists
const initializeDefaultUsers = () => {
  const users = getRegisteredUsers();
  if (Object.keys(users).length === 0) {
    const defaultUsers = {
      'admin@institution.edu': {
        email: 'admin@institution.edu',
        password: 'admin123',
        name: 'Admin User',
        role: 'Admin'
      },
      'staff@institution.edu': {
        email: 'staff@institution.edu',
        password: 'staff123',
        name: 'Staff Member',
        role: 'Staff'
      },
      'management@institution.edu': {
        email: 'management@institution.edu',
        password: 'management123',
        name: 'Management User',
        role: 'Management'
      }
    };
    saveRegisteredUsers(defaultUsers);
  }
};

// Initialize on first load
initializeDefaultUsers();

export const registerUser = (email, password, role) => {
  const users = getRegisteredUsers();

  // Check if email already exists
  if (users[email]) {
    return { valid: false, error: 'This email is already registered' };
  }

  // Validate password length
  if (password.length < 6) {
    return { valid: false, error: 'Password must be at least 6 characters' };
  }

  // Create user object
  const newUser = {
    email,
    password,
    name: email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
    role
  };

  // Save to localStorage
  users[email] = newUser;
  saveRegisteredUsers(users);

  return { valid: true, user: newUser };
};

export const validateLogin = (email, password, role) => {
  const users = getRegisteredUsers();
  const user = users[email];

  if (!user) {
    return { valid: false, error: 'This email ID is not registered' };
  }

  if (user.role !== role) {
    return { valid: false, error: 'Role does not match registered account' };
  }

  if (user.password !== password) {
    return { valid: false, error: 'Invalid email or password' };
  }

  return { valid: true, user };
};

export const setUserSession = (user) => {
  localStorage.setItem('sidss_user', JSON.stringify(user));
};

export const getUserSession = () => {
  const user = localStorage.getItem('sidss_user');
  return user ? JSON.parse(user) : null;
};

export const clearUserSession = () => {
  localStorage.removeItem('sidss_user');
};
