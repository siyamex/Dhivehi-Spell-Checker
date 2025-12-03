import React from 'react';
import { Correction } from '../types';
import { ArrowRight, AlertCircle, Type, BookOpen } from 'lucide-react';

interface CorrectionCardProps {
  correction: Correction;
}

const CorrectionCard: React.FC<CorrectionCardProps> = ({ correction }) => {
  const getIcon = () => {
    switch (correction.type) {
      case 'grammar': return <BookOpen className="w-4 h-4 text-purple-500" />;
      case 'style': return <Type className="w-4 h-4 text-blue-500" />;
      default: return <AlertCircle className="w-4 h-4 text-red-500" />;
    }
  };

  const getBadgeColor = () => {
    switch (correction.type) {
      case 'grammar': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'style': return 'bg-blue-100 text-blue-700 border-blue-200';
      default: return 'bg-red-100 text-red-700 border-red-200';
    }
  };

  return (
    <div className="bg-white rounded-lg border border-slate-200 p-4 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-2">
        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border flex items-center gap-1.5 ${getBadgeColor()}`}>
          {getIcon()}
          {correction.type.toUpperCase()}
        </span>
      </div>
      
      <div className="flex items-center gap-3 mb-2 flex-wrap" dir="rtl">
        <span className="font-thaana text-2xl text-red-500 line-through decoration-red-300 decoration-2">{correction.original}</span>
        <ArrowRight className="w-4 h-4 text-slate-400 rotate-180" />
        <span className="font-thaana text-2xl text-teal-700 font-semibold bg-teal-50 px-2 py-0.5 rounded">{correction.correction}</span>
      </div>
      
      <p className="text-sm text-slate-600 border-t border-slate-100 pt-2 mt-2">
        {correction.explanation}
      </p>
    </div>
  );
};

export default CorrectionCard;