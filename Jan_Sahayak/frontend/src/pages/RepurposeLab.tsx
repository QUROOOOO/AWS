import { useState } from 'react';
import { Play, Pause, Scissors, UploadCloud, CheckCircle2, ChevronRight, Video as VideoIcon } from 'lucide-react';
import './RepurposeLab.css';

export default function RepurposeLab() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleGenerate = () => {
    setIsProcessing(true);
    setProgress(0);

    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          setIsProcessing(false);
          setIsComplete(true);
          return 100;
        }
        return p + 10;
      });
    }, 400); // 4 second simulation
  };

  return (
    <div className="repurpose-container">
      <header className="page-header glass-panel">
        <h1 className="headline-medium">Repurpose Lab</h1>
        <p className="body-medium text-muted">1 to Many Content Engine</p>
      </header>

      <div className="lab-content">
        {!isComplete ? (
          <>
            <div className="video-preview glass-panel-elevated">
              <div className="video-placeholder">
                <VideoIcon size={48} className="text-muted" opacity={0.5} />
                <button 
                  className="play-btn"
                  onClick={() => setIsPlaying(!isPlaying)}
                >
                  {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
                </button>
              </div>
              <div className="video-info">
                <h3 className="title-medium">master_vlog_final.mp4</h3>
                <span className="body-small text-muted">05:24 • 1080p</span>
              </div>
            </div>

            <div className="conversion-settings glass-panel">
               <h4 className="title-medium">Target Platforms</h4>
               <div className="platform-tags">
                 <span className="platform-tag active">Instagram Reels</span>
                 <span className="platform-tag active">YouTube Shorts</span>
                 <span className="platform-tag active">Moj (Regional)</span>
               </div>
               
               <h4 className="title-medium mt-16">Auto-Elements</h4>
               <div className="element-toggles">
                 <label className="toggle-label">
                   <input type="checkbox" defaultChecked />
                   <span className="toggle-text">Dynamic Captions (Kannada)</span>
                 </label>
                 <label className="toggle-label">
                   <input type="checkbox" defaultChecked />
                   <span className="toggle-text">A/B Testing Hooks</span>
                 </label>
               </div>
            </div>

            <div className="action-area">
              {!isProcessing ? (
                <button className="massive-btn bg-primary glass-panel-elevated" onClick={handleGenerate}>
                  <div className="btn-content">
                    <Scissors size={28} />
                    <div className="btn-text">
                       <span className="headline-small">Generate Shorts & Reels</span>
                       <span className="body-small opacity-80">1-click AI Conversion</span>
                    </div>
                  </div>
                </button>
              ) : (
                <div className="processing-state glass-panel">
                  <h3 className="title-large text-primary">Slicing Video...</h3>
                  <div className="progress-bar-bg mt-8">
                    <div className="progress-bar-fill bg-primary" style={{ width: `${progress}%`, transition: 'width 0.4s ease' }}></div>
                  </div>
                  <p className="body-medium text-muted text-center mt-8">Identifying viral hooks & adding captions</p>
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="success-state">
            <div className="success-icon-wrap">
              <CheckCircle2 size={64} className="text-success" />
            </div>
            <h2 className="headline-medium text-center">Conversion Complete!</h2>
            <p className="body-large text-muted text-center">Generated 4 ready-to-post variants.</p>

            <div className="variants-list mt-24">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="variant-card glass-panel-elevated">
                  <div className="variant-thumb">
                    <VideoIcon size={24} className="text-muted" />
                  </div>
                  <div className="variant-details">
                    <h4 className="title-medium">Variant 0{i}</h4>
                    <p className="body-small text-muted">0:45 • Reel • Eng Subs</p>
                  </div>
                  <button className="download-btn">
                     <UploadCloud size={20} />
                  </button>
                </div>
              ))}
            </div>

            <button className="reset-btn mt-24" onClick={() => setIsComplete(false)}>
              Convert Another Video <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
