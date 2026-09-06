import React from 'react';
import { Users, GraduationCap, HeartHandshake, Building2, ArrowRight } from 'lucide-react';
import { TextSizeMode } from '../types';
import { StandardAppBar } from './StandardAppBar';

interface CollaborationHubViewProps {
  onBack: () => void;
  showToast: (msg: string) => void;
  textSizeMode: TextSizeMode;
}

export const CollaborationHubView: React.FC<CollaborationHubViewProps> = ({
  onBack,
  showToast,
  textSizeMode,
}) => {
  const isLarge = textSizeMode === 'large';

  const hubs = [
    {
      title: 'Master Artisans & Guilds',
      badge: '450 Active Guilds',
      desc: 'Connect with 1,200+ fellow weavers and craftspeople across Varanasi, Kutch, and Jaipur. Share raw materials and bulk loom orders.',
      buttonText: 'Find Fellow Artisans',
      icon: Users,
    },
    {
      title: 'NIFT Textile Designers',
      badge: '180 Verified Mentors',
      desc: 'Collaborate with contemporary product and textile designers to blend traditional GI motifs with modern export silhouettes.',
      buttonText: 'Request Design Mentorship',
      icon: GraduationCap,
    },
    {
      title: 'NGOs & Craft Foundations',
      badge: '85 Partner Orgs',
      desc: 'Partner with organizations like SEWA, Dastkar, and Craftsvilla Foundation for women artisan tool grants and fair pricing.',
      buttonText: 'Connect with NGOs',
      icon: HeartHandshake,
    },
    {
      title: 'Verified B2B Buyers & Curators',
      badge: '320 Verified Buyers',
      desc: 'Direct institutional buyers seeking certified ethical handicrafts, museum stores, and boutique hotels.',
      buttonText: 'Browse Buyer RFQs',
      icon: Building2,
    },
  ];

  return (
    <div className="flex-1 flex flex-col bg-[#FAFAFA] min-h-[620px] pb-10">
      <StandardAppBar
        title="Artisan Collaboration Hub"
        onBack={onBack}
        textSizeMode={textSizeMode}
      />

      <div className="p-4 flex-1 max-w-md mx-auto w-full space-y-4">
        {hubs.map((hub, idx) => {
          const Icon = hub.icon;
          return (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-white border border-neutral-200 shadow-xs space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[#FFF7DB] text-[#8A6200] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-[#FFF9E6] text-[#8A6200] font-bold text-[10px] border border-amber-200">
                  {hub.badge}
                </span>
              </div>

              <div>
                <h3 className={`font-black text-neutral-900 ${isLarge ? 'text-base' : 'text-sm'}`}>
                  {hub.title}
                </h3>
                <p className="text-xs text-neutral-600 mt-1 leading-relaxed">
                  {hub.desc}
                </p>
              </div>

              <button
                onClick={() => showToast(`Connected with ${hub.title} network!`)}
                className="w-full py-2.5 rounded-xl bg-white border border-neutral-300 hover:border-amber-400 hover:bg-neutral-50 text-neutral-800 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>{hub.buttonText}</span>
                <ArrowRight className="w-3.5 h-3.5 text-neutral-400" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
