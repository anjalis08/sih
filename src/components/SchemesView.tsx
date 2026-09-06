import React, { useState } from 'react';
import { Info, Calendar, ArrowRight, ExternalLink, X } from 'lucide-react';
import { GOVT_SCHEMES } from '../data/mockData';
import { GovtScheme, TextSizeMode } from '../types';
import { StandardAppBar } from './StandardAppBar';

interface SchemesViewProps {
  onBack: () => void;
  showToast: (msg: string) => void;
  textSizeMode: TextSizeMode;
}

export const SchemesView: React.FC<SchemesViewProps> = ({
  onBack,
  showToast,
  textSizeMode,
}) => {
  const [selectedScheme, setSelectedScheme] = useState<GovtScheme | null>(null);
  const isLarge = textSizeMode === 'large';

  const handleApply = (scheme: GovtScheme) => {
    setSelectedScheme(scheme);
  };

  return (
    <div className="flex-1 flex flex-col bg-[#FAFAFA] min-h-[620px] pb-10">
      <StandardAppBar
        title="Government & Market Schemes"
        onBack={onBack}
        textSizeMode={textSizeMode}
      />

      <div className="p-4 flex-1 max-w-md mx-auto w-full space-y-3.5">
        {/* Curated Banner */}
        <div className="p-3.5 rounded-xl bg-[#FFF9E6] border border-amber-200/80 flex items-start gap-2.5">
          <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <p className="text-xs text-[#8A6200] leading-relaxed">
            Curated official artisan schemes: MSME Vishwakarma, Ministry of Textiles, and UNESCO craft grants.
          </p>
        </div>

        {/* Scheme Cards */}
        <div className="space-y-3.5">
          {GOVT_SCHEMES.map((scheme) => (
            <div
              key={scheme.id}
              className="p-4 rounded-2xl bg-white border border-neutral-200 shadow-xs space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded-md bg-[#FFF9E6] text-[#8A6200] font-extrabold text-[10px] tracking-wider border border-amber-200">
                  {scheme.badge}
                </span>
                <div className="flex items-center gap-1 text-[11px] text-neutral-400">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{scheme.deadline}</span>
                </div>
              </div>

              <div>
                <h3 className={`font-black text-neutral-900 leading-snug ${isLarge ? 'text-base' : 'text-sm'}`}>
                  {scheme.title}
                </h3>
                <span className="text-xs text-neutral-400 font-medium block mt-0.5">
                  {scheme.ministry}
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-[#FFFDF5] border border-amber-200 text-xs font-bold text-amber-800">
                {scheme.benefitHighlight}
              </div>

              <p className="text-xs text-neutral-600 leading-relaxed">
                {scheme.description}
              </p>

              <button
                onClick={() => handleApply(scheme)}
                className="w-full py-2.5 rounded-xl bg-[#FFBB00] hover:bg-[#F0B000] text-neutral-900 font-bold text-xs flex items-center justify-center gap-1.5 shadow-xs transition-colors"
              >
                <span>{scheme.linkText}</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Scheme Application Modal */}
      {selectedScheme && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/50 backdrop-blur-xs">
          <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl p-5 border border-neutral-200 shadow-2xl space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-bold text-amber-600 uppercase">
                  {selectedScheme.badge}
                </span>
                <h3 className="font-bold text-neutral-900 text-base">
                  {selectedScheme.title}
                </h3>
                <span className="text-xs text-neutral-400">{selectedScheme.ministry}</span>
              </div>
              <button
                onClick={() => setSelectedScheme(null)}
                className="p-1 text-neutral-400 hover:text-neutral-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-[#8A6200] font-semibold">
              Benefit: {selectedScheme.benefitHighlight}
            </div>

            <div className="space-y-2 text-xs text-neutral-700">
              <span className="font-bold block text-neutral-900">Required Documents:</span>
              <ul className="list-disc list-inside space-y-1 text-neutral-600">
                <li>Artisan Pehchan Card or MSME Udyam Registration</li>
                <li>Bank Account Passbook (for direct benefit transfer)</li>
                <li>Photos of Workshop / Handloom setup</li>
              </ul>
            </div>

            <div className="pt-2 space-y-2">
              <button
                onClick={() => {
                  setSelectedScheme(null);
                  showToast('Application drafted and submitted to National Artisan Portal!');
                }}
                className="w-full py-3 rounded-full bg-[#FFBB00] hover:bg-[#F0B000] text-neutral-900 font-bold text-xs flex items-center justify-center gap-1.5 shadow-xs"
              >
                <span>Submit Digital Application</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => setSelectedScheme(null)}
                className="w-full py-2.5 rounded-full bg-neutral-100 text-neutral-700 font-bold text-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
