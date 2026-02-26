import { useState, useRef } from 'react';
import { Sparkles, Plus, Search, Share2, Trash2 } from 'lucide-react';
import RichNoteEditor from '../components/RichNoteEditor';
import './Dashboard.css';

interface IdeaNote {
  title: string;
  content: string;
  id: number;
}

export default function Dashboard() {
  const [activeIdeas, setActiveIdeas] = useState<IdeaNote[]>([]);
  const [isEditingNote, setIsEditingNote] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const textRef = useRef<HTMLHeadingElement>(null);
  const fabRef = useRef<HTMLButtonElement>(null);

  const saveNote = (title: string, htmlContent: string) => {
    setActiveIdeas([{ title: title || 'Untitled Note', content: htmlContent, id: Date.now() }, ...activeIdeas]);
    setIsEditingNote(false);
  };

  const removeIdea = (id: number) => {
    setActiveIdeas(activeIdeas.filter(idea => idea.id !== id));
  };

  const handleShare = (idea: IdeaNote) => {
    if (navigator.share) {
      navigator.share({
        title: idea.title,
        text: 'Check out this idea from Vibe Collab AI',
        url: window.location.href,
      }).catch(console.error);
    } else {
      alert(`Link to "${idea.title}" copied to clipboard!`);
    }
  };

  const filteredIdeas = activeIdeas.filter(idea => 
    idea.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    idea.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const hasNotes = activeIdeas.length > 0;

  return (
    <div className={`dashboard-container ${!hasNotes && !isEditingNote ? 'no-scroll' : ''}`}>
      <header className="page-header">
        <h1 className="page-title">
          The Spark <Sparkles className="inline-icon" size={28} />
        </h1>
        {hasNotes && <p className="body-medium text-muted">Your ideas, captured.</p>}
      </header>

      {!isEditingNote && hasNotes && (
        <div className="search-container">
          <Search size={18} className="search-icon text-muted" />
          <input 
            type="text" 
            className="search-input body-large"
            placeholder="Search notes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      )}

      <div className="ideas-feed">
        {isEditingNote && (
          <RichNoteEditor 
            onSave={saveNote} 
            onCancel={() => setIsEditingNote(false)} 
          />
        )}

        {!isEditingNote && !hasNotes ? (
          <div className="empty-state">
            <div className="empty-icon-wrap">
              <Sparkles size={32} className="text-muted" />
            </div>
            <h3 ref={textRef} className="headline-medium">The void awaits.</h3>
          </div>
        ) : !isEditingNote && filteredIdeas.length === 0 ? (
          <div className="empty-state">
            <h3 className="headline-medium">No matches.</h3>
            <p className="body-medium text-muted">Try a different search term.</p>
          </div>
        ) : !isEditingNote && (
          <div className="idea-list">
            {filteredIdeas.map((idea) => (
              <div key={idea.id} className="idea-card">
                <div className="idea-card-header">
                  <h3>{idea.title}</h3>
                  <div className="header-actions">
                    <button className="icon-btn" onClick={() => handleShare(idea)} title="Share Note">
                      <Share2 size={16} />
                    </button>
                    <button className="icon-btn delete-btn" onClick={() => removeIdea(idea.id)} title="Delete Note">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
                
                <div className="idea-html-content body-medium" dangerouslySetInnerHTML={{ __html: idea.content }} />
                
                <div className="idea-actions">
                  <span className="badge">DRAFT</span>
                  <button className="generate-btn">
                    HOOKS <Sparkles size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {!isEditingNote && (
        <button 
          ref={fabRef}
          className={`fab ${(!hasNotes && !isEditingNote) ? 'fab-intro-pulse' : ''}`}
          onClick={() => setIsEditingNote(true)}
        >
          <div className="fab-pulse-ring"></div>
          <Plus size={24} style={{ position: 'relative', zIndex: 2 }} />
        </button>
      )}
    </div>
  );
}
