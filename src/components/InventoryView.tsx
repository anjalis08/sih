import React from 'react';
import { Package, AlertTriangle, Plus, Minus } from 'lucide-react';
import { ProductItem, TextSizeMode } from '../types';
import { StandardAppBar } from './StandardAppBar';

interface InventoryViewProps {
  products: ProductItem[];
  onUpdateStock: (productId: string, delta: number) => void;
  onBack: () => void;
  textSizeMode: TextSizeMode;
}

export const InventoryView: React.FC<InventoryViewProps> = ({
  products,
  onUpdateStock,
  onBack,
  textSizeMode,
}) => {
  const isLarge = textSizeMode === 'large';
  const totalStock = products.reduce((acc, p) => acc + p.stock, 0);
  const lowStockCount = products.filter((p) => p.stock <= 3).length;

  return (
    <div className="flex-1 flex flex-col bg-[#FAFAFA] min-h-[620px] pb-10">
      <StandardAppBar
        title="Craft Inventory"
        onBack={onBack}
        textSizeMode={textSizeMode}
      />

      <div className="p-4 flex-1 max-w-md mx-auto w-full space-y-4">
        {/* Metric Cards */}
        <div className="grid grid-cols-2 gap-3">
          <div className="p-4 rounded-2xl bg-white border border-neutral-200 shadow-xs">
            <div className="flex items-center gap-1.5 text-xs text-neutral-500 font-bold mb-1">
              <Package className="w-4 h-4 text-neutral-400" />
              <span>Total Units</span>
            </div>
            <span className={`font-black text-neutral-900 block ${isLarge ? 'text-2xl' : 'text-xl'}`}>
              {totalStock} In Stock
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-neutral-200 shadow-xs">
            <div className="flex items-center gap-1.5 text-xs text-amber-600 font-bold mb-1">
              <AlertTriangle className="w-4 h-4 text-amber-500" />
              <span>Low Stock</span>
            </div>
            <span className={`font-black text-amber-600 block ${isLarge ? 'text-2xl' : 'text-xl'}`}>
              {lowStockCount} Products
            </span>
          </div>
        </div>

        {/* List Title */}
        <div className="pt-1">
          <h3 className={`font-bold text-neutral-900 ${isLarge ? 'text-lg' : 'text-base'}`}>
            Live Artisan Stock & Adjustments
          </h3>
        </div>

        {/* Product Stock List */}
        <div className="space-y-3">
          {products.map((product) => {
            const isLow = product.stock <= 3;
            return (
              <div
                key={product.id}
                className="p-3.5 rounded-2xl bg-white border border-neutral-200 shadow-xs flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={product.image}
                    alt={product.titleEn}
                    className="w-14 h-14 rounded-xl object-cover shrink-0 border border-neutral-100"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider truncate">
                        {product.category}
                      </span>
                      <span
                        className={`text-[9px] font-extrabold px-1.5 py-0.2 rounded-full ${
                          isLow
                            ? 'bg-amber-100 text-amber-700'
                            : 'bg-green-100 text-green-700'
                        }`}
                      >
                        {isLow ? '⚠ Low' : '✓ Good'}
                      </span>
                    </div>

                    <h4 className={`font-bold text-neutral-900 truncate ${isLarge ? 'text-sm' : 'text-xs'}`}>
                      {product.titleEn}
                    </h4>
                    <span className="text-xs font-semibold text-neutral-500">
                      ₹{product.price.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                {/* Stock Counter Controls */}
                <div className="flex items-center gap-2 shrink-0 bg-neutral-50 px-2 py-1.5 rounded-xl border border-neutral-200">
                  <button
                    onClick={() => onUpdateStock(product.id, -1)}
                    disabled={product.stock <= 0}
                    className="w-7 h-7 rounded-lg bg-white border border-neutral-200 flex items-center justify-center text-neutral-600 hover:bg-neutral-100 disabled:opacity-40 transition-colors"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className={`font-black text-neutral-900 min-w-[20px] text-center ${isLarge ? 'text-base' : 'text-sm'}`}>
                    {product.stock}
                  </span>
                  <button
                    onClick={() => onUpdateStock(product.id, 1)}
                    className="w-7 h-7 rounded-lg bg-[#FFBB00] text-neutral-900 flex items-center justify-center font-bold hover:bg-[#F0B000] transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5 stroke-[3]" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
