import React from 'react';
import { Award, Eye, IndianRupee, Sparkles, Plus } from 'lucide-react';
import { ScreenId, TextSizeMode } from '../types';
import { StandardAppBar } from './StandardAppBar';

interface GrowthAnalyticsViewProps {
  onBack: () => void;
  onNavigate: (screen: ScreenId) => void;
  textSizeMode: TextSizeMode;
}

export const GrowthAnalyticsView: React.FC<GrowthAnalyticsViewProps> = ({
  onBack,
  onNavigate,
  textSizeMode,
}) => {
  const isLarge = textSizeMode === 'large';

  return (
    <div className="flex-1 flex flex-col bg-[#FAFAFA] min-h-[620px] pb-10">
      <StandardAppBar
        title="My Craft Growth & Analytics"
        onBack={onBack}
        textSizeMode={textSizeMode}
      />

      <div className="p-4 flex-1 max-w-md mx-auto w-full space-y-4">
        {/* Tier Progress Card */}
        <div className="p-4 rounded-2xl bg-white border border-neutral-200 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider">
              CATALOG DIGITIZATION
            </span>
            <div className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 text-xs font-bold border border-amber-200">
              <Award className="w-3.5 h-3.5 text-amber-600" />
              <span>Silver Artisan Tier</span>
            </div>
          </div>

          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-neutral-900">
              6 <span className="text-sm font-semibold text-neutral-400">/ 10 Products Digitized</span>
            </span>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-neutral-100 h-2.5 rounded-full overflow-hidden">
            <div className="bg-[#FFBB00] h-full rounded-full transition-all duration-500 w-[60%]" />
          </div>

          <p className="text-xs text-neutral-500">
            Digitize 4 more products to unlock the National Handloom & Handicraft Export Directory.
          </p>
        </div>

        {/* 2 Stats Columns */}
        <div className="grid grid-cols-2 gap-3">
          <div className="p-4 rounded-2xl bg-white border border-neutral-200 shadow-xs">
            <div className="flex items-center gap-1.5 text-xs text-neutral-400 font-bold mb-1">
              <Eye className="w-4 h-4" />
              <span>Catalog Views</span>
            </div>
            <span className={`font-black text-neutral-900 block ${isLarge ? 'text-2xl' : 'text-xl'}`}>
              342
            </span>
            <span className="text-[11px] text-green-600 font-bold mt-1 block">
              ↗ +18% this month
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-neutral-200 shadow-xs">
            <div className="flex items-center gap-1.5 text-xs text-neutral-400 font-bold mb-1">
              <IndianRupee className="w-4 h-4" />
              <span>Gross Revenue</span>
            </div>
            <span className={`font-black text-neutral-900 block ${isLarge ? 'text-2xl' : 'text-xl'}`}>
              ₹48,800
            </span>
            <span className="text-[11px] text-neutral-500 font-medium mt-1 block">
              3 Completed B2B Orders
            </span>
          </div>
        </div>

        {/* Artisan Performance Insights */}
        <div className="p-4 rounded-2xl bg-white border border-neutral-200 shadow-xs space-y-2.5">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <h4 className="font-bold text-neutral-900 text-sm">
              Artisan Performance Insights
            </h4>
          </div>

          <ul className="text-xs text-neutral-600 space-y-2 leading-relaxed">
            <li>
              • Your <span className="font-semibold text-neutral-800">Banarasi Silk collection</span> received high inquiry rates from wholesale boutique buyers in New Delhi and Bangalore.
            </li>
            <li>
              • Products with detailed fair pricing calculations (materials + artisan labor) sell <span className="font-semibold text-green-700">40% faster</span> on verified B2B marketplaces.
            </li>
          </ul>
        </div>

        {/* CTA */}
        <div className="pt-2">
          <button
            onClick={() => onNavigate('ai_cataloging')}
            className={`w-full py-3.5 rounded-full bg-[#FFBB00] hover:bg-[#F0B000] text-neutral-900 font-bold flex items-center justify-center gap-2 shadow-md shadow-amber-500/20 active:scale-[0.98] transition-transform ${
              isLarge ? 'text-lg py-4' : 'text-base'
            }`}
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>Digitize Another Craft Product</span>
          </button>
        </div>
      </div>
    </div>
  );
};
