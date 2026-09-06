import React, { useState } from 'react';
import { Volume2, Send, Mic, Sparkles } from 'lucide-react';
import { ChatMessage, TextSizeMode } from '../types';
import { StandardAppBar } from './StandardAppBar';

interface AskHelpChatViewProps {
  onBack: () => void;
  showToast: (msg: string) => void;
  textSizeMode: TextSizeMode;
}

export const AskHelpChatView: React.FC<AskHelpChatViewProps> = ({
  onBack,
  showToast,
  textSizeMode,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'ai',
      text: 'Namaste Priya ji! I am कलाMITRA AI Sarthi, your virtual craft advisor. How can I assist your artisan business today?',
      time: '10:00 AM',
    },
    {
      id: 'msg-2',
      sender: 'artisan',
      text: 'How do I take sharp photos of my handloom sarees with low natural light?',
      time: '10:02 AM',
    },
    {
      id: 'msg-3',
      sender: 'ai',
      text: 'Use morning window light placed at a 45° angle. Avoid flashlight, which causes glare on zari. कलाMITRA AI Studio will automatically clean the background!',
      time: '10:02 AM',
    },
  ]);

  const [inputVal, setInputVal] = useState('');
  const isLarge = textSizeMode === 'large';

  const quickChips = [
    '📷 Photography Tips',
    '🏷️ Pricing Calculation',
    '📜 GI Tag Certification',
    '🧵 Raw Material Sourcing',
    '🏛️ Govt Subsidies',
  ];

  const handleSend = (textToSend?: string) => {
    const text = textToSend || inputVal;
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'artisan',
      text,
      time: 'Just now',
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal('');

    setTimeout(() => {
      let replyText = 'For authentic Banarasi brocade, ensure your weave density is at least 120 ends per inch to qualify for the GI tag authentication certificate.';
      if (text.toLowerCase().includes('pricing') || text.toLowerCase().includes('calculation')) {
        replyText = 'Always factor your hours at minimum ₹65/hour + 35% reserve margin. Fair trade buyers from Delhi & Mumbai appreciate transparent wage breakdowns.';
      } else if (text.toLowerCase().includes('subsidies') || text.toLowerCase().includes('govt')) {
        replyText = 'Under PM Vishwakarma, you are eligible for a ₹15,000 modern toolkit incentive and 5% interest collateral-free working capital loan.';
      }

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: replyText,
        time: 'Just now',
      };
      setMessages((prev) => [...prev, aiMsg]);
    }, 600);
  };

  return (
    <div className="flex-1 flex flex-col bg-white min-h-[620px] pb-4">
      <StandardAppBar
        title="Ask कलाMITRA AI"
        onBack={onBack}
        actions={
          <button
            onClick={() => showToast('Audio explanation speaking...')}
            className="p-1.5 text-neutral-600 hover:text-amber-600 transition-colors"
          >
            <Volume2 className="w-5 h-5" />
          </button>
        }
        textSizeMode={textSizeMode}
      />

      {/* Quick Prompts Chips */}
      <div className="px-3 py-2 border-b border-neutral-100 flex items-center gap-2 overflow-x-auto no-scrollbar bg-neutral-50/50">
        {quickChips.map((chip) => (
          <button
            key={chip}
            onClick={() => handleSend(chip)}
            className="px-3 py-1 rounded-full bg-[#FFF9E6] border border-amber-300 text-[#8A6200] text-[11px] font-bold whitespace-nowrap hover:bg-amber-100/60 transition-colors shrink-0"
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Messages Thread */}
      <div className="flex-1 p-4 overflow-y-auto space-y-3.5 max-w-md mx-auto w-full">
        {messages.map((msg) => {
          const isAi = msg.sender === 'ai';
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isAi ? 'items-start' : 'items-end'}`}
            >
              <div
                className={`p-3.5 rounded-2xl max-w-[85%] leading-relaxed ${
                  isAi
                    ? 'bg-[#FFFBEA] border border-[#FFE799] text-neutral-900 rounded-tl-xs'
                    : 'bg-neutral-900 text-white rounded-tr-xs'
                }`}
              >
                {isAi && (
                  <div className="flex items-center gap-1 text-[10px] font-black text-amber-700 uppercase tracking-wider mb-1">
                    <Sparkles className="w-3 h-3" />
                    <span>कलाMITRA AI ADVISOR</span>
                  </div>
                )}
                <p className={`font-medium ${isLarge ? 'text-sm' : 'text-xs'}`}>
                  {msg.text}
                </p>
              </div>
              <span className="text-[10px] text-neutral-400 mt-1 px-1">{msg.time}</span>
            </div>
          );
        })}
      </div>

      {/* Input Bar */}
      <div className="p-3 border-t border-neutral-200 bg-white max-w-md mx-auto w-full">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <button
            type="button"
            onClick={() => handleSend('How do I apply for GI tag in Varanasi?')}
            className="w-10 h-10 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 hover:bg-amber-100"
          >
            <Mic className="w-5 h-5" />
          </button>

          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Ask anything in Hindi or English..."
            className="flex-1 px-4 py-2.5 rounded-full bg-neutral-100 text-xs font-medium text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-amber-400"
          />

          <button
            type="submit"
            className="w-10 h-10 rounded-full bg-[#FFBB00] text-neutral-900 flex items-center justify-center shrink-0 hover:bg-[#F0B000] shadow-xs"
          >
            <Send className="w-4 h-4 ml-0.5" />
          </button>
        </form>
      </div>
    </div>
  );
};
