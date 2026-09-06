import React from 'react';
import { CloudUpload, ShoppingBag, MessageSquare, Package, ArrowRight, Gift } from 'lucide-react';
import { ArtisanProfile, ScreenId, TextSizeMode } from '../types';

interface HomeDashboardViewProps {
  profile: ArtisanProfile;
  onNavigate: (screen: ScreenId) => void;
  textSizeMode: TextSizeMode;
}

export const HomeDashboardView: React.FC<HomeDashboardViewProps> = ({
  profile,
  onNavigate,
  textSizeMode,
}) => {
  const isLarge = textSizeMode === 'large';

  return (
    <div className="flex-1 flex flex-col bg-[#FAFAFA] p-4 max-w-md mx-auto w-full pb-20">
      {/* Top Header */}
      <div className="flex items-center justify-between pt-1 mb-5">
        <div>
          <h2 className={`font-black text-neutral-900 flex items-center gap-1.5 ${isLarge ? 'text-2xl' : 'text-xl'}`}>
            <span>Namaste, {profile.fullName}</span>
            <span>👋</span>
          </h2>
          <p className={`text-neutral-500 font-medium ${isLarge ? 'text-sm' : 'text-xs'}`}>
            {profile.craftSpecialisation}
          </p>
        </div>
        <button
          onClick={() => onNavigate('profile')}
          className="w-10 h-10 rounded-full bg-[#FFBB00] text-neutral-900 font-black flex items-center justify-center text-base shadow-sm hover:scale-105 transition-transform"
        >
          {profile.avatarText}
        </button>
      </div>

      {/* Action Section Header */}
      <div className="mb-3">
        <span className="text-[11px] font-extrabold tracking-wider text-neutral-400 uppercase">
          WHAT WOULD YOU LIKE TO DO?
        </span>
      </div>

      {/* 4 Large Home Action Cards (2x2 Grid) */}
      <div className="grid grid-cols-2 gap-3.5 mb-5">
        {/* 1. Upload Product */}
        <button
          onClick={() => onNavigate('ai_cataloging')}
          className="p-4 rounded-2xl bg-white border border-neutral-200/90 text-left hover:border-amber-400 hover:shadow-md transition-all flex flex-col justify-between h-[180px] group relative overflow-hidden"
        >
          <div className="w-12 h-12 rounded-full bg-[#FFF7DB] flex items-center justify-center text-[#8A6200] group-hover:scale-110 transition-transform">
            <CloudUpload className={isLarge ? "w-7 h-7" : "w-6 h-6"} />
          </div>
          <div>
            <h3 className={`font-bold text-neutral-900 leading-tight mb-1 ${isLarge ? 'text-lg' : 'text-base'}`}>
              Upload Product
            </h3>
            <p className={`text-neutral-500 leading-snug line-clamp-3 ${isLarge ? 'text-xs' : 'text-[11px]'}`}>
              AI auto-photo & catalog: snap photo and list automatically
            </p>
          </div>
        </button>

        {/* 2. New Orders */}
        <button
          onClick={() => onNavigate('orders')}
          className="p-4 rounded-2xl bg-white border border-neutral-200/90 text-left hover:border-amber-400 hover:shadow-md transition-all flex flex-col justify-between h-[180px] group relative overflow-hidden"
        >
          <div className="flex items-center justify-between w-full">
            <div className="w-12 h-12 rounded-full bg-[#FFF7DB] flex items-center justify-center text-[#8A6200] group-hover:scale-110 transition-transform">
              <ShoppingBag className={isLarge ? "w-7 h-7" : "w-6 h-6"} />
            </div>
            <span className="px-2 py-0.5 rounded-full bg-amber-100 text-[#8A6200] border border-amber-300 font-bold text-[10px]">
              1 New
            </span>
          </div>
          <div>
            <h3 className={`font-bold text-neutral-900 leading-tight mb-1 ${isLarge ? 'text-lg' : 'text-base'}`}>
              New Orders
            </h3>
            <p className={`text-neutral-500 leading-snug line-clamp-3 ${isLarge ? 'text-xs' : 'text-[11px]'}`}>
              3 pending wholesale orders from Ahmedabad & Jaipur
            </p>
          </div>
        </button>

        {/* 3. Ask Help */}
        <button
          onClick={() => onNavigate('ask_help')}
          className="p-4 rounded-2xl bg-white border border-neutral-200/90 text-left hover:border-amber-400 hover:shadow-md transition-all flex flex-col justify-between h-[180px] group relative overflow-hidden"
        >
          <div className="w-12 h-12 rounded-full bg-[#FFF7DB] flex items-center justify-center text-[#8A6200] group-hover:scale-110 transition-transform">
            <MessageSquare className={isLarge ? "w-7 h-7" : "w-6 h-6"} />
          </div>
          <div>
            <h3 className={`font-bold text-neutral-900 leading-tight mb-1 ${isLarge ? 'text-lg' : 'text-base'}`}>
              Ask Help
            </h3>
            <p className={`text-neutral-500 leading-snug line-clamp-3 ${isLarge ? 'text-xs' : 'text-[11px]'}`}>
              Chat with your AI partner about fair pricing or materials
            </p>
          </div>
        </button>

        {/* 4. Inventory */}
        <button
          onClick={() => onNavigate('inventory')}
          className="p-4 rounded-2xl bg-white border border-neutral-200/90 text-left hover:border-amber-400 hover:shadow-md transition-all flex flex-col justify-between h-[180px] group relative overflow-hidden"
        >
          <div className="w-12 h-12 rounded-full bg-[#FFF7DB] flex items-center justify-center text-[#8A6200] group-hover:scale-110 transition-transform">
            <Package className={isLarge ? "w-7 h-7" : "w-6 h-6"} />
          </div>
          <div>
            <h3 className={`font-bold text-neutral-900 leading-tight mb-1 ${isLarge ? 'text-lg' : 'text-base'}`}>
              Inventory
            </h3>
            <p className={`text-neutral-500 leading-snug line-clamp-3 ${isLarge ? 'text-xs' : 'text-[11px]'}`}>
              Track stock levels of your handloom & handicraft items
            </p>
          </div>
        </button>
      </div>

      {/* Craft Status Overview Card */}
      <div className="p-4 rounded-2xl bg-white border border-neutral-200 shadow-xs mb-3.5">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h4 className={`font-bold text-neutral-900 ${isLarge ? 'text-base' : 'text-sm'}`}>
              Craft Status Overview
            </h4>
            <span className="text-[11px] text-neutral-500">{profile.cluster}</span>
          </div>
          <button
            onClick={() => onNavigate('catalog')}
            className="text-xs font-bold text-amber-600 hover:text-amber-700 flex items-center gap-1"
          >
            <span>View Catalog</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-3 divide-x divide-neutral-100 text-center pt-2">
          <div>
            <span className="text-[11px] text-neutral-400 block mb-0.5">Digitized</span>
            <span className={`font-extrabold text-neutral-900 ${isLarge ? 'text-base' : 'text-sm'}`}>
              {profile.catalogCount} Items
            </span>
          </div>
          <div>
            <span className="text-[11px] text-neutral-400 block mb-0.5">Catalog Views</span>
            <span className={`font-extrabold text-neutral-900 ${isLarge ? 'text-base' : 'text-sm'}`}>
              {profile.catalogViews}
            </span>
          </div>
          <div>
            <span className="text-[11px] text-neutral-400 block mb-0.5">Revenue</span>
            <span className={`font-extrabold text-neutral-900 ${isLarge ? 'text-base' : 'text-sm'}`}>
              {profile.revenue}
            </span>
          </div>
        </div>
      </div>

      {/* PM Vishwakarma Banner */}
      <button
        onClick={() => onNavigate('schemes')}
        className="p-4 rounded-2xl bg-[#FFF9E6] border border-amber-300/80 flex items-center justify-between text-left hover:bg-amber-100/50 transition-colors shadow-xs"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#FFBB00] text-neutral-900 flex items-center justify-center shrink-0">
            <Gift className="w-5 h-5" />
          </div>
          <div>
            <h4 className={`font-bold text-neutral-900 ${isLarge ? 'text-sm' : 'text-xs'}`}>
              PM Vishwakarma Toolkit Voucher
            </h4>
            <p className="text-[11px] text-[#8A6200] font-medium">
              ₹15,000 tool subsidy + 5% loan access
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1 text-xs font-bold text-amber-700 shrink-0 ml-2">
          <span>Explore</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </div>
      </button>
    </div>
  );
};
