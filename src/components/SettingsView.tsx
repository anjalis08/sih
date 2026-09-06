import React, { useState } from 'react';
import { User, Globe, Bell, Type, PhoneCall, ShieldCheck, ChevronRight } from 'lucide-react';
import { ArtisanProfile, LanguageOption, TextSizeMode } from '../types';
import { StandardAppBar } from './StandardAppBar';

interface SettingsViewProps {
  profile: ArtisanProfile;
  currentLanguage: LanguageOption;
  textSizeMode: TextSizeMode;
  onToggleTextSizeMode: (mode: TextSizeMode) => void;
  onEditProfile: () => void;
  onChangeLanguage: () => void;
  onBack: () => void;
  showToast: (msg: string) => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  profile,
  currentLanguage,
  textSizeMode,
  onToggleTextSizeMode,
  onEditProfile,
  onChangeLanguage,
  onBack,
  showToast,
}) => {
  const [alertsEnabled, setAlertsEnabled] = useState(true);
  const isLarge = textSizeMode === 'large';

  return (
    <div className="flex-1 flex flex-col bg-[#FAFAFA] min-h-[620px] pb-10">
      <StandardAppBar
        title="Settings & Preferences"
        onBack={onBack}
        textSizeMode={textSizeMode}
      />

      <div className="p-4 flex-1 max-w-md mx-auto w-full space-y-5">
        {/* User Mini Profile Card */}
        <div className="p-4 rounded-2xl bg-white border border-neutral-200 shadow-xs flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-[#FFF7DB] text-[#8A6200] flex items-center justify-center font-black text-lg">
              <User className="w-6 h-6" />
            </div>
            <div>
              <h3 className={`font-black text-neutral-900 ${isLarge ? 'text-lg' : 'text-base'}`}>
                {profile.fullName}
              </h3>
              <p className="text-xs text-neutral-400">
                Edit profile details, DOB, address & craft
              </p>
            </div>
          </div>
          <button
            onClick={onEditProfile}
            className="text-xs font-bold text-amber-600 hover:text-amber-700 shrink-0 ml-2"
          >
            Edit &gt;
          </button>
        </div>

        {/* Section: APP PREFERENCES */}
        <div className="space-y-2">
          <span className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider block px-1">
            APP PREFERENCES
          </span>

          <div className="bg-white rounded-2xl border border-neutral-200 shadow-xs divide-y divide-neutral-100 overflow-hidden">
            {/* Language Selection */}
            <button
              onClick={onChangeLanguage}
              className="w-full p-4 flex items-center justify-between text-left hover:bg-neutral-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-neutral-400" />
                <div>
                  <h4 className={`font-bold text-neutral-900 ${isLarge ? 'text-base' : 'text-sm'}`}>
                    App Language (भाषा)
                  </h4>
                  <p className="text-xs text-neutral-400 mt-0.5">
                    Currently: {currentLanguage.nativeName}
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-neutral-400" />
            </button>

            {/* Notification Toggle */}
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5 text-neutral-400" />
                <div>
                  <h4 className={`font-bold text-neutral-900 ${isLarge ? 'text-base' : 'text-sm'}`}>
                    Order & Scheme Alerts
                  </h4>
                  <p className="text-xs text-neutral-400 mt-0.5">
                    SMS & notification reminders
                  </p>
                </div>
              </div>
              <button
                onClick={() => {
                  setAlertsEnabled(!alertsEnabled);
                  showToast(alertsEnabled ? 'Alerts muted' : 'Alerts enabled');
                }}
                className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors ${
                  alertsEnabled ? 'bg-[#FFBB00]' : 'bg-neutral-300'
                }`}
              >
                <div
                  className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${
                    alertsEnabled ? 'translate-x-6' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Easy Mode / Text Size Slider (Priority 7) */}
            <div className="p-4 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Type className="w-5 h-5 text-neutral-400" />
                  <span className={`font-bold text-neutral-900 ${isLarge ? 'text-base' : 'text-sm'}`}>
                    Text Size Preference
                  </span>
                </div>
                <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
                  {isLarge ? 'Large (Easy Mode)' : 'Standard'}
                </span>
              </div>

              <div className="pt-2">
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="1"
                  value={isLarge ? 1 : 0}
                  onChange={(e) => {
                    const newMode = e.target.value === '1' ? 'large' : 'standard';
                    onToggleTextSizeMode(newMode);
                    showToast(
                      newMode === 'large'
                        ? 'Easy Mode enabled: Text & Icon sizes increased!'
                        : 'Standard text mode restored.'
                    );
                  }}
                  className="w-full accent-[#FFBB00] cursor-pointer h-2 bg-neutral-200 rounded-lg"
                />
                <div className="flex justify-between text-[11px] text-neutral-400 font-semibold mt-1">
                  <span>Standard</span>
                  <span>Large (Easy Mode)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section: SUPPORT & SECURITY */}
        <div className="space-y-2">
          <span className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider block px-1">
            SUPPORT & SECURITY
          </span>

          <div className="bg-white rounded-2xl border border-neutral-200 shadow-xs divide-y divide-neutral-100 overflow-hidden">
            <button
              onClick={() => showToast('Toll-free artisan helpline: 1800-180-MITRA (6am to 10pm)')}
              className="w-full p-4 flex items-center justify-between text-left hover:bg-neutral-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <PhoneCall className="w-5 h-5 text-neutral-400" />
                <div>
                  <h4 className={`font-bold text-neutral-900 ${isLarge ? 'text-base' : 'text-sm'}`}>
                    Helpline & AI Artisan Support
                  </h4>
                  <p className="text-xs text-neutral-400 mt-0.5">
                    Toll-free voice assistance & guidance
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-neutral-400" />
            </button>

            <button
              onClick={() => showToast('GI Tag & Trademark verification verified for Varanasi cluster!')}
              className="w-full p-4 flex items-center justify-between text-left hover:bg-neutral-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-neutral-400" />
                <div>
                  <h4 className={`font-bold text-neutral-900 ${isLarge ? 'text-base' : 'text-sm'}`}>
                    Artisan Design IP Protection
                  </h4>
                  <p className="text-xs text-neutral-400 mt-0.5">
                    GI Registry & blockchain timestamping
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-neutral-400" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
