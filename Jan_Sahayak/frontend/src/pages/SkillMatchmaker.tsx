import { useState, useEffect } from 'react';
import { Star, MessageCircle, Heart, Share2, Check } from 'lucide-react';
import './SkillMatchmaker.css';

const MOCK_PROFILES = [
  {
    id: 1,
    name: "Karthik R.",
    role: "Video Editor",
    avatar: "KR",
    vibeMatch: 95,
    skills: ["Editing", "Transitions", "Premiere Pro"],
    bio: "Specializing in fast-paced cinematic vlogs and street food shorts. Let's make your content viral!",
    portfolio: "12 Projects Completed",
    isLiked: false
  },
  {
    id: 2,
    name: "Ananya S.",
    role: "Scriptwriter",
    avatar: "AS",
    vibeMatch: 88,
    skills: ["Comedy Skits", "Hooks", "Kannada/English"],
    bio: "I write high-retention scripts for comedy creators. Let's get those watch hours up.",
    portfolio: "45 Scripts Written",
    isLiked: false
  },
  {
    id: 3,
    name: "Rahul M.",
    role: "VFX Artist",
    avatar: "RM",
    vibeMatch: 72,
    skills: ["After Effects", "3D Elements", "Color Grading"],
    bio: "Cinematic color grading and 3D floating text elements for tech reviewers.",
    portfolio: "8 Projects Completed",
    isLiked: false
  }
];

export default function SkillMatchmaker() {
  const [profiles, setProfiles] = useState(MOCK_PROFILES);
  const [analyzingVibe, setAnalyzingVibe] = useState(true);

  // Simulate "Semantic AI Vibe-Check" loading state
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnalyzingVibe(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const toggleLike = (id: number) => {
    setProfiles(profiles.map(p => p.id === id ? { ...p, isLiked: !p.isLiked } : p));
  };

  return (
    <div className="matchmaker-container">
      <header className="page-header glass-panel">
        <h1 className="headline-medium">Collab Finder</h1>
        <p className="body-medium text-muted">Semantic AI Team Building</p>
      </header>

      {analyzingVibe ? (
        <div className="vibe-loader">
          <div className="radar-spinner"></div>
          <p className="body-large text-primary">Scanning for Vibe Matches...</p>
          <p className="body-small text-muted">Analyzing your content style</p>
        </div>
      ) : (
        <div className="profiles-feed">
          <div className="feed-controls">
            <span className="body-medium text-muted">Based on your recent aesthetic</span>
          </div>

          <div className="profiles-list">
            {profiles.map(profile => (
              <div key={profile.id} className="profile-card glass-panel-elevated">
                <div className="profile-header">
                  <div className="avatar-wrapper">
                    <div className="avatar title-large">{profile.avatar}</div>
                  </div>
                  <div className="profile-info">
                    <h3 className="title-large">{profile.name}</h3>
                    <p className="body-small text-primary font-semibold">{profile.role}</p>
                  </div>
                  <button className="connect-btn">
                     <MessageCircle size={20} />
                  </button>
                </div>

                <div className="vibe-match-section">
                  <div className="vibe-match-header">
                    <span className="body-medium font-semibold">Vibe Match</span>
                    <span className={`body-medium font-semibold ${profile.vibeMatch > 90 ? 'text-success' : 'text-primary'}`}>
                      {profile.vibeMatch}%
                    </span>
                  </div>
                  <div className="progress-bar-bg">
                    <div 
                      className={`progress-bar-fill ${profile.vibeMatch > 90 ? 'bg-success' : 'bg-primary'}`}
                      style={{ width: `${profile.vibeMatch}%` }}
                    ></div>
                  </div>
                  {profile.vibeMatch > 90 && (
                    <div className="perfect-match-badge body-small">
                      <Star size={12} className="inline-icon" /> Highly Recommended for your style
                    </div>
                  )}
                </div>

                <div className="skills-container">
                  {profile.skills.map((skill, idx) => (
                    <span key={idx} className="skill-tag body-small">
                      {skill}
                    </span>
                  ))}
                </div>

                <p className="body-medium bio-text">"{profile.bio}"</p>

                <div className="profile-footer">
                  <span className="body-small text-muted"><Check size={14} className="inline-icon"/> {profile.portfolio}</span>
                  <div className="action-buttons">
                    <button className="icon-btn text-muted"><Share2 size={20} /></button>
                    <button 
                      className={`icon-btn ${profile.isLiked ? 'text-primary' : 'text-muted'}`}
                      onClick={() => toggleLike(profile.id)}
                    >
                      <Heart size={20} fill={profile.isLiked ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
