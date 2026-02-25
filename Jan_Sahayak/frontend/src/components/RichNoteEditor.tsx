import React, { useRef, useState } from 'react';
import { Bold, Italic, Underline, Heading1, Image as ImageIcon, Check } from 'lucide-react';
import './RichNoteEditor.css';

interface RichNoteEditorProps {
  onSave: (title: string, htmlContent: string) => void;
  onCancel: () => void;
}

export default function RichNoteEditor({ onSave, onCancel }: RichNoteEditorProps) {
  const [title, setTitle] = useState('');
  const editorRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [hasContent, setHasContent] = useState(false);

  const execCommand = (command: string, value: string | undefined = undefined) => {
    document.execCommand(command, false, value);
    editorRef.current?.focus();
    checkContent();
  };

  const handleFormat = (e: React.MouseEvent, command: string, value?: string) => {
    e.preventDefault();
    
    // Custom H1 Toggle Logic
    if (command === 'formatBlock' && value === 'H1') {
      const selection = window.getSelection();
      let isHeading = false;
      if (selection && selection.rangeCount > 0) {
        let node: Node | null = selection.getRangeAt(0).commonAncestorContainer;
        while (node && node.nodeName !== 'DIV' && node !== editorRef.current) {
          if (node.nodeName === 'H1') {
            isHeading = true;
            break;
          }
          node = node.parentNode;
        }
      }
      if (isHeading) {
        execCommand('formatBlock', 'div');
        return;
      }
    }
    
    execCommand(command, value);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64Str = event.target?.result as string;
        execCommand('insertImage', base64Str);
      };
      reader.readAsDataURL(file);
    }
  };

  const checkContent = () => {
    if (editorRef.current) {
      const text = editorRef.current.innerText.trim();
      const html = editorRef.current.innerHTML.trim();
      setHasContent(text.length > 0 || html.includes('<img'));
    }
  };

  const handleSave = () => {
    if (editorRef.current && (hasContent || title.trim() !== '')) {
      onSave(title.trim(), editorRef.current.innerHTML);
    }
  };

  return (
    <div className="rich-editor-container glass-panel-elevated">
      <div className="editor-toolbar">
        <button onMouseDown={(e) => handleFormat(e, 'bold')} className="toolbar-btn" title="Bold">
          <Bold size={18} />
        </button>
        <button onMouseDown={(e) => handleFormat(e, 'italic')} className="toolbar-btn" title="Italic">
          <Italic size={18} />
        </button>
        <button onMouseDown={(e) => handleFormat(e, 'underline')} className="toolbar-btn" title="Underline">
          <Underline size={18} />
        </button>
        <div className="toolbar-divider"></div>
        <button onMouseDown={(e) => handleFormat(e, 'formatBlock', 'H1')} className="toolbar-btn" title="Heading 1">
          <Heading1 size={18} />
        </button>
        <div className="toolbar-divider"></div>
        <button className="toolbar-btn" title="Add Image" onClick={() => fileInputRef.current?.click()}>
          <ImageIcon size={18} />
        </button>
        <input 
          type="file" 
          ref={fileInputRef} 
          style={{ display: 'none' }} 
          accept="image/*" 
          onChange={handleImageUpload}
        />
      </div>

      <div className="editor-title-container">
        <input 
          type="text" 
          className="editor-title-input headline-medium" 
          placeholder="Note Title" 
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div 
        className="editor-content body-large"
        contentEditable
        ref={editorRef}
        onInput={checkContent}
        data-placeholder="Start typing your vivid idea here..."
      />

      <div className="editor-footer">
        <button className="cancel-btn body-medium" onClick={onCancel}>Cancel</button>
        <button 
          className="save-note-btn body-medium" 
          onClick={handleSave}
          disabled={!hasContent && title.trim() === ''}
        >
          <Check size={18} /> Save Note
        </button>
      </div>
    </div>
  );
}
