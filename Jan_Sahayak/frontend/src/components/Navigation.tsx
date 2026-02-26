import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { Zap, Database, Users, Repeat, DollarSign, Sun, Moon } from 'lucide-react';
import './Navigation.css';

export default function Navigation() {
  const navItems = [
    { path: '/dashboard', icon: Zap, label: 'Spark' },
    { path: '/vault', icon: Database, label: 'Vault' },
    { path: '/matchmaker', icon: Users, label: 'Match' },
    { path: '/repurpose', icon: Repeat, label: 'Lab' },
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
    <nav className="n-nav">
      {/* Mobile: Bottom bar */}
      <div className="n-nav-items">
        {navItems.map((item) => (
          <NavLink 
            key={item.path}
            to={item.path} 
            className={({ isActive }) => `n-nav-item ${isActive ? 'active' : ''}`}
            title={item.label}
          >
            <item.icon size={20} strokeWidth={1.5} />
            <span className="n-nav-label">{item.label}</span>
            {/* Nothing-style red active dot */}
          </NavLink>
        ))}
      </div>
      <button className="n-theme-toggle" onClick={toggleTheme} title="Toggle Theme">
        {theme === 'dark' ? <Sun size={16} strokeWidth={1.5} /> : <Moon size={16} strokeWidth={1.5} />}
      </button>
    </nav>
  );
}
