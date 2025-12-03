import React, { useState, useRef, useEffect } from 'react';
import { 
  Copy, 
  Trash2, 
  ClipboardPaste, 
  Type, 
  AlignRight, 
  FileText 
} from 'lucide-react';

interface TextEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
}

const TextEditor: React.FC<TextEditorProps> = ({ 
  value, 
  onChange, 
  placeholder,
  disabled 
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [stats, setStats] = useState({ chars: 0, words: 0 });

  useEffect(() => {
    const text = value.trim();
    // Dhivehi word counting can be approximate with simple space splitting
    const words = text ? text.split(/\s+/).length : 0;
    setStats({
      chars: text.length,
      words: words
    });
  }, [value]);

  const handleCopy = () => {
    navigator.clipboard.writeText(value);
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      const textarea = textareaRef.current;
      if (textarea) {
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const newValue = value.substring(0, start) + text + value.substring(end);
        onChange(newValue);
        
        // Restore focus
        setTimeout(() => {
          textarea.focus();
          textarea.selectionStart = textarea.selectionEnd = start + text.length;
        }, 0);
      } else {
        onChange(value + text);
      }
    } catch (err) {
      console.error('Failed to read clipboard', err);
      // Fallback: Just focus and let user paste manually if permission denied
      textareaRef.current?.focus();
    }
  };

  const handleClear = () => {
    if (value && window.confirm('Are you sure you want to clear the editor?')) {
      onChange('');
    }
  };

  return (
    <div className="flex flex-col bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden h-[500px] transition-all ring-offset-2 focus-within:ring-2 focus-within:ring-teal-500/20">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-slate-100 bg-white">
        <div className="flex items-center gap-1">
          <button 
            onClick={handleCopy}
            disabled={!value}
            className="p-2 text-slate-500 hover:text-teal-600 hover:bg-slate-50 hover:shadow-sm rounded-lg transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            title="Copy Text"
          >
            <Copy className="w-4 h-4" />
          </button>
          <button 
            onClick={handlePaste}
            disabled={disabled}
            className="p-2 text-slate-500 hover:text-teal-600 hover:bg-slate-50 hover:shadow-sm rounded-lg transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            title="Paste Text"
          >
            <ClipboardPaste className="w-4 h-4" />
          </button>
          <div className="w-px h-4 bg-slate-200 mx-2" />
           <button 
            onClick={handleClear}
            disabled={!value || disabled}
            className="p-2 text-slate-500 hover:text-red-600 hover:bg-red-50 hover:shadow-sm rounded-lg transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            title="Clear Editor"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
        
        <div className="flex items-center gap-2 text-xs font-medium text-slate-400 select-none">
           <span className="hidden sm:flex items-center gap-1.5 bg-slate-50 px-2 py-1 rounded-md border border-slate-100">
             <AlignRight className="w-3 h-3" /> Dhivehi Input
           </span>
        </div>
      </div>

      {/* Editor Area */}
      <div className="relative flex-grow flex flex-col bg-white">
        <textarea
          ref={textareaRef}
          dir="rtl"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          placeholder={placeholder}
          className={`flex-grow w-full p-6 resize-none focus:outline-none font-thaana text-2xl leading-loose text-slate-900 placeholder:text-slate-300 ${disabled ? 'bg-slate-50 text-slate-400 cursor-not-allowed' : 'bg-white'}`}
          spellCheck="false" 
        />
      </div>

      {/* Status Bar */}
      <div className="px-4 py-2 bg-white border-t border-slate-100 flex justify-between items-center text-xs text-slate-500 select-none">
        <div className="flex gap-4">
          <span className="flex items-center gap-1.5">
            <Type className="w-3 h-3 text-slate-400" /> 
            <span className="font-medium text-slate-600">{stats.chars}</span> characters
          </span>
          <span className="flex items-center gap-1.5">
            <FileText className="w-3 h-3 text-slate-400" /> 
            <span className="font-medium text-slate-600">{stats.words}</span> words
          </span>
        </div>
      </div>
    </div>
  );
};

export default TextEditor;