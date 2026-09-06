import React from 'react';
import { Settings, Package, TrendingUp, Users, Sliders, LogOut, ChevronRight } from 'lucide-react';
import { ScreenId, TextSizeMode } from '../types';
import { StandardAppBar } from './StandardAppBar';

interface ProfileViewProps {
  onNavigate: (screen: ScreenId) => void;
  onLogout: () => void;
  onBack: () => void;
  textSizeMode: TextSizeMode;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  onNavigate,
  onLogout,
  onBack,
  textSizeMode,
}) => {
  const isLarge = textSizeMode === 'large';

  const menuItems = [
    {
      id: 'orders' as ScreenId,
      icon: Package,
      title: 'Orders & Shipments',
      subtitle: 'Wholesale B2B requests and exhibition consignments',
    },
    {
      id: 'growth_analytics' as ScreenId,
      icon: TrendingUp,
      title: 'My Craft Growth & Analytics',
      subtitle: 'Track views, revenue & artisan tiers',
    },
    {
      id: 'collaboration_hub' as ScreenId,
      icon: Users,
      title: 'Artisan Collaboration Hub',
      subtitle: 'Connect with master weavers, NIFT designers & NGOs',
    },
    {
      id: 'settings' as ScreenId,
      icon: Sliders,
      title: 'Settings & Preferences',
      subtitle: 'Language, voice assist & notifications',
    },
  ];

  return (
    <div className="flex-1 flex flex-col bg-[#FAFAFA] min-h-[620px] pb-10">
      <StandardAppBar
        title="Artisan Profile"
        onBack={onBack}
        actions={
          <button
            onClick={() => onNavigate('settings')}
            className="p-1.5 text-neutral-600 hover:text-amber-600 transition-colors"
          >
            <Settings className="w-5 h-5" />
          </button>
        }
        textSizeMode={textSizeMode}
      />

      <div className="p-4 flex-1 max-w-md mx-auto w-full space-y-3">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className="w-full p-4 rounded-2xl bg-white border border-neutral-200 shadow-xs flex items-center justify-between hover:border-amber-300 hover:shadow-sm transition-all text-left group"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-full bg-[#FFF7DB] text-[#8A6200] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Icon className={isLarge ? "w-6 h-6" : "w-5 h-5"} />
                </div>
                <div>
                  <h4 className={`font-bold text-neutral-900 leading-tight ${isLarge ? 'text-base' : 'text-sm'}`}>
                    {item.title}
                  </h4>
                  <p className={`text-neutral-500 mt-0.5 ${isLarge ? 'text-xs' : 'text-[11px]'}`}>
                    {item.subtitle}
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-neutral-400 shrink-0 ml-2" />
            </button>
          );
        })}

        {/* Logout Button */}
        <div className="pt-8">
          <button
            onClick={onLogout}
            className="w-full py-3.5 rounded-full bg-white border border-red-200 text-red-600 font-bold text-xs flex items-center justify-center gap-2 hover:bg-red-50 transition-colors shadow-2xs"
          >
            <LogOut className="w-4 h-4" />
            <span>Log Out of कलाMITRA</span>
          </button>
        </div>
      </div>
    </div>
  );
};
