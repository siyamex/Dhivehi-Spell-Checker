import React from 'react';
import { Sparkles, Languages } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-teal-600 p-2 rounded-lg">
            <Languages className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">Bas <span className="text-teal-600">Checker</span></h1>
            <p className="text-xs text-slate-500 font-medium">AI-Powered Dhivehi Editor</p>
          </div>
        </div>
        
        <div className="hidden sm:flex items-center space-x-1 text-sm text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full border border-slate-200">
          <Sparkles className="w-4 h-4 text-amber-500 mr-1" />
          <span>Powered by Gemini 3</span>
        </div>
      </div>
    </header>
  );
};

export default Header;