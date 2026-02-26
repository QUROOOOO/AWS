import { useState } from 'react';
import { Search, TrendingUp, Sparkles, Filter, ChevronRight } from 'lucide-react';
import './ResearchVault.css';

// Mock Data
const TRENDS_DATA = [
  {
    id: 1,
    category: "Kannada Folk",
    title: "Regional Hits Revival",
    hooks: ["Wait, you haven't heard this 90s classic remixed?", "Bangaloreans, this song is for you..."],
    matchScore: 92,
    isAIGenerated: true,
  },
  {
    id: 2,
    category: "IPL Fever",
    title: "RCB Fan Reactions",
    hooks: ["Every RCB fan after that last over...", "Ee sala cup namde or not? Let's talk..."],
    matchScore: 88,
    isAIGenerated: true,
  },
  {
    id: 3,
    category: "Street Food",
    title: "Hidden Dosa Spots",
    hooks: ["The best dosa in BLR isn't where you think it is.", "I tried the 100-rupee challenge in VV Puram."],
    matchScore: 75,
    isAIGenerated: false,
  }
];

export default function ResearchVault() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = ["All", "Kannada", "Hindi", "Tamil"];

  const filteredTrends = TRENDS_DATA.filter(trend => 
    trend.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    trend.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="vault-container">
      <header className="page-header">
        <h1 className="page-title">Smart Vault</h1>
        <p className="body-large text-muted" style={{ marginTop: 'var(--space-8)' }}>AI-driven trend analysis & viral hooks.</p>
        
        <div className="search-bar">
          <Search size={22} className="text-muted" />
          <input 
            type="text" 
            placeholder="Search trends, niches..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input title-large"
          />
        </div>

        <div className="filter-chips">
          {filters.map(filter => (
             <button 
               key={filter}
               className={`chip ${activeFilter === filter ? 'active' : ''}`}
               onClick={() => setActiveFilter(filter)}
             >
               {filter}
             </button>
          ))}
          <button className="chip filter-btn">
             <Filter size={18} />
          </button>
        </div>
      </header>

      <div className="trends-feed">
        <div className="section-title">
          <h2 className="headline-medium" style={{ fontFamily: 'var(--font-family-display)', fontWeight: 700 }}>Live Radar</h2>
          <TrendingUp size={24} className="text-primary" />
        </div>

        <div className="trends-list">
          {filteredTrends.map(trend => (
            <div key={trend.id} className="trend-card">
              <div className="trend-header">
                <span className="badge category-badge">{trend.category}</span>
                <span className={`match-score ${trend.matchScore > 90 ? 'high' : ''}`}>
                  {trend.matchScore}% Match
                </span>
              </div>
              
              <h3>{trend.title}</h3>
              
              <div className="hooks-container">
                <div className="hooks-header">
                  <span className="title-small text-muted" style={{ textTransform: 'uppercase' }}>Suggested Hooks</span>
                  {trend.isAIGenerated && (
                    <span className="ai-indicator body-small">
                      <Sparkles size={14} /> AI Gen
                    </span>
                  )}
                </div>
                
                <ul className="hooks-list">
                  {trend.hooks.map((hook, idx) => (
                    <li key={idx} className="hook-item body-medium">"{hook}"</li>
                  ))}
                </ul>
              </div>

              <button className="action-row text-primary">
                <span className="button-text font-semibold">Integrate Trend</span>
                <ChevronRight size={18} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
