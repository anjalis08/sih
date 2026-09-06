import React, { useState } from 'react';
import { MapPin, Phone, CheckCircle2, ShoppingBag, Check, X } from 'lucide-react';
import { B2BOrder, TextSizeMode } from '../types';
import { StandardAppBar } from './StandardAppBar';

interface OrdersViewProps {
  orders: B2BOrder[];
  onUpdateOrderStatus: (orderId: string, newStatus: 'new' | 'in_progress' | 'completed') => void;
  onBack: () => void;
  showToast: (msg: string) => void;
  textSizeMode: TextSizeMode;
}

export const OrdersView: React.FC<OrdersViewProps> = ({
  orders,
  onUpdateOrderStatus,
  onBack,
  showToast,
  textSizeMode,
}) => {
  const [activeTab, setActiveTab] = useState<'new' | 'in_progress' | 'completed'>('new');
  const isLarge = textSizeMode === 'large';

  const newOrders = orders.filter((o) => o.status === 'new');
  const inProgressOrders = orders.filter((o) => o.status === 'in_progress');
  const completedOrders = orders.filter((o) => o.status === 'completed');

  const currentList =
    activeTab === 'new'
      ? newOrders
      : activeTab === 'in_progress'
      ? inProgressOrders
      : completedOrders;

  const handleAccept = (orderId: string) => {
    onUpdateOrderStatus(orderId, 'in_progress');
    showToast(`Accepted order ${orderId}! Added to In Progress.`);
  };

  const handleDispatch = (orderId: string) => {
    onUpdateOrderStatus(orderId, 'completed');
    showToast(`Order ${orderId} marked as completed!`);
  };

  return (
    <div className="flex-1 flex flex-col bg-[#FAFAFA] min-h-[620px] pb-10">
      <StandardAppBar
        title="B2B & Exhibition Orders"
        onBack={onBack}
        textSizeMode={textSizeMode}
      />

      {/* 3 Tabs */}
      <div className="bg-white border-b border-neutral-200 grid grid-cols-3 px-2">
        <button
          onClick={() => setActiveTab('new')}
          className={`py-3 text-xs font-bold border-b-2 flex items-center justify-center gap-1.5 transition-colors ${
            activeTab === 'new'
              ? 'border-[#FFBB00] text-neutral-900'
              : 'border-transparent text-neutral-400 hover:text-neutral-600'
          }`}
        >
          <span>New</span>
          <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${
            activeTab === 'new' ? 'bg-[#FFBB00] text-neutral-900' : 'bg-neutral-100 text-neutral-500'
          }`}>
            {newOrders.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('in_progress')}
          className={`py-3 text-xs font-bold border-b-2 flex items-center justify-center gap-1.5 transition-colors ${
            activeTab === 'in_progress'
              ? 'border-[#FFBB00] text-neutral-900'
              : 'border-transparent text-neutral-400 hover:text-neutral-600'
          }`}
        >
          <span>In Progress</span>
          <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${
            activeTab === 'in_progress' ? 'bg-[#FFBB00] text-neutral-900' : 'bg-neutral-100 text-neutral-500'
          }`}>
            {inProgressOrders.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('completed')}
          className={`py-3 text-xs font-bold border-b-2 flex items-center justify-center gap-1.5 transition-colors ${
            activeTab === 'completed'
              ? 'border-[#FFBB00] text-neutral-900'
              : 'border-transparent text-neutral-400 hover:text-neutral-600'
          }`}
        >
          <span>Completed</span>
          <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${
            activeTab === 'completed' ? 'bg-[#FFBB00] text-neutral-900' : 'bg-neutral-100 text-neutral-500'
          }`}>
            {completedOrders.length}
          </span>
        </button>
      </div>

      {/* Orders List */}
      <div className="p-4 flex-1 max-w-md mx-auto w-full space-y-3.5">
        {currentList.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <ShoppingBag className="w-12 h-12 text-neutral-300 stroke-[1.5] mb-2" />
            <p className="text-sm text-neutral-400 font-medium">No orders in this status</p>
          </div>
        ) : (
          currentList.map((order) => (
            <div
              key={order.id}
              className="p-4 rounded-2xl bg-white border border-neutral-200 shadow-xs space-y-3"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider block">
                    ORDER {order.id}
                  </span>
                  <h3 className={`font-bold text-neutral-900 ${isLarge ? 'text-base' : 'text-sm'}`}>
                    {order.buyerName}
                  </h3>
                  <span className="text-xs text-neutral-500">{order.buyerType}</span>
                </div>

                <div className="text-right">
                  <span className="text-lg font-black text-neutral-900 block">
                    ₹{order.amount.toLocaleString('en-IN')}
                  </span>
                  {order.status === 'new' && (
                    <span className="inline-block px-2 py-0.5 rounded-md bg-amber-100 text-[#8A6200] font-extrabold text-[10px]">
                      NEW
                    </span>
                  )}
                  {order.status === 'in_progress' && (
                    <span className="inline-block px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 font-extrabold text-[10px]">
                      PENDING
                    </span>
                  )}
                  {order.status === 'completed' && (
                    <span className="inline-block px-2 py-0.5 rounded-md bg-green-50 text-green-700 font-extrabold text-[10px]">
                      COMPLETED
                    </span>
                  )}
                </div>
              </div>

              <div className="border-t border-neutral-100 pt-2.5 space-y-1">
                <p className="text-xs font-semibold text-neutral-800">
                  {order.itemsText}
                </p>
                <div className="flex items-center gap-1 text-[11px] text-neutral-400">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{order.location}</span>
                </div>
                <div className="flex items-center gap-1 text-[11px] text-neutral-400">
                  <Phone className="w-3.5 h-3.5" />
                  <span>{order.phone}</span>
                </div>
              </div>

              {/* Status Specific Actions */}
              {order.status === 'new' && (
                <div className="pt-2 flex items-center gap-2">
                  <button
                    onClick={() => handleAccept(order.id)}
                    className="flex-1 py-2.5 rounded-xl bg-[#FFBB00] hover:bg-[#F0B000] text-neutral-900 font-bold text-xs flex items-center justify-center gap-1.5 shadow-xs"
                  >
                    <Check className="w-4 h-4" />
                    <span>Accept Order</span>
                  </button>
                  <button
                    onClick={() => showToast('Order declined')}
                    className="py-2.5 px-4 rounded-xl border border-neutral-300 hover:bg-neutral-50 text-neutral-600 font-bold text-xs flex items-center justify-center gap-1"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>Decline</span>
                  </button>
                </div>
              )}

              {order.status === 'in_progress' && (
                <div className="pt-2">
                  <button
                    onClick={() => handleDispatch(order.id)}
                    className="w-full py-2.5 rounded-xl bg-neutral-900 hover:bg-black text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-xs"
                  >
                    <CheckCircle2 className="w-4 h-4 text-green-400" />
                    <span>Mark as Dispatched / Completed</span>
                  </button>
                </div>
              )}

              {order.status === 'completed' && order.settlementNote && (
                <div className="p-2.5 rounded-xl bg-[#F0FDF4] border border-green-200 flex items-center gap-2 text-xs font-bold text-green-700">
                  <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                  <span>{order.settlementNote}</span>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};
