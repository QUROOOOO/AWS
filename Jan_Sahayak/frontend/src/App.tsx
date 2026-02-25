import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import ResearchVault from './pages/ResearchVault';
import SkillMatchmaker from './pages/SkillMatchmaker';
import RepurposeLab from './pages/RepurposeLab';
import Monetization from './pages/Monetization';
import Navigation from './components/Navigation';
import './App.css';

function App() {
  return (
    <Router>
      <div className="ambient-background">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
      </div>
      <div className="app-container">
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Navigate to="/auth" />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/dashboard" element={<><Dashboard /><Navigation /></>} />
            <Route path="/vault" element={<><ResearchVault /><Navigation /></>} />
            <Route path="/matchmaker" element={<><SkillMatchmaker /><Navigation /></>} />
            <Route path="/repurpose" element={<><RepurposeLab /><Navigation /></>} />
            <Route path="/monetization" element={<><Monetization /><Navigation /></>} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
