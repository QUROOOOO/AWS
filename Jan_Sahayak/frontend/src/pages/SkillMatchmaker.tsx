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
    bio: "Fast-paced cinematic vlogs and street food shorts. Let's make your content viral!",
    portfolio: "12 Projects",
    isLiked: false
  },
  {
    id: 2,
    name: "Ananya S.",
    role: "Scriptwriter",
    avatar: "AS",
    vibeMatch: 88,
    skills: ["Comedy Skits", "Hooks", "Regional"],
    bio: "High-retention scripts for comedy creators. Let's get those watch hours up.",
    portfolio: "45 Scripts",
    isLiked: false
  },
  {
    id: 3,
    name: "Rahul M.",
    role: "VFX Artist",
    avatar: "RM",
    vibeMatch: 72,
    skills: ["After Effects", "3D", "Color Grading"],
    bio: "Cinematic color grading and floating text for tech reviews.",
    portfolio: "8 Projects",
    isLiked: false
  },
  {
    id: 4,
    name: "Priya D.",
    role: "Thumbnail Designer",
    avatar: "PD",
    vibeMatch: 91,
    skills: ["Photoshop", "CTR Optimization", "Branding"],
    bio: "I design thumbnails that get clicks. 200+ creators trust me.",
    portfolio: "320 Thumbnails",
    isLiked: false
  },
  {
    id: 5,
    name: "Vikram J.",
    role: "Music Producer",
    avatar: "VJ",
    vibeMatch: 66,
    skills: ["Beats", "Sound Design", "Copyright-Free"],
    bio: "Original beats and sound effects for creators. No copyright issues.",
    portfolio: "80+ Tracks",
    isLiked: false
  },
  {
    id: 6,
    name: "Meera K.",
    role: "Social Media Manager",
    avatar: "MK",
    vibeMatch: 84,
    skills: ["Analytics", "Scheduling", "Growth"],
    bio: "Grew 15 creator accounts from 0 to 100K. Data-driven strategy.",
    portfolio: "15 Accounts",
    isLiked: false
  },
  {
    id: 7,
    name: "Arjun T.",
    role: "Motion Graphics",
    avatar: "AT",
    vibeMatch: 78,
    skills: ["After Effects", "Lottie", "Logo Animation"],
    bio: "Animated intros, outros, and lower thirds for professional channels.",
    portfolio: "55 Projects",
    isLiked: false
  }
];

export default function SkillMatchmaker() {
  const [profiles, setProfiles] = useState(MOCK_PROFILES);
  const [analyzingVibe, setAnalyzingVibe] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setAnalyzingVibe(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const toggleLike = (id: number) => {
    setProfiles(profiles.map(p => p.id === id ? { ...p, isLiked: !p.isLiked } : p));
  };

  return (
    <div className="matchmaker-container">
      <header className="page-header">
        <h1 className="page-title">Collab Finder</h1>
        <p className="body-small text-muted">Semantic AI team building.</p>
      </header>

      {analyzingVibe ? (
        <div className="vibe-loader">
          <div className="radar-spinner"></div>
          <p className="body-large text-primary">Scanning for matches...</p>
          <p className="body-small text-muted">Analyzing your content profile</p>
        </div>
      ) : (
        <div className="profiles-feed">
          <div className="feed-controls">
            <span className="body-small font-semibold text-muted" style={{ letterSpacing: '0.08em', textTransform: 'uppercase' }}>Recommended</span>
          </div>

          <div className="profiles-list">
            {profiles.map(profile => (
              <div key={profile.id} className="profile-card">
                <div className="profile-header">
                  <div className="avatar-wrapper">
                    <div className="avatar">{profile.avatar}</div>
                  </div>
                  <div className="profile-info">
                    <h3>{profile.name}</h3>
                    <p className="body-small text-primary font-semibold">{profile.role}</p>
                  </div>
                  <button className="connect-btn" title="Message">
                    <MessageCircle size={18} />
                  </button>
                </div>

                <div className="vibe-match-section">
                  <div className="vibe-match-header">
                    <span className="body-small font-semibold">Vibe Match</span>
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
                    <div className="perfect-match-badge">
                      <Star size={12} /> Recommended
                    </div>
                  )}
                </div>

                <div className="skills-container">
                  {profile.skills.map((skill, idx) => (
                    <span key={idx} className="skill-tag">{skill}</span>
                  ))}
                </div>

                <p className="bio-text">"{profile.bio}"</p>

                <div className="profile-footer">
                  <span className="body-small text-muted" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Check size={14} className="text-primary"/> {profile.portfolio}
                  </span>
                  <div className="action-buttons">
                    <button className="icon-btn text-muted"><Share2 size={18} /></button>
                    <button 
                      className={`icon-btn ${profile.isLiked ? 'text-primary' : 'text-muted'}`}
                      onClick={() => toggleLike(profile.id)}
                    >
                      <Heart size={18} fill={profile.isLiked ? 'currentColor' : 'none'} />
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
