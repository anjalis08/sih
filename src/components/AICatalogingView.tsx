import React, { useState } from 'react';
import { Camera, Image as ImageIcon, Sparkles, CheckCircle2, Mic, MicOff, Check, ArrowRight, Share2, ShoppingBag } from 'lucide-react';
import { ProductItem, TextSizeMode } from '../types';
import { StandardAppBar } from './StandardAppBar';

interface AICatalogingViewProps {
  onBack: () => void;
  onFinishCataloging: (newProduct: ProductItem) => void;
  onGoToCatalog: () => void;
  showToast: (msg: string) => void;
  textSizeMode: TextSizeMode;
}

export const AICatalogingView: React.FC<AICatalogingViewProps> = ({
  onBack,
  onFinishCataloging,
  onGoToCatalog,
  showToast,
  textSizeMode,
}) => {
  const [step, setStep] = useState(1);
  const [isRecording, setIsRecording] = useState(false);
  const isLarge = textSizeMode === 'large';

  // Form states
  const [productPhoto] = useState(
    'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&auto=format&fit=crop&q=80'
  );
  const [craftDescription, setCraftDescription] = useState(
    'Master handwoven pure Mulberry silk saree with antique zari motifs and hand-spun silk borders.'
  );
  const [titleEn, setTitleEn] = useState('Handwoven Banarasi Katan Silk Saree');
  const [titleHi, setTitleHi] = useState('हाथ से बुनी बनारसी कातान सिल्क साड़ी');
  const [category] = useState('Handloom Weaving');
  const [provenance] = useState('Banarasi Silk');
  const [story, setStory] = useState(
    'Authentic hand-loomed pure Katan silk with gold Zari floral motifs (Kadhwa technique). Woven over 14 days by Varanasi master artisan.'
  );
  const [materialCost, setMaterialCost] = useState('2800');
  const [craftingHours, setCraftingHours] = useState('36');

  // Pricing calculation
  const mat = parseFloat(materialCost) || 2800;
  const hrs = parseFloat(craftingHours) || 36;
  const labor = hrs * 65; // ₹65/hour
  const calculatedPrice = Math.round((mat + labor) * 1.35); // 35% craft reserve

  const handleNext = () => {
    if (step === 2) {
      showToast('AI automatically cleaned workshop clutter & balanced lighting!');
    }
    if (step === 3) {
      showToast('Voice captured & transcribed!');
    }
    setStep(step + 1);
  };

  const handlePrev = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      onBack();
    }
  };

  const toggleRecording = () => {
    if (!isRecording) {
      setIsRecording(true);
      showToast('Listening... Speak in Hindi or English');
      setTimeout(() => {
        setIsRecording(false);
        setCraftDescription(
          'Master handwoven pure Mulberry silk saree with antique zari motifs and hand-spun silk borders.'
        );
        showToast('Voice captured & transcribed!');
      }, 2500);
    } else {
      setIsRecording(false);
      showToast('Voice captured & transcribed!');
    }
  };

  const handleAddToCatalog = () => {
    const newProduct: ProductItem = {
      id: `prod-${Date.now()}`,
      titleEn,
      titleHi,
      category,
      provenance,
      price: calculatedPrice,
      stock: 5,
      minPrice: 5140,
      image: productPhoto,
      story,
      tags: ['Pure Silk', 'Zari Work', 'GI Tagged', 'Handloom'],
      stockStatus: 'good',
    };
    onFinishCataloging(newProduct);
    setStep(7); // success step
  };

  const handleShareWhatsApp = () => {
    showToast('Product link copied for WhatsApp sharing!');
    if (navigator.share) {
      navigator.share({
        title: titleEn,
        text: `Check out our authentic handcrafted ${titleEn} on कलाMITRA: ₹${calculatedPrice}`,
        url: window.location.href,
      }).catch(() => {});
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-white min-h-[620px] pb-10">
      <StandardAppBar
        title={step <= 6 ? `AI Studio: Step ${step} of 6` : 'Product Added!'}
        onBack={handlePrev}
        textSizeMode={textSizeMode}
      />

      <div className="p-4 flex-1 flex flex-col max-w-md mx-auto w-full">
        {/* STEP 1: Add Product Photo */}
        {step === 1 && (
          <div className="space-y-4">
            <div>
              <span className="text-xs font-bold text-amber-600 uppercase tracking-wider">
                STEP 1 OF 6
              </span>
              <h2 className={`font-black text-neutral-900 ${isLarge ? 'text-2xl' : 'text-xl'}`}>
                Add Product Photo
              </h2>
              <p className="text-xs text-neutral-500 mt-0.5">
                Take a clear photo in your workshop or select from your gallery.
              </p>
            </div>

            <div className="relative rounded-2xl overflow-hidden border border-neutral-200 shadow-xs group">
              <img
                src={productPhoto}
                alt="Product"
                className="w-full h-72 object-cover"
              />
              <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-xs px-3 py-1 rounded-full text-xs font-bold text-neutral-900 flex items-center gap-1.5 shadow-sm">
                <Check className="w-3.5 h-3.5 text-green-600 stroke-[3]" />
                <span>Photo Selected</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => showToast('Camera ready')}
                className="py-2.5 px-3 rounded-xl border border-neutral-300 hover:bg-neutral-50 text-xs font-bold text-neutral-800 flex items-center justify-center gap-2"
              >
                <Camera className="w-4 h-4 text-neutral-600" />
                <span>Take Photo</span>
              </button>
              <button
                type="button"
                onClick={() => showToast('Gallery opened')}
                className="py-2.5 px-3 rounded-xl border border-neutral-300 hover:bg-neutral-50 text-xs font-bold text-neutral-800 flex items-center justify-center gap-2"
              >
                <ImageIcon className="w-4 h-4 text-neutral-600" />
                <span>Choose Gallery</span>
              </button>
            </div>

            <div className="pt-4">
              <button
                onClick={handleNext}
                className={`w-full py-3.5 rounded-full bg-[#FFBB00] hover:bg-[#F0B000] text-neutral-900 font-bold flex items-center justify-center gap-2 shadow-md shadow-amber-500/20 active:scale-[0.98] transition-transform ${
                  isLarge ? 'text-lg py-4' : 'text-base'
                }`}
              >
                <span>Next Step</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: AI Background Cleanup */}
        {step === 2 && (
          <div className="space-y-4">
            <div>
              <span className="text-xs font-bold text-amber-600 uppercase tracking-wider">
                STEP 2 OF 6
              </span>
              <h2 className={`font-black text-neutral-900 ${isLarge ? 'text-xl' : 'text-lg'}`}>
                AI Cleaning Background Automatically...
              </h2>
              <p className="text-xs text-neutral-500 mt-0.5">
                Isolating craft motifs & balancing studio lighting
              </p>
            </div>

            <div className="relative rounded-2xl overflow-hidden border border-amber-300 shadow-md">
              <img
                src={productPhoto}
                alt="Cleaned product"
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent flex items-end justify-center p-3">
                <div className="bg-white/95 backdrop-blur-xs px-3 py-1 rounded-full text-xs font-bold text-neutral-900 flex items-center gap-1.5 shadow-sm">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <span>AI Auto-Enhanced Studio Quality</span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#F8FFF8] border border-green-200 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-green-800">
                <CheckCircle2 className="w-4 h-4 text-green-600" />
                <span>Automated Studio Enhancements Applied</span>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-1 text-[11px] text-neutral-700">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-green-500" />
                  <span>Workshop clutter removed</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-green-500" />
                  <span>Studio lighting balanced</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-green-500" />
                  <span>Zari & thread tone enhanced</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-green-500" />
                  <span>High-res export ready</span>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <button
                onClick={handleNext}
                className={`w-full py-3.5 rounded-full bg-[#FFBB00] hover:bg-[#F0B000] text-neutral-900 font-bold flex items-center justify-center gap-2 shadow-md shadow-amber-500/20 active:scale-[0.98] transition-transform ${
                  isLarge ? 'text-lg py-4' : 'text-base'
                }`}
              >
                <span>Next Step</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Describe Your Craft (Voice) */}
        {step === 3 && (
          <div className="space-y-4">
            <div>
              <span className="text-xs font-bold text-amber-600 uppercase tracking-wider">
                STEP 3 OF 6
              </span>
              <h2 className={`font-black text-neutral-900 ${isLarge ? 'text-2xl' : 'text-xl'}`}>
                Describe Your Craft
              </h2>
              <p className="text-xs text-neutral-500 mt-0.5">
                No need to type! Just tap the microphone and speak in Hindi or English.
              </p>
            </div>

            {/* Tap and Speak Circular Button */}
            <div className="flex flex-col items-center justify-center py-6">
              <button
                type="button"
                onClick={toggleRecording}
                className={`w-32 h-32 rounded-full border-4 flex flex-col items-center justify-center transition-all ${
                  isRecording
                    ? 'border-red-500 bg-red-50 text-red-600 scale-105 animate-pulse'
                    : 'border-[#FFBB00] bg-amber-50/50 text-[#8A6200] hover:scale-105'
                }`}
              >
                {isRecording ? (
                  <MicOff className="w-10 h-10 mb-1" />
                ) : (
                  <Mic className="w-10 h-10 mb-1" />
                )}
                <span className="text-xs font-black">
                  {isRecording ? 'Listening...' : 'Tap and Speak (बोलें)'}
                </span>
              </button>
              <p className="text-[11px] text-neutral-400 italic text-center mt-3 max-w-xs">
                &quot;What is this product? What material did you use? How long did it take?&quot;
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-700 mb-1">
                Transcribed Craft Description:
              </label>
              <textarea
                rows={3}
                value={craftDescription}
                onChange={(e) => setCraftDescription(e.target.value)}
                className="w-full p-3 rounded-xl border border-neutral-300 text-xs font-medium text-neutral-800 focus:ring-2 focus:ring-amber-400 focus:outline-none"
              />
            </div>

            <div className="pt-2">
              <button
                onClick={handleNext}
                className={`w-full py-3.5 rounded-full bg-[#FFBB00] hover:bg-[#F0B000] text-neutral-900 font-bold flex items-center justify-center gap-2 shadow-md shadow-amber-500/20 active:scale-[0.98] transition-transform ${
                  isLarge ? 'text-lg py-4' : 'text-base'
                }`}
              >
                <span>Next Step</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: AI Auto-Cataloged Details */}
        {step === 4 && (
          <div className="space-y-4">
            <div className="p-3.5 rounded-xl bg-[#FFF9E6] border border-amber-200/80 flex items-start gap-2.5">
              <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <p className="text-xs text-[#8A6200] leading-relaxed">
                <span className="font-bold">कलाMITRA AI Auto-Cataloged</span>. We generated bilingual titles, craft heritage story, and buyer search tags.
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-700 mb-1">
                Product Title (English):
              </label>
              <input
                type="text"
                value={titleEn}
                onChange={(e) => setTitleEn(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-neutral-300 text-sm font-medium focus:ring-2 focus:ring-amber-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-700 mb-1">
                Product Title (Hindi / हिंदी):
              </label>
              <input
                type="text"
                value={titleHi}
                onChange={(e) => setTitleHi(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-neutral-300 text-sm font-medium focus:ring-2 focus:ring-amber-400 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-neutral-700 mb-1">Category</label>
                <div className="p-2.5 rounded-xl bg-neutral-100 text-xs font-bold text-neutral-800">
                  {category}
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-neutral-700 mb-1">Craft Provenance</label>
                <div className="p-2.5 rounded-xl bg-neutral-100 text-xs font-bold text-neutral-800">
                  {provenance}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-700 mb-1">
                Artisan Story & Provenance Note:
              </label>
              <textarea
                rows={3}
                value={story}
                onChange={(e) => setStory(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-neutral-300 text-xs text-neutral-800 focus:ring-2 focus:ring-amber-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-700 mb-1">
                Buyer Search Tags:
              </label>
              <div className="flex flex-wrap gap-1.5">
                {['#Pure Silk', '#Zari Work', '#GI Tagged', '#Handloom'].map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-full bg-neutral-100 text-neutral-700 text-xs font-semibold"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={handleNext}
                className={`w-full py-3.5 rounded-full bg-[#FFBB00] hover:bg-[#F0B000] text-neutral-900 font-bold flex items-center justify-center gap-2 shadow-md shadow-amber-500/20 active:scale-[0.98] transition-transform ${
                  isLarge ? 'text-lg py-4' : 'text-base'
                }`}
              >
                <span>Next Step</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 5: Smart Fair-Wage Pricing */}
        {step === 5 && (
          <div className="space-y-4">
            <div>
              <span className="text-xs font-bold text-amber-600 uppercase tracking-wider">
                STEP 5 OF 6
              </span>
              <h2 className={`font-black text-neutral-900 ${isLarge ? 'text-2xl' : 'text-xl'}`}>
                Smart Fair-Wage Pricing
              </h2>
              <p className="text-xs text-neutral-500 mt-0.5">
                Never underprice your hard work. We calculate raw materials + fair artisan hourly wages.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-neutral-700 mb-1">
                  Material Cost
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-neutral-500 text-sm">
                    ₹
                  </span>
                  <input
                    type="number"
                    value={materialCost}
                    onChange={(e) => setMaterialCost(e.target.value)}
                    className="w-full pl-7 pr-3 py-2 rounded-xl border border-neutral-300 text-sm font-bold text-neutral-900 focus:ring-2 focus:ring-amber-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-700 mb-1">
                  Crafting Hours
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={craftingHours}
                    onChange={(e) => setCraftingHours(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-neutral-300 text-sm font-bold text-neutral-900 focus:ring-2 focus:ring-amber-400 focus:outline-none"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-neutral-400 font-medium">
                    Hours
                  </span>
                </div>
              </div>
            </div>

            {/* Fair-Wage Result Card */}
            <div className="p-4 rounded-2xl bg-white border-2 border-[#FFBB00] shadow-md space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-neutral-500 uppercase tracking-wider">
                  AI SUGGESTED SELLING PRICE
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#FFF4D3] text-[#8B6400] text-[10px] font-extrabold">
                  Fair Trade Certified
                </span>
              </div>

              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-black text-neutral-900">
                  ₹{calculatedPrice.toLocaleString('en-IN')}
                </span>
                <span className="text-xs text-neutral-400 font-medium">
                  (Min ₹5,140)
                </span>
              </div>

              <div className="border-t border-neutral-100 pt-2.5">
                <span className="text-xs font-bold text-neutral-800 block mb-1">
                  Why this price?
                </span>
                <ul className="text-xs text-neutral-600 space-y-1 leading-relaxed">
                  <li>• Raw materials: ₹{mat}</li>
                  <li>• Artisan labour: {hrs} hrs × ₹65/hr = ₹{labor}</li>
                  <li>• 35% craft reserve margin for business growth</li>
                </ul>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={handleNext}
                className={`w-full py-3.5 rounded-full bg-[#FFBB00] hover:bg-[#F0B000] text-neutral-900 font-bold flex items-center justify-center gap-2 shadow-md shadow-amber-500/20 active:scale-[0.98] transition-transform ${
                  isLarge ? 'text-lg py-4' : 'text-base'
                }`}
              >
                <span>Next Step</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 6: Catalog Preview */}
        {step === 6 && (
          <div className="space-y-4">
            <div>
              <span className="text-xs font-bold text-amber-600 uppercase tracking-wider">
                STEP 6 OF 6
              </span>
              <h2 className={`font-black text-neutral-900 ${isLarge ? 'text-2xl' : 'text-xl'}`}>
                Catalog Preview
              </h2>
              <p className="text-xs text-neutral-500 mt-0.5">
                This is exactly how institutional buyers and craft lovers will see your product.
              </p>
            </div>

            {/* Product Card Preview */}
            <div className="rounded-2xl overflow-hidden bg-white border border-neutral-200 shadow-sm">
              <div className="relative">
                <img
                  src={productPhoto}
                  alt={titleEn}
                  className="w-full h-52 object-cover"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-white/95 text-xs font-bold text-neutral-800 shadow-xs">
                  {category}
                </span>
              </div>

              <div className="p-4 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className={`font-bold text-neutral-900 ${isLarge ? 'text-lg' : 'text-base'}`}>
                      {titleEn}
                    </h3>
                    <p className="text-xs text-neutral-500">{titleHi}</p>
                  </div>
                  <span className="text-lg font-black text-neutral-900">
                    ₹{calculatedPrice.toLocaleString('en-IN')}
                  </span>
                </div>

                <p className="text-xs text-neutral-600 leading-relaxed">
                  {story}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {['Pure Silk', 'Zari Work', 'GI Tagged', 'Handloom'].map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-600 text-[11px] font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={handleAddToCatalog}
                className={`w-full py-3.5 rounded-full bg-[#FFBB00] hover:bg-[#F0B000] text-neutral-900 font-bold flex items-center justify-center gap-2 shadow-md shadow-amber-500/20 active:scale-[0.98] transition-transform ${
                  isLarge ? 'text-lg py-4' : 'text-base'
                }`}
              >
                <span>Add to My Catalog</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 7 / SUCCESS: Product Added */}
        {step === 7 && (
          <div className="flex-1 flex flex-col items-center justify-center text-center py-6 space-y-5">
            <div className="w-24 h-24 rounded-full bg-[#FFF7DB] flex items-center justify-center text-[#8A6200] shadow-sm animate-bounce">
              <Sparkles className="w-12 h-12 text-[#FFBB00]" />
            </div>

            <div>
              <h2 className={`font-black text-neutral-900 ${isLarge ? 'text-2xl' : 'text-xl'}`}>
                Product Added to Your Catalog!
              </h2>
              <p className="text-xs text-neutral-500 mt-2 max-w-xs mx-auto leading-relaxed">
                Your craft is now digitized and ready to share with B2B buyers and exhibitions.
              </p>
            </div>

            <div className="w-full space-y-3 pt-4">
              <button
                onClick={handleShareWhatsApp}
                className={`w-full py-3.5 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-white font-bold flex items-center justify-center gap-2 shadow-md shadow-green-600/20 active:scale-[0.98] transition-transform ${
                  isLarge ? 'text-lg py-4' : 'text-base'
                }`}
              >
                <Share2 className="w-5 h-5" />
                <span>Share on WhatsApp</span>
              </button>

              <button
                onClick={onGoToCatalog}
                className={`w-full py-3 rounded-full bg-white hover:bg-neutral-50 text-neutral-800 font-bold border border-neutral-300 flex items-center justify-center gap-2 transition-colors ${
                  isLarge ? 'text-base' : 'text-sm'
                }`}
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Go to My Catalog</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
