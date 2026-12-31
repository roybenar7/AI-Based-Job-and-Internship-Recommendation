import { useState } from 'react';
import { NavLink, Link, Outlet } from 'react-router-dom';
import { Compass, LayoutDashboard, User, GraduationCap, Briefcase, Sparkles, FileText, Settings, LogOut, Menu, X } from 'lucide-react';
import ThemeToggle from '../common/ThemeToggle.jsx';
import { student } from '../../data/sampleStudents.js';

const links = [
  { to: '/dashboard', label: 'Dashboard', Icon: LayoutDashboard },
  { to: '/profile', label: 'Profile', Icon: User },
  { to: '/internships', label: 'Internships', Icon: GraduationCap },
  { to: '/jobs', label: 'Jobs', Icon: Briefcase },
  { to: '/recommendations', label: 'Recommendations', Icon: Sparkles },
  { to: '/applications', label: 'My applications', Icon: FileText },
  { to: '/settings', label: 'Settings', Icon: Settings },
];

export default function Layout() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <div className="shell">
      <aside className={open ? 'sidebar open' : 'sidebar'}>
        <div className="brand">
          <Compass /> Career Compass
          <button className="icon-btn menu-only" onClick={close} aria-label="Close menu"><X /></button>
        </div>
        <nav>
          {links.map(({ to, label, Icon }) => (
            <NavLink key={to} to={to} onClick={close}><Icon size={19} /> {label}</NavLink>
          ))}
        </nav>
        <Link className="logout" to="/login"><LogOut size={19} /> Log out</Link>
      </aside>
      {open && <div className="overlay" onClick={close} />}
      <div className="content">
        <header className="navbar">
          <button className="icon-btn menu-only" onClick={() => setOpen(true)} aria-label="Open menu"><Menu /></button>
          <span>Student career portal</span>
          <ThemeToggle />
          <Link to="/profile" className="avatar" aria-label="Your profile">{student.name[0]}</Link>
        </header>
        <main><Outlet /></main>
      </div>
    </div>
  );
}
