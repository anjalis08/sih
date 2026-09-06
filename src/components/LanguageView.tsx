import React, { useState } from 'react';
import { Search, Check, ArrowRight } from 'lucide-react';
import { INDIAN_LANGUAGES } from '../data/mockData';
import { LanguageOption, TextSizeMode } from '../types';
import { StandardAppBar } from './StandardAppBar';

interface LanguageViewProps {
  currentLanguage: LanguageOption;
  onSelectLanguage: (lang: LanguageOption) => void;
  onContinue: () => void;
  onBack: () => void;
  showBack?: boolean;
  textSizeMode: TextSizeMode;
}

export const LanguageView: React.FC<LanguageViewProps> = ({
  currentLanguage,
  onSelectLanguage,
  onContinue,
  onBack,
  showBack = false,
  textSizeMode,
}) => {
  const [search, setSearch] = useState('');
  const isLarge = textSizeMode === 'large';

  const filtered = INDIAN_LANGUAGES.filter(
    (l) =>
      l.nativeName.toLowerCase().includes(search.toLowerCase()) ||
      l.englishName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex-1 flex flex-col bg-white min-h-[620px]">
      {showBack && (
        <StandardAppBar
          title="Choose your preferred language"
          onBack={onBack}
          textSizeMode={textSizeMode}
        />
      )}

      <div className="p-4 flex-1 flex flex-col max-w-md mx-auto w-full">
        {!showBack && (
          <div className="mb-4">
            <h2 className={`font-extrabold text-neutral-900 ${isLarge ? 'text-xl' : 'text-lg'}`}>
              Choose your preferred language
            </h2>
            <p className="text-xs text-neutral-500 mt-0.5">
              Select your mother tongue for voice and catalog assistance
            </p>
          </div>
        )}

        {/* Search Bar */}
        <div className="relative mb-3">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search language"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-neutral-100/80 rounded-xl pl-9 pr-3 py-2 text-sm text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
        </div>

        {/* 2-Column Grid */}
        <div className="flex-1 overflow-y-auto grid grid-cols-2 gap-2.5 max-h-[380px] pr-1">
          {filtered.map((lang) => {
            const isSelected = lang.code === currentLanguage.code;
            return (
              <button
                key={lang.code}
                onClick={() => onSelectLanguage(lang)}
                className={`p-3 rounded-xl border text-left flex items-center justify-between transition-all ${
                  isSelected
                    ? 'border-[#FFBB00] bg-amber-50/40 ring-1 ring-[#FFBB00]'
                    : 'border-neutral-200 hover:border-neutral-300 bg-white'
                }`}
              >
                <div>
                  <div className={`font-bold text-neutral-900 ${isLarge ? 'text-base' : 'text-sm'}`}>
                    {lang.nativeName}
                  </div>
                  <div className="text-[11px] text-neutral-500">
                    {lang.englishName}
                  </div>
                </div>

                <div
                  className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors shrink-0 ${
                    isSelected ? 'bg-[#FFBB00] text-white' : 'border border-neutral-300'
                  }`}
                >
                  {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                </div>
              </button>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="pt-4 mt-auto">
          <button
            onClick={onContinue}
            className={`w-full py-3.5 rounded-full bg-[#FFBB00] hover:bg-[#F0B000] text-neutral-900 font-bold flex items-center justify-center gap-2 shadow-md shadow-amber-500/20 active:scale-[0.98] transition-transform ${
              isLarge ? 'text-lg py-4' : 'text-base'
            }`}
          >
            <span>Continue in {currentLanguage.nativeName}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <p className="text-center text-[11px] text-neutral-400 mt-2">
            You can change your language anytime from Settings.
          </p>
        </div>
      </div>
    </div>
  );
};
