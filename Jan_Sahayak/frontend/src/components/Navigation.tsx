import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { Sparkles, Database, Users, Video, DollarSign, Sun, Moon } from 'lucide-react';
import Logo from './Logo';
import './Navigation.css';

export default function Navigation() {
  const navItems = [
    { path: '/dashboard', icon: Sparkles, label: 'Spark' },
    { path: '/vault', icon: Database, label: 'Vault' },
    { path: '/matchmaker', icon: Users, label: 'Match' },
    { path: '/repurpose', icon: Video, label: 'Lab' },
    { path: '/monetization', icon: DollarSign, label: 'Earn' },
  ];

  const [theme, setTheme] = useState(
    localStorage.getItem('theme') || 
    (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark')
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <nav className="bottom-nav glass-panel">
      <div className="nav-logo-area">
         <Logo />
      </div>
      {navItems.map((item) => (
        <NavLink 
          key={item.path}
          to={item.path} 
          className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
        >
          <div className="nav-icon-container">
            <item.icon size={24} className="nav-icon" />
          </div>
          <span className="nav-label body-small">{item.label}</span>
        </NavLink>
      ))}
      <div className="theme-toggle-container">
        <button className="theme-toggle-btn" onClick={toggleTheme} title="Toggle Theme">
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </div>
    </nav>
  );
}
