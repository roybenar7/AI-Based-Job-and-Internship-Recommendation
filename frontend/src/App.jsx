import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import ThemeToggle from './components/common/ThemeToggle.jsx';
import Layout from './components/layout/Layout.jsx';
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Register from './pages/Register.jsx';
import ForgotPassword from './pages/ForgotPassword.jsx';
import Profile from './pages/Profile.jsx';
import Settings from './pages/Settings.jsx';
import Internships from './pages/Internships.jsx';
import Jobs from './pages/Jobs.jsx';
import Recommendations from './pages/Recommendations.jsx';
import Applications from './pages/Applications.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      {/* Sign-in pages have no navbar, so the toggle floats */}
      <Route element={<><Outlet /><ThemeToggle className="floating" /></>}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
      </Route>
      {/* Pages inside Layout get the sidebar and navbar */}
      <Route element={<Layout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/internships" element={<Internships />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/recommendations" element={<Recommendations />} />
        <Route path="/applications" element={<Applications />} />
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
