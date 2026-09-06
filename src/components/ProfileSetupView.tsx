import React, { useState } from 'react';
import { User, Calendar, MapPin, Sparkles, Shield, ArrowRight } from 'lucide-react';
import { ArtisanProfile, TextSizeMode } from '../types';
import { StandardAppBar } from './StandardAppBar';

interface ProfileSetupViewProps {
  profile: ArtisanProfile;
  onSaveProfile: (profile: ArtisanProfile) => void;
  onBack: () => void;
  textSizeMode: TextSizeMode;
}

export const ProfileSetupView: React.FC<ProfileSetupViewProps> = ({
  profile,
  onSaveProfile,
  onBack,
  textSizeMode,
}) => {
  const [fullName, setFullName] = useState(profile.fullName);
  const [dob, setDob] = useState(profile.dob);
  const [address, setAddress] = useState(profile.address);
  const [craft, setCraft] = useState(profile.craftSpecialisation);
  const isLarge = textSizeMode === 'large';

  const specialisations = [
    'Handloom Silk Weaving',
    'Terracotta & Clay Pottery',
    'Jaipur Hand Block Printing',
    'Dhokra Lost-Wax Brass Casting',
    'Channapatna Woodcraft & Lacquer Toys',
    'Zardozi & Aari Embroidery',
    'Kashmiri Pashmina & Carpet Weaving',
    'Madhubani & Warli Folk Art',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile({
      ...profile,
      fullName,
      dob,
      address,
      craftSpecialisation: craft,
      avatarText: fullName.charAt(0).toLowerCase() || 'a',
    });
  };

  return (
    <div className="flex-1 flex flex-col bg-white min-h-[620px]">
      <StandardAppBar
        title="Artisan Profile Details"
        onBack={onBack}
        textSizeMode={textSizeMode}
      />

      <form onSubmit={handleSubmit} className="p-5 flex-1 flex flex-col max-w-md mx-auto w-full space-y-4">
        <div>
          <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-amber-50 text-amber-700 text-[10px] font-bold uppercase tracking-wider mb-1">
            <Sparkles className="w-3 h-3" />
            <span>ARTISAN ONBOARDING</span>
          </div>
          <h2 className={`font-black text-neutral-900 ${isLarge ? 'text-2xl' : 'text-xl'}`}>
            Artisan Profile Details
          </h2>
          <p className="text-xs text-neutral-500 mt-1">
            Please share your basic details for government schemes, GI tag verification, and B2B buyers.
          </p>
        </div>

        {/* Full Name */}
        <div>
          <label className="block text-xs font-bold text-neutral-700 mb-1">
            FULL NAME (पूरा नाम) *
          </label>
          <div className="relative">
            <User className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-neutral-300 text-sm font-medium focus:ring-2 focus:ring-amber-400 focus:outline-none"
            />
          </div>
        </div>

        {/* DOB */}
        <div>
          <label className="block text-xs font-bold text-neutral-700 mb-1">
            DATE OF BIRTH (जन्म तिथि) *
          </label>
          <div className="relative">
            <Calendar className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              required
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-neutral-300 text-sm font-medium focus:ring-2 focus:ring-amber-400 focus:outline-none"
            />
          </div>
          <p className="text-[10px] text-neutral-400 mt-1">
            Required for MSME PM Vishwakarma and Ministry of Textiles artisan records.
          </p>
        </div>

        {/* Address */}
        <div>
          <label className="block text-xs font-bold text-neutral-700 mb-1">
            WORKSHOP / RESIDENTIAL ADDRESS (पता) *
          </label>
          <div className="relative">
            <MapPin className="w-4 h-4 text-neutral-400 absolute left-3 top-3" />
            <textarea
              rows={2}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-neutral-300 text-sm font-medium focus:ring-2 focus:ring-amber-400 focus:outline-none"
            />
          </div>
        </div>

        {/* Craft Specialisation */}
        <div>
          <label className="block text-xs font-bold text-neutral-700 mb-1">
            CRAFT SPECIALISATION (शिल्प विशेषज्ञता) *
          </label>
          <input
            type="text"
            value={craft}
            onChange={(e) => setCraft(e.target.value)}
            required
            className="w-full px-3 py-2 rounded-xl border border-neutral-300 text-sm font-medium focus:ring-2 focus:ring-amber-400 focus:outline-none"
          />

          <div className="mt-2.5">
            <span className="text-[11px] font-semibold text-neutral-500 block mb-1.5">
              Quick Select Traditional Specialisation:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {specialisations.map((spec) => (
                <button
                  type="button"
                  key={spec}
                  onClick={() => setCraft(spec)}
                  className={`text-[11px] px-2.5 py-1 rounded-full border transition-all ${
                    craft === spec
                      ? 'bg-neutral-900 text-white border-neutral-900 font-semibold'
                      : 'bg-neutral-50 hover:bg-neutral-100 text-neutral-700 border-neutral-200'
                  }`}
                >
                  {spec}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Encrypted Notice */}
        <div className="p-3 rounded-xl bg-[#FFF9E6] border border-amber-200/80 flex items-start gap-2.5">
          <Shield className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <p className="text-[11px] text-[#8A6200] leading-relaxed">
            Your details are encrypted and used only to connect your craft with verified B2B buyers and official government welfare grants.
          </p>
        </div>

        {/* Submit CTA */}
        <div className="pt-2">
          <button
            type="submit"
            className={`w-full py-3.5 rounded-full bg-[#FFBB00] hover:bg-[#F0B000] text-neutral-900 font-bold flex items-center justify-center gap-2 shadow-md shadow-amber-500/20 active:scale-[0.98] transition-transform ${
              isLarge ? 'text-lg py-4' : 'text-base'
            }`}
          >
            <span>Save Details & Enter Studio</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </form>
    </div>
  );
};
