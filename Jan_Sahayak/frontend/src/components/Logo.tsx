import { Sparkles, Activity } from 'lucide-react';
import './Logo.css';

export default function Logo() {
  return (
    <div className="logo-container">
      <div className="logo-icon-wrap">
        <Activity size={24} className="logo-icon primary-icon" />
        <Sparkles size={14} className="logo-icon secondary-icon" />
      </div>
      <span className="logo-text display-small">Vibe Collab AI</span>
    </div>
  );
}
