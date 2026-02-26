import { useState, useRef } from 'react';
import { Play, Pause, Scissors, UploadCloud, CheckCircle2, ChevronRight, Video as VideoIcon, Upload, X } from 'lucide-react';
import './RepurposeLab.css';

export default function RepurposeLab() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [progress, setProgress] = useState(0);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isDragActive, setIsDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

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
    }, 400);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setUploadedFile(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('video/')) {
      setUploadedFile(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragActive(true);
  };

  const handleDragLeave = () => setIsDragActive(false);

  const removeFile = () => {
    setUploadedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div className="repurpose-container">
      <header className="page-header">
        <h1 className="page-title">Repurpose Lab</h1>
        <p className="body-medium text-muted">1-to-many content engine.</p>
      </header>

      <div className="lab-content">
        {!isComplete ? (
          <>
            {/* Upload Area */}
            {!uploadedFile ? (
              <div 
                className={`upload-dropzone ${isDragActive ? 'drag-active' : ''}`}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onClick={() => fileInputRef.current?.click()}
              >
                <input 
                  ref={fileInputRef}
                  type="file" 
                  accept="video/*" 
                  hidden 
                  onChange={handleFileSelect}
                />
                <Upload size={32} className="upload-icon" />
                <h3 className="title-medium">Upload your video</h3>
                <p className="body-small text-muted">Drag & drop or click to browse</p>
                <p className="body-small text-muted">MP4, MOV, AVI • Max 500MB</p>
              </div>
            ) : (
              <div className="video-preview">
                <div className="video-placeholder">
                  <VideoIcon size={36} className="text-muted" />
                  <button className="play-btn" onClick={() => setIsPlaying(!isPlaying)}>
                    {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
                  </button>
                </div>
                <div className="video-info">
                  <div className="video-info-text">
                    <h3 className="title-medium">{uploadedFile.name}</h3>
                    <span className="body-small text-muted">{formatFileSize(uploadedFile.size)}</span>
                  </div>
                  <button className="remove-file-btn" onClick={removeFile} title="Remove file">
                    <X size={16} />
                  </button>
                </div>
              </div>
            )}

            <div className="conversion-settings">
               <h4 className="title-small" style={{ textTransform: 'uppercase', letterSpacing: '0.05em' }}>Platforms</h4>
               <div className="platform-tags">
                 <span className="platform-tag active">Reels</span>
                 <span className="platform-tag active">Shorts</span>
               </div>
               
               <h4 className="title-small" style={{ textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: 'var(--space-16)' }}>Auto-Elements</h4>
               <div className="element-toggles">
                 <label className="toggle-label">
                   <input type="checkbox" defaultChecked />
                   <span className="toggle-text body-medium">Dynamic Captions</span>
                 </label>
                 <label className="toggle-label">
                   <input type="checkbox" defaultChecked />
                   <span className="toggle-text body-medium">A/B Testing Hooks</span>
                 </label>
               </div>
            </div>

            <div className="action-area">
              {!isProcessing ? (
                <button 
                  className="massive-btn" 
                  onClick={handleGenerate}
                  disabled={!uploadedFile}
                >
                  <Scissors size={22} />
                  <span>Generate Shorts</span>
                </button>
              ) : (
                <div className="processing-state">
                  <h3 className="title-large text-primary">Slicing Video...</h3>
                  <div className="progress-bar-bg" style={{ marginTop: 'var(--space-12)' }}>
                    <div className="progress-bar-fill bg-primary" style={{ width: `${progress}%` }}></div>
                  </div>
                  <p className="body-small text-muted" style={{ textAlign: 'center', marginTop: 'var(--space-8)' }}>Identifying hooks & adding captions</p>
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="success-state">
            <div className="success-icon-wrap">
              <CheckCircle2 size={48} className="text-success" />
            </div>
            <h2 className="headline-medium">Done!</h2>
            <p className="body-medium text-muted">4 ready-to-post variants generated.</p>

            <div className="variants-list">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="variant-card">
                  <div className="variant-thumb">
                    <VideoIcon size={20} className="text-muted" />
                  </div>
                  <div className="variant-details">
                    <h4 className="title-small">Variant 0{i}</h4>
                    <p className="body-small text-muted">0:45 • Reel</p>
                  </div>
                  <button className="download-btn">
                     <UploadCloud size={16} />
                  </button>
                </div>
              ))}
            </div>

            <button className="reset-btn" onClick={() => { setIsComplete(false); setUploadedFile(null); }}>
              Convert Another <ChevronRight size={14} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
