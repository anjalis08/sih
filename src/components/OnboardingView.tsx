import React, { useState } from 'react';
import { Sparkles, Camera, Package, Handshake, ArrowRight } from 'lucide-react';
import { TextSizeMode } from '../types';

interface OnboardingViewProps {
  onComplete: () => void;
  textSizeMode: TextSizeMode;
}

export const OnboardingView: React.FC<OnboardingViewProps> = ({ onComplete, textSizeMode }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const isLarge = textSizeMode === 'large';

  const slides = [
    {
      badge: 'Handcrafted with Pride',
      title: 'Your Craft Deserves to Grow',
      description: 'Turn your handmade products into a professional digital business.',
      icon: Sparkles,
    },
    {
      badge: 'Smart AI Artisan Studio',
      title: 'AI Makes Things Easier',
      description: 'Improve photos, create catalogs, and get smart suggestions.',
      icon: Camera,
    },
    {
      badge: 'Simple Craft Books',
      title: 'Manage Your Craft Business',
      description: 'Track products, inventory, orders, and opportunities in one place.',
      icon: Package,
    },
    {
      badge: 'Verified B2B Access',
      title: 'Your Digital Craft Partner',
      description: 'कलाMITRA helps you take the next step with confidence.',
      icon: Handshake,
    },
  ];

  const slide = slides[currentSlide];
  const Icon = slide.icon;

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-between p-6 bg-white min-h-[620px]">
      <div className="flex-1 flex flex-col items-center justify-center text-center max-w-sm mx-auto">
        {/* Big Circular Icon */}
        <div className="w-32 h-32 rounded-full border-[3px] border-[#FFBB00] flex items-center justify-center mb-6 bg-white shadow-xs">
          <Icon className="w-14 h-14 text-[#FFBB00] stroke-[1.75]" />
        </div>

        {/* Badge */}
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FFF9E6] text-[#8A6200] text-xs font-semibold mb-5">
          <span>✨</span>
          <span>{slide.badge}</span>
        </div>

        {/* Title */}
        <h2 className={`font-extrabold text-neutral-900 leading-tight mb-3 ${isLarge ? 'text-2xl' : 'text-xl'}`}>
          {slide.title}
        </h2>

        {/* Description */}
        <p className={`text-neutral-500 max-w-xs leading-relaxed ${isLarge ? 'text-base' : 'text-sm'}`}>
          {slide.description}
        </p>
      </div>

      {/* Footer / Pagination & CTA */}
      <div className="w-full max-w-sm mx-auto pt-4">
        {/* Dot Indicators */}
        <div className="flex justify-center items-center gap-2 mb-6">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === currentSlide ? 'w-7 bg-[#FFBB00]' : 'w-2 bg-neutral-200'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

        {/* Golden Next Button */}
        <button
          onClick={handleNext}
          className={`w-full py-4 rounded-full bg-[#FFBB00] hover:bg-[#F0B000] text-neutral-900 font-bold flex items-center justify-center gap-2 shadow-md shadow-amber-500/20 active:scale-[0.98] transition-transform ${
            isLarge ? 'text-lg py-4.5' : 'text-base'
          }`}
        >
          <span>{currentSlide === slides.length - 1 ? 'Get Started' : 'Next'}</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
