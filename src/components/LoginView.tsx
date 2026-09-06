import React, { useState } from 'react';
import { Smartphone, Lock, Eye, EyeOff, LogIn, UserPlus, ShieldCheck } from 'lucide-react';
import { TextSizeMode } from '../types';

interface LoginViewProps {
  onLoginSuccess: () => void;
  textSizeMode: TextSizeMode;
}

export const LoginView: React.FC<LoginViewProps> = ({ onLoginSuccess, textSizeMode }) => {
  const [identifier, setIdentifier] = useState('9876543210');
  const [password, setPassword] = useState('••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const isLarge = textSizeMode === 'large';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLoginSuccess();
  };

  return (
    <div className="flex-1 flex flex-col bg-white p-6 max-w-md mx-auto w-full min-h-[620px]">
      <div className="pt-2">
        <span className="text-[11px] font-extrabold tracking-widest text-[#8A6200] uppercase">
          कलाMITRA ARTISAN PORTAL
        </span>
        <h2 className={`font-black text-neutral-900 mt-1 ${isLarge ? 'text-2xl' : 'text-xl'}`}>
          Welcome to कलाMITRA
        </h2>
        <p className={`text-neutral-500 mt-1.5 leading-relaxed ${isLarge ? 'text-sm' : 'text-xs'}`}>
          Sign in to manage your handmade craft business, explore new B2B orders, and access government support.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        {/* Mobile or Email */}
        <div>
          <label className="block text-xs font-bold text-neutral-700 mb-1">
            Mobile Number or Email
          </label>
          <div className="relative">
            <Smartphone className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="Enter mobile number"
              required
              className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-neutral-300 text-sm font-medium text-neutral-900 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400"
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <label className="block text-xs font-bold text-neutral-700 mb-1">
            Password
          </label>
          <div className="relative">
            <Lock className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              required
              className="w-full pl-9 pr-10 py-2.5 rounded-xl border border-neutral-300 text-sm font-medium text-neutral-900 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          <div className="flex justify-end mt-1">
            <button
              type="button"
              className="text-[11px] font-bold text-amber-600 hover:text-amber-700"
            >
              Forgot Password?
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-3 space-y-3">
          <button
            type="submit"
            className={`w-full py-3.5 rounded-full bg-[#FFBB00] hover:bg-[#F0B000] text-neutral-900 font-bold flex items-center justify-center gap-2 shadow-md shadow-amber-500/20 active:scale-[0.98] transition-transform ${
              isLarge ? 'text-lg py-4' : 'text-base'
            }`}
          >
            <LogIn className="w-5 h-5" />
            <span>Login</span>
          </button>

          <button
            type="button"
            onClick={onLoginSuccess}
            className={`w-full py-3 rounded-full bg-white hover:bg-neutral-50 text-neutral-800 font-bold border border-neutral-300 flex items-center justify-center gap-2 transition-colors ${
              isLarge ? 'text-base' : 'text-sm'
            }`}
          >
            <UserPlus className="w-4 h-4" />
            <span>Create Account</span>
          </button>
        </div>
      </form>

      {/* Security Banner */}
      <div className="mt-8 p-3.5 rounded-xl bg-[#FFF9E6] border border-amber-200/70 flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <p className="text-[11px] text-[#8A6200] leading-relaxed">
          Verified artisan accounts ensure direct payment settlement and access to government grant portals.
        </p>
      </div>
    </div>
  );
};
