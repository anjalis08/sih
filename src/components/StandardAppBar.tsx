import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { TextSizeMode } from '../types';

interface StandardAppBarProps {
  title: string;
  onBack?: () => void;
  showBack?: boolean;
  actions?: React.ReactNode;
  textSizeMode: TextSizeMode;
}

export const StandardAppBar: React.FC<StandardAppBarProps> = ({
  title,
  onBack,
  showBack = true,
  actions,
  textSizeMode
}) => {
  const isLarge = textSizeMode === 'large';

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-neutral-200 px-3 py-2.5 flex items-center justify-between shadow-xs">
      <div className="flex items-center min-w-[70px]">
        {showBack && (
          <button
            onClick={onBack}
            className="flex items-center gap-1 text-amber-600 hover:text-amber-700 font-semibold transition-colors py-1 px-1.5 -ml-1 rounded-md"
            aria-label="Go back"
          >
            <ArrowLeft className={isLarge ? "w-5 h-5" : "w-4 h-4"} />
            <span className={isLarge ? "text-sm" : "text-xs"}>Back</span>
          </button>
        )}
      </div>

      <h1 className={`font-bold text-neutral-900 text-center truncate px-2 ${isLarge ? 'text-lg' : 'text-base'}`}>
        {title}
      </h1>

      <div className="flex items-center justify-end min-w-[70px]">
        {actions}
      </div>
    </header>
  );
};
