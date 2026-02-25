import { useState } from 'react';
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

  const saveNote = (title: string, htmlContent: string) => {
    setActiveIdeas([{ title: title || 'Untitled Note', content: htmlContent, id: Date.now() }, ...activeIdeas]);
    setIsEditingNote(false);
  };

  const removeIdea = (id: number) => {
    setActiveIdeas(activeIdeas.filter(idea => idea.id !== id));
  };

  const handleShare = (idea: IdeaNote) => {
    // Navigate or trigger share action natively if supported
    if (navigator.share) {
      navigator.share({
        title: idea.title,
        text: 'Check out this idea from Vibe Collab AI',
        url: window.location.href, // Dummy URL for now
      }).catch(console.error);
    } else {
      alert(`Link to "${idea.title}" copied to clipboard! (Simulation)`);
    }
  };

  const filteredIdeas = activeIdeas.filter(idea => 
    idea.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    idea.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="dashboard-container">
      <header className="page-header glass-panel">
        <h1 className="headline-medium">The Spark <Sparkles className="inline-icon" size={24} /></h1>
        <p className="body-medium text-muted">Capture raw ideas instantly</p>
      </header>

      {!isEditingNote && (
        <div className="search-container glass-panel">
          <Search size={20} className="search-icon text-muted" />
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

        {!isEditingNote && activeIdeas.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon-wrap glass-panel-elevated">
              <Sparkles size={48} className="text-muted" />
            </div>
            <h3 className="title-medium">No active ideas</h3>
            <p className="body-small text-muted">Tap the + button to start a new rich note.</p>
          </div>
        ) : !isEditingNote && filteredIdeas.length === 0 ? (
          <div className="empty-state">
            <h3 className="title-medium">No results found</h3>
            <p className="body-small text-muted">Try adjusting your search query.</p>
          </div>
        ) : !isEditingNote && (
          <div className="idea-list">
            {filteredIdeas.map((idea) => (
              <div key={idea.id} className="idea-card glass-panel-elevated">
                <div className="idea-card-header">
                  <h3 className="title-large">{idea.title}</h3>
                  <div className="header-actions">
                    <button className="icon-btn" onClick={() => handleShare(idea)} title="Share Note">
                      <Share2 size={18} />
                    </button>
                    <button className="icon-btn delete-btn" onClick={() => removeIdea(idea.id)} title="Delete Note">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
                <div className="idea-html-content body-large" dangerouslySetInnerHTML={{ __html: idea.content }} />
                <div className="idea-actions">
                  <span className="badge">Draft</span>
                  <button className="generate-btn body-small font-semibold">
                    Generate Hooks <Sparkles size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {!isEditingNote && (
        <button 
          className="fab glass-panel-elevated bg-primary"
          onClick={() => setIsEditingNote(true)}
        >
          <Plus size={28} />
        </button>
      )}
    </div>
  );
}
