# Smart Institutional Decision Support System (SIDSS) - Frontend

A modern, frontend-only web application for institutional decision-making with beautiful UI and sample data.

## 🎨 Features

- **Modern UI Design**: Gradient backgrounds, glassmorphism effects, smooth animations
- **Role-based Access**: Separate dashboards for Admin, Staff, and Management
- **Interactive Charts**: Bar charts, line charts, and pie charts using Recharts
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Sample Data**: Pre-loaded with realistic institutional data
- **No Backend Required**: Fully functional frontend-only application

## 🚀 Quick Start

### Installation

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

The application will open at `http://localhost:3000`

## 🔐 Login Credentials

### Admin
- **Email**: `admin@institution.edu`
- **Password**: `admin123`
- **Role**: Admin

### Staff
- **Email**: `staff@institution.edu`
- **Password**: `staff123`
- **Role**: Staff

### Management
- **Email**: `management@institution.edu`
- **Password**: `management123`
- **Role**: Management

## 📊 Dashboard Features

### Admin Dashboard
- View students by year (First, Second, Third, Final)
- Student details with GPA, attendance, and performance
- Academic statistics overview
- Click on year cards to view detailed student lists
- Click on individual students for detailed information

### Staff Dashboard
- View assigned classes
- Expandable class lists with student details
- Student performance metrics (GPA, Attendance)
- Final year students with placement status
- Company information for placed students

### Management Dashboard
- High-level analytics with summary cards
- Department-wise performance charts
- Year-wise student performance trends
- Placement statistics visualization
- Interactive charts and graphs

## 🛠️ Tech Stack

- **React 18** - UI Library
- **React Router** - Navigation
- **Tailwind CSS** - Styling
- **Recharts** - Data Visualization
- **React Hot Toast** - Notifications
- **Lucide React** - Icons
- **Vite** - Build Tool

## 📁 Project Structure

```
src/
├── components/        # Reusable components
│   ├── Navbar.jsx
│   └── ProtectedRoute.jsx
├── pages/            # Page components
│   ├── Login.jsx
│   ├── AdminDashboard.jsx
│   ├── StaffDashboard.jsx
│   └── ManagementDashboard.jsx
├── data/             # Sample data
│   └── sampleData.js
├── utils/            # Utility functions
│   └── auth.js
├── App.jsx           # Main app component
├── main.jsx          # Entry point
└── index.css         # Global styles
```

## 🎨 Design Features

- **Gradient Backgrounds**: Beautiful animated gradients
- **Glassmorphism**: Modern frosted glass effects
- **Smooth Animations**: Fade-in, slide-up transitions
- **Hover Effects**: Interactive card hover states
- **Responsive Layout**: Mobile-first design approach
- **Dark Theme**: Professional academic color scheme

## 📝 Notes

- This is a **frontend-only** application with sample data
- No backend or database connection required
- All data is stored in local state and localStorage
- Perfect for demonstrations and UI/UX showcases

## 🚀 Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## 📄 License

This project is for educational and demonstration purposes.

---

**Built with ❤️ for Smart Institutional Decision Support**
