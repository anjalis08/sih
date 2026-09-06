import React, { useState } from 'react';
import { ScreenId, TextSizeMode, LanguageOption, ArtisanProfile, ProductItem, B2BOrder } from './types';
import { INDIAN_LANGUAGES, INITIAL_PRODUCTS, INITIAL_ORDERS } from './data/mockData';
import { OnboardingView } from './components/OnboardingView';
import { LanguageView } from './components/LanguageView';
import { LoginView } from './components/LoginView';
import { ProfileSetupView } from './components/ProfileSetupView';
import { HomeDashboardView } from './components/HomeDashboardView';
import { AICatalogingView } from './components/AICatalogingView';
import { OrdersView } from './components/OrdersView';
import { AskHelpChatView } from './components/AskHelpChatView';
import { InventoryView } from './components/InventoryView';
import { CatalogView } from './components/CatalogView';
import { SchemesView } from './components/SchemesView';
import { ProfileView } from './components/ProfileView';
import { GrowthAnalyticsView } from './components/GrowthAnalyticsView';
import { CollaborationHubView } from './components/CollaborationHubView';
import { SettingsView } from './components/SettingsView';
import { BottomNavBar } from './components/BottomNavBar';
import { ToastNotification } from './components/ToastNotification';
import { FlutterCodeModal } from './components/FlutterCodeModal';
import { Code2, ChevronDown, Wifi, Battery, Signal, Type } from 'lucide-react';

