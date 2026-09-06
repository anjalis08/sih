import React from 'react';
import { Home, BookOpen, Plus, Handshake, User } from 'lucide-react';
import { ScreenId, TextSizeMode } from '../types';

interface BottomNavBarProps {
  currentScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  textSizeMode: TextSizeMode;
}

export const BottomNavBar: React.FC<BottomNavBarProps> = ({
  currentScreen,
  onNavigate,
  textSizeMode
}) => {
  const isLarge = textSizeMode === 'large';

  const navItems = [
    { id: 'home' as ScreenId, label: 'HOME', icon: Home },
    { id: 'catalog' as ScreenId, label: 'CATALOG', icon: BookOpen },
    { id: 'schemes' as ScreenId, label: 'GOVT & B2B', icon: Handshake },
    { id: 'profile' as ScreenId, label: 'PROFILE', icon: User },
  ];

  return (
    <nav aria-label="Main Navigation" className="sticky bottom-0 z-30 bg-white border-t border-neutral-200 px-3 py-1.5 shadow-[0_-2px_10px_rgba(0,0,0,0.04)]">
      <div className="relative flex items-center justify-between max-w-md mx-auto">
        {/* First 2 items */}
        <div className="flex items-center space-x-6">
          {navItems.slice(0, 2).map((item) => {
            const Icon = item.icon;
            const isActive = currentScreen === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex flex-col items-center py-1 transition-colors ${
                  isActive ? 'text-amber-600 font-bold' : 'text-neutral-400 hover:text-neutral-600'
                }`}
              >
                <Icon className={isLarge ? "w-6 h-6" : "w-5 h-5"} />
                <span className={`tracking-wider mt-0.5 ${isLarge ? 'text-[11px]' : 'text-[10px]'}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Center Golden Floating Action Button */}
        <div className="absolute left-1/2 -top-6 -translate-x-1/2">
          <button
            onClick={() => onNavigate('ai_cataloging')}
            className="w-14 h-14 rounded-full bg-[#FFBB00] hover:bg-[#F2B000] text-white flex items-center justify-center shadow-lg shadow-amber-500/25 border-4 border-white transition-transform active:scale-95"
            aria-label="Add Product with AI"
          >
            <Plus className="w-8 h-8 stroke-[2.5]" />
          </button>
        </div>

        {/* Last 2 items */}
        <div className="flex items-center space-x-6">
          {navItems.slice(2, 4).map((item) => {
            const Icon = item.icon;
            const isActive =
              currentScreen === item.id ||
              (item.id === 'profile' &&
                (currentScreen === 'settings' ||
                  currentScreen === 'growth_analytics' ||
                  currentScreen === 'collaboration_hub'));
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex flex-col items-center py-1 transition-colors ${
                  isActive ? 'text-amber-600 font-bold' : 'text-neutral-400 hover:text-neutral-600'
                }`}
              >
                <Icon className={isLarge ? "w-6 h-6" : "w-5 h-5"} />
                <span className={`tracking-wider mt-0.5 ${isLarge ? 'text-[11px]' : 'text-[10px]'}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
