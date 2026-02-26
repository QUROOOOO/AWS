import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import ResearchVault from './pages/ResearchVault';
import SkillMatchmaker from './pages/SkillMatchmaker';
import RepurposeLab from './pages/RepurposeLab';
import Monetization from './pages/Monetization';
import Navigation from './components/Navigation';
import CustomCursor from './components/CustomCursor';
import './App.css';

function AppRoutes() {
  const location = useLocation();
  const isAuth = location.pathname === '/auth' || location.pathname === '/';

  return (
    <div className="app-container">
      <main className={isAuth ? 'auth-main-wrapper' : 'main-content'}>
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
  );
}

function App() {
  return (
    <Router>
      <CustomCursor />
      <AppRoutes />
    </Router>
  );
}

export default App;