export default function App() {
  // Navigation & Screen state
  const [currentScreen, setCurrentScreen] = useState<ScreenId>('onboarding');
  const [navigationHistory, setNavigationHistory] = useState<ScreenId[]>([]);
  const [languageOrigin, setLanguageOrigin] = useState<'onboarding' | 'settings'>('onboarding');

  // Preferences & App States
  const [textSizeMode, setTextSizeMode] = useState<TextSizeMode>('standard');
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageOption>(INDIAN_LANGUAGES[4]); // Bodo by default as in video
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showFlutterCodeModal, setShowFlutterCodeModal] = useState(false);

  // Artisan Profile State
  const [profile, setProfile] = useState<ArtisanProfile>({
    fullName: 'anjali',
    dob: '04-08-1988',
    address: 'House 42, Weavers Colony, Kabir Chaura, Varanasi, Uttar Pradesh - 221001',
    craftSpecialisation: 'Master Handloom Weaver & Banarasi Brocade Artisan',
    avatarText: 'a',
    tier: 'Silver Artisan Tier',
    cluster: 'Varanasi Handloom Cluster',
    catalogCount: 5,
    catalogViews: 342,
    revenue: '₹48.8K',
  });

  // Dynamic products & orders
  const [products, setProducts] = useState<ProductItem[]>(INITIAL_PRODUCTS);
  const [orders, setOrders] = useState<B2BOrder[]>(INITIAL_ORDERS);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  const navigateTo = (screen: ScreenId) => {
    setNavigationHistory((prev) => [...prev, currentScreen]);
    setCurrentScreen(screen);
  };

  const handleBack = () => {
    if (navigationHistory.length > 0) {
      const prev = navigationHistory[navigationHistory.length - 1];
      setNavigationHistory((hist) => hist.slice(0, -1));
      setCurrentScreen(prev);
    } else {
      setCurrentScreen('home');
    }
  };

  const handleSaveProfile = (updatedProfile: ArtisanProfile) => {
    setProfile(updatedProfile);
    showToast('Profile details saved! Welcome to your studio.');
    navigateTo('home');
  };

  const handleUpdateStock = (productId: string, delta: number) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === productId) {
          const newStock = Math.max(0, p.stock + delta);
          return {
            ...p,
            stock: newStock,
            stockStatus: newStock <= 3 ? 'low' : 'good',
          };
        }
        return p;
      })
    );
  };

  const handleUpdateOrderStatus = (orderId: string, newStatus: 'new' | 'in_progress' | 'completed') => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id === orderId) {
          return {
            ...o,
            status: newStatus,
            settlementNote:
              newStatus === 'completed'
                ? 'Delivered & Settled directly to artisan bank account'
                : undefined,
          };
        }
        return o;
      })
    );
  };

  const handleFinishCataloging = (newProduct: ProductItem) => {
    setProducts((prev) => [newProduct, ...prev]);
    setProfile((prev) => ({
      ...prev,
      catalogCount: prev.catalogCount + 1,
    }));
  };

  // Screens dropdown mapping for direct preview jumping
  const screenOptions: { id: ScreenId; label: string }[] = [
    { id: 'onboarding', label: '1. Onboarding Carousel' },
    { id: 'language', label: '2. Language Selection' },
    { id: 'login', label: '3. Login (No Guest)' },
    { id: 'profile_setup', label: '4. Profile Details Setup' },
    { id: 'home', label: '5. Home Dashboard (4 Cards)' },
    { id: 'ai_cataloging', label: '6. AI Studio (6 Steps + WhatsApp)' },
    { id: 'orders', label: '7. B2B & Exhibition Orders' },
    { id: 'ask_help', label: '8. Ask कलाMITRA AI (Chat)' },
    { id: 'inventory', label: '9. Craft Inventory Stock' },
    { id: 'catalog', label: '10. My Digital Catalog' },
    { id: 'schemes', label: '11. Government Schemes & Fairs' },
    { id: 'profile', label: '12. Artisan Profile' },
    { id: 'growth_analytics', label: '13. My Craft Growth & Analytics' },
    { id: 'collaboration_hub', label: '14. Artisan Collaboration Hub' },
    { id: 'settings', label: '15. Settings & Preferences' },
  ];

  const showBottomNav = [
    'home',
    'catalog',
    'schemes',
    'profile',
    'settings',
    'growth_analytics',
    'collaboration_hub',
  ].includes(currentScreen);

  return (
    <div className="min-h-screen bg-neutral-900 flex flex-col items-center justify-start sm:py-6 font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Top Helper Bar with Screen Selector, Easy Mode toggle & Flutter Code button */}
      <header className="w-full max-w-md px-3 py-2 flex items-center justify-between text-white border-b border-neutral-800 bg-neutral-900/90 backdrop-blur-xs sticky top-0 z-40 gap-2">
        <div className="relative flex items-center min-w-0 flex-1">
          <select
            value={currentScreen}
            onChange={(e) => setCurrentScreen(e.target.value as ScreenId)}
            className="w-full appearance-none bg-neutral-800/90 text-neutral-200 text-xs font-bold pl-2.5 pr-7 py-1.5 rounded-lg border border-neutral-700 hover:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400 cursor-pointer truncate"
          >
            {screenOptions.map((opt) => (
              <option key={opt.id} value={opt.id} className="bg-neutral-800 text-white">
                {opt.label}
              </option>
            ))}
          </select>
          <ChevronDown className="w-3.5 h-3.5 text-neutral-400 absolute right-2 pointer-events-none" />
        </div>

        <button
          onClick={() => {
            const nextMode = textSizeMode === 'standard' ? 'large' : 'standard';
            setTextSizeMode(nextMode);
            showToast(nextMode === 'large' ? 'Easy Mode: Large text & icon scaling active' : 'Standard text mode');
          }}
          className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold border transition-colors shrink-0 ${
            textSizeMode === 'large'
              ? 'bg-amber-400/20 text-amber-400 border-amber-400/60'
              : 'bg-neutral-800 text-neutral-300 border-neutral-700 hover:border-neutral-500'
          }`}
          title="Toggle Easy Mode (Large Text & Accessibility Scaling)"
        >
          <Type className="w-3.5 h-3.5" />
          <span className="hidden xs:inline sm:inline">Easy Mode</span>
          <span className={`text-[10px] px-1 py-0.2 rounded font-extrabold ${textSizeMode === 'large' ? 'bg-amber-400 text-neutral-950' : 'bg-neutral-700 text-neutral-400'}`}>
            {textSizeMode === 'large' ? 'ON' : 'OFF'}
          </span>
        </button>

        <button
          onClick={() => setShowFlutterCodeModal(true)}
          className="flex items-center gap-1.5 px-2.5 py-1.5 bg-[#FFBB00] hover:bg-[#F0B000] text-neutral-950 font-black text-xs rounded-lg shadow-sm transition-all active:scale-95 shrink-0"
        >
          <Code2 className="w-3.5 h-3.5" />
          <span>Flutter</span>
        </button>
      </header>

      {/* Main Mobile App Frame */}
      <main className="w-full max-w-md bg-white sm:rounded-[36px] shadow-2xl overflow-hidden flex flex-col min-h-[750px] sm:min-h-[780px] sm:my-4 border border-neutral-300 relative">
        {/* Phone Status Bar */}
        <div className="bg-white px-6 pt-3 pb-1 flex items-center justify-between text-neutral-800 text-xs font-semibold select-none z-20">
          <span>9:41</span>
          <div className="flex items-center gap-1.5">
            <Signal className="w-3.5 h-3.5" />
            <Wifi className="w-3.5 h-3.5" />
            <Battery className="w-4 h-4" />
          </div>
        </div>

        {/* Dynamic Screen View */}
        <div className="flex-1 flex flex-col overflow-y-auto">
          {currentScreen === 'onboarding' && (
            <OnboardingView
              onComplete={() => {
                setLanguageOrigin('onboarding');
                navigateTo('language');
              }}
              textSizeMode={textSizeMode}
            />
          )}

          {currentScreen === 'language' && (
            <LanguageView
              currentLanguage={selectedLanguage}
              onSelectLanguage={(lang) => setSelectedLanguage(lang)}
              onContinue={() => {
                showToast(`Language set to ${selectedLanguage.nativeName}`);
                if (languageOrigin === 'settings') {
                  setCurrentScreen('settings');
                } else {
                  navigateTo('login');
                }
              }}
              onBack={() => {
                if (languageOrigin === 'settings') {
                  setCurrentScreen('settings');
                } else {
                  setCurrentScreen('onboarding');
                }
              }}
              showBack={languageOrigin === 'settings'}
              textSizeMode={textSizeMode}
            />
          )}

          {currentScreen === 'login' && (
            <LoginView
              onLoginSuccess={() => {
                showToast('Welcome! Please confirm your profile details.');
                navigateTo('profile_setup');
              }}
              textSizeMode={textSizeMode}
            />
          )}

          {currentScreen === 'profile_setup' && (
            <ProfileSetupView
              profile={profile}
              onSaveProfile={handleSaveProfile}
              onBack={handleBack}
              textSizeMode={textSizeMode}
            />
          )}

          {currentScreen === 'home' && (
            <HomeDashboardView
              profile={profile}
              onNavigate={navigateTo}
              textSizeMode={textSizeMode}
            />
          )}

          {currentScreen === 'ai_cataloging' && (
            <AICatalogingView
              onBack={handleBack}
              onFinishCataloging={handleFinishCataloging}
              onGoToCatalog={() => navigateTo('catalog')}
              showToast={showToast}
              textSizeMode={textSizeMode}
            />
          )}

          {currentScreen === 'orders' && (
            <OrdersView
              orders={orders}
              onUpdateOrderStatus={handleUpdateOrderStatus}
              onBack={handleBack}
              showToast={showToast}
              textSizeMode={textSizeMode}
            />
          )}

          {currentScreen === 'ask_help' && (
            <AskHelpChatView
              onBack={handleBack}
              showToast={showToast}
              textSizeMode={textSizeMode}
            />
          )}

          {currentScreen === 'inventory' && (
            <InventoryView
              products={products}
              onUpdateStock={handleUpdateStock}
              onBack={handleBack}
              textSizeMode={textSizeMode}
            />
          )}

          {currentScreen === 'catalog' && (
            <CatalogView
              products={products}
              onBack={handleBack}
              showToast={showToast}
              textSizeMode={textSizeMode}
            />
          )}

          {currentScreen === 'schemes' && (
            <SchemesView
              onBack={handleBack}
              showToast={showToast}
              textSizeMode={textSizeMode}
            />
          )}

          {currentScreen === 'profile' && (
            <ProfileView
              onNavigate={navigateTo}
              onLogout={() => {
                showToast('Logged out of कलाMITRA');
                setCurrentScreen('login');
              }}
              onBack={handleBack}
              textSizeMode={textSizeMode}
            />
          )}

          {currentScreen === 'growth_analytics' && (
            <GrowthAnalyticsView
              onBack={handleBack}
              onNavigate={navigateTo}
              textSizeMode={textSizeMode}
            />
          )}

          {currentScreen === 'collaboration_hub' && (
            <CollaborationHubView
              onBack={handleBack}
              showToast={showToast}
              textSizeMode={textSizeMode}
            />
          )}

          {currentScreen === 'settings' && (
            <SettingsView
              profile={profile}
              currentLanguage={selectedLanguage}
              textSizeMode={textSizeMode}
              onToggleTextSizeMode={setTextSizeMode}
              onEditProfile={() => navigateTo('profile_setup')}
              onChangeLanguage={() => {
                setLanguageOrigin('settings');
                navigateTo('language');
              }}
              onBack={handleBack}
              showToast={showToast}
            />
          )}
        </div>

        {/* Bottom Navigation Bar */}
        {showBottomNav && (
          <BottomNavBar
            currentScreen={currentScreen}
            onNavigate={(screen) => setCurrentScreen(screen)}
            textSizeMode={textSizeMode}
          />
        )}

        {/* Global Floating Toast Notification */}
        <ToastNotification message={toastMessage} />
      </main>

      {/* Flutter Code Modal */}
      <FlutterCodeModal
        isOpen={showFlutterCodeModal}
        onClose={() => setShowFlutterCodeModal(false)}
      />
    </div>
  );
}
