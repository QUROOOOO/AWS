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
      <header className="page-header glass-panel">
        <h1 className="headline-medium">Smart Vault</h1>
        <p className="body-medium text-muted">AI Trend Analysis & Hooks</p>
        
        <div className="search-bar">
          <Search size={20} className="text-muted" />
          <input 
            type="text" 
            placeholder="Search trends, niches..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input body-large"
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
             <Filter size={16} />
          </button>
        </div>
      </header>

      <div className="trends-feed">
        <div className="section-title">
          <TrendingUp size={20} className="text-primary" />
          <h2 className="title-large">Live Regional Trends</h2>
        </div>

        <div className="trends-list">
          {filteredTrends.map(trend => (
            <div key={trend.id} className="trend-card glass-panel-elevated">
              <div className="trend-header">
                <span className="badge category-badge">{trend.category}</span>
                <span className={`match-score ${trend.matchScore > 90 ? 'high' : ''}`}>
                  {trend.matchScore}% Match
                </span>
              </div>
              
              <h3 className="title-medium">{trend.title}</h3>
              
              <div className="hooks-container">
                <div className="hooks-header">
                  <span className="body-small text-muted">Suggested Hooks</span>
                  {trend.isAIGenerated && (
                    <span className="ai-indicator body-small">
                      <Sparkles size={12} /> AI Gen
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
                <span className="button-text font-semibold">Use this Trend</span>
                <ChevronRight size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
