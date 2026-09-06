import React, { useState } from 'react';
import { Search, Download, Share2, X, Sparkles } from 'lucide-react';
import { ProductItem, TextSizeMode } from '../types';
import { StandardAppBar } from './StandardAppBar';

interface CatalogViewProps {
  products: ProductItem[];
  onBack: () => void;
  showToast: (msg: string) => void;
  textSizeMode: TextSizeMode;
}

export const CatalogView: React.FC<CatalogViewProps> = ({
  products,
  onBack,
  showToast,
  textSizeMode,
}) => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const isLarge = textSizeMode === 'large';

  const categories = ['All', 'Handloom Weaving', 'Terracotta Pottery', 'Woodcraft', 'Block Printing', 'Metal Craft'];

  const filtered = products.filter((p) => {
    const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch =
      p.titleEn.toLowerCase().includes(search.toLowerCase()) ||
      p.titleHi.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase()) ||
      p.provenance.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleShare = (item: ProductItem) => {
    showToast('Product link copied for WhatsApp sharing!');
    if (navigator.share) {
      navigator.share({
        title: item.titleEn,
        text: `Explore authentic handcrafted ${item.titleEn} (₹${item.price}) by Master Artisan on कलाMITRA`,
        url: window.location.href,
      }).catch(() => {});
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-[#FAFAFA] min-h-[620px] pb-10 relative">
      <StandardAppBar
        title="My Digital Catalog"
        onBack={onBack}
        actions={
          <button
            onClick={() => showToast('Digital Catalog PDF downloaded!')}
            className="p-1.5 text-neutral-600 hover:text-amber-600 transition-colors"
          >
            <Download className="w-5 h-5" />
          </button>
        }
        textSizeMode={textSizeMode}
      />

      <div className="p-4 flex-1 max-w-md mx-auto w-full space-y-3">
        {/* Search */}
        <div className="relative">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search craft, silk, terracotta, GI tag..."
            className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white border border-neutral-200 text-xs font-medium text-neutral-800 focus:ring-2 focus:ring-amber-400 focus:outline-none shadow-2xs"
          />
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors shrink-0 ${
                  isSelected
                    ? 'bg-neutral-900 text-white shadow-xs'
                    : 'bg-white text-neutral-600 border border-neutral-200 hover:bg-neutral-50'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Product Cards List */}
        <div className="space-y-4 pt-1">
          {filtered.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedProduct(item)}
              className="rounded-2xl bg-white border border-neutral-200 overflow-hidden shadow-xs hover:shadow-md transition-all cursor-pointer group"
            >
              <div className="relative">
                <img
                  src={item.image}
                  alt={item.titleEn}
                  className="w-full h-48 object-cover group-hover:scale-101 transition-transform"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-white/95 text-[11px] font-bold text-neutral-800 shadow-xs">
                  {item.category}
                </span>
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-[#FFBB00] text-xs font-black text-neutral-900 shadow-xs">
                  ₹{item.price.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="p-4">
                <h4 className={`font-bold text-neutral-900 ${isLarge ? 'text-base' : 'text-sm'}`}>
                  {item.titleEn}
                </h4>
                <p className="text-xs text-neutral-400 mt-0.5">{item.titleHi}</p>

                <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-neutral-100 text-xs">
                  <span className="inline-flex items-center gap-1 text-[#8A6200] font-bold text-[11px] bg-amber-50 px-2 py-0.5 rounded-md">
                    <Sparkles className="w-3 h-3" />
                    <span>GI Authenticated</span>
                  </span>
                  <span className="text-neutral-500 font-medium">
                    Stock: {item.stock}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Product Detail Modal (as shown in video frames 01:25 - 01:28) */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/50 backdrop-blur-xs">
          <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl max-h-[90vh] overflow-y-auto shadow-2xl p-5 border border-neutral-200">
            <div className="relative mb-3">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.titleEn}
                className="w-full h-56 object-cover rounded-2xl"
              />
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-neutral-700 flex items-center justify-center shadow-md hover:bg-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xs font-bold text-amber-600 block uppercase tracking-wider">
                    {selectedProduct.category}
                  </span>
                  <h3 className={`font-black text-neutral-900 ${isLarge ? 'text-lg' : 'text-base'}`}>
                    {selectedProduct.titleEn}
                  </h3>
                  <p className="text-xs text-neutral-400">{selectedProduct.titleHi}</p>
                </div>
                <span className="text-xl font-black text-neutral-900">
                  ₹{selectedProduct.price.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-100">
                <span className="text-[11px] font-bold text-neutral-500 block mb-1">
                  Craft Story & Technique
                </span>
                <p className="text-xs text-neutral-700 leading-relaxed">
                  {selectedProduct.story}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {selectedProduct.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-full bg-neutral-100 text-neutral-700 text-xs font-semibold"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              <div className="pt-3 space-y-2">
                <button
                  onClick={() => handleShare(selectedProduct)}
                  className="w-full py-3 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-xs"
                >
                  <Share2 className="w-4 h-4" />
                  <span>Share on WhatsApp</span>
                </button>
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="w-full py-2.5 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-bold text-xs"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
