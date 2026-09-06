export type ScreenId =
  | 'onboarding'
  | 'language'
  | 'login'
  | 'profile_setup'
  | 'home'
  | 'ai_cataloging'
  | 'orders'
  | 'ask_help'
  | 'inventory'
  | 'catalog'
  | 'schemes'
  | 'profile'
  | 'growth_analytics'
  | 'collaboration_hub'
  | 'settings';

export type TextSizeMode = 'standard' | 'large';

export interface LanguageOption {
  code: string;
  nativeName: string;
  englishName: string;
}

export interface ArtisanProfile {
  fullName: string;
  dob: string;
  address: string;
  craftSpecialisation: string;
  avatarText: string;
  tier: string;
  cluster: string;
  catalogCount: number;
  catalogViews: number;
  revenue: string;
}

export interface ProductItem {
  id: string;
  titleEn: string;
  titleHi: string;
  category: string;
  provenance: string;
  price: number;
  stock: number;
  minPrice: number;
  image: string;
  story: string;
  tags: string[];
  stockStatus: 'good' | 'low';
}

export interface B2BOrder {
  id: string;
  buyerName: string;
  buyerType: string;
  location: string;
  phone: string;
  amount: number;
  status: 'new' | 'in_progress' | 'completed';
  itemsText: string;
  settlementNote?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'artisan' | 'ai';
  text: string;
  time: string;
}

export interface GovtScheme {
  id: string;
  title: string;
  ministry: string;
  badge: 'GOVT SCHEME' | 'TRADE FAIR' | 'NGO GRANT';
  deadline: string;
  benefitHighlight: string;
  description: string;
  linkText: string;
}
