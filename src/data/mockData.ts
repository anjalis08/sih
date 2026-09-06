import { LanguageOption, ProductItem, B2BOrder, GovtScheme } from '../types';

export const INDIAN_LANGUAGES: LanguageOption[] = [
  { code: 'en', nativeName: 'English', englishName: 'English' },
  { code: 'hi', nativeName: 'हिन्दी', englishName: 'Hindi' },
  { code: 'as', nativeName: 'অসমীয়া', englishName: 'Assamese' },
  { code: 'bn', nativeName: 'বাংলা', englishName: 'Bengali' },
  { code: 'brx', nativeName: 'बड़ो', englishName: 'Bodo' },
  { code: 'doi', nativeName: 'डोगरी', englishName: 'Dogri' },
  { code: 'gu', nativeName: 'ગુજરાતી', englishName: 'Gujarati' },
  { code: 'kn', nativeName: 'ಕನ್ನಡ', englishName: 'Kannada' },
  { code: 'ks', nativeName: 'कश्मीरी', englishName: 'Kashmiri' },
  { code: 'kok', nativeName: 'कोंकणी', englishName: 'Konkani' },
  { code: 'mr', nativeName: 'मराठी', englishName: 'Marathi' },
  { code: 'ta', nativeName: 'தமிழ்', englishName: 'Tamil' },
  { code: 'te', nativeName: 'తెలుగు', englishName: 'Telugu' },
  { code: 'pa', nativeName: 'ਪੰਜਾਬੀ', englishName: 'Punjabi' },
];

export const INITIAL_PRODUCTS: ProductItem[] = [
  {
    id: 'prod-1',
    titleEn: 'Handwoven Banarasi Katan Silk Saree',
    titleHi: 'हाथ से बुनी बनारसी कातान सिल्क साड़ी',
    category: 'Handloom Weaving',
    provenance: 'Banarasi Silk',
    price: 6939,
    stock: 5,
    minPrice: 5140,
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&auto=format&fit=crop&q=80',
    story: 'Authentic hand-loomed pure Katan silk with gold Zari floral motifs (Kadhwa technique). Woven over 14 days by Varanasi master artisan.',
    tags: ['Pure Silk', 'Zari Work', 'GI Tagged', 'Handloom'],
    stockStatus: 'good'
  },
  {
    id: 'prod-2',
    titleEn: 'Handwoven Banarasi Katan Silk Saree',
    titleHi: 'हाथ से बुनी बनारसी कातान सिल्क साड़ी',
    category: 'Handloom Weaving',
    provenance: 'Banarasi Silk',
    price: 6850,
    stock: 8,
    minPrice: 5000,
    image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=600&auto=format&fit=crop&q=80',
    story: 'Pure mulberry silk saree with royal peacock buta and traditional golden pallu.',
    tags: ['Mulberry Silk', 'Peacock Buta', 'GI Authenticated'],
    stockStatus: 'good'
  },
  {
    id: 'prod-3',
    titleEn: 'Handmade Terracotta Decorative Urli',
    titleHi: 'हस्तनिर्मित टेराकोटा पारंपरिक उरली',
    category: 'Terracotta Pottery',
    provenance: 'Gorakhpur Clay Pottery',
    price: 1250,
    stock: 14,
    minPrice: 850,
    image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=600&auto=format&fit=crop&q=80',
    story: 'Natural kiln-baked terracotta bowl with hand-etched lotus petal borders. Ideal for floating blossoms and festive brass lamps.',
    tags: ['Natural Clay', 'Kiln Baked', 'GI Tagged', 'Eco-Friendly'],
    stockStatus: 'good'
  },
  {
    id: 'prod-4',
    titleEn: 'Channapatna Non-Toxic Woodcraft Toys',
    titleHi: 'चन्नापटना प्राकृतिक लकड़ी के खिलौने',
    category: 'Woodcraft',
    provenance: 'Channapatna Karnataka',
    price: 890,
    stock: 22,
    minPrice: 620,
    image: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=600&auto=format&fit=crop&q=80',
    story: 'Handcrafted ivory wood toys polished with organic vegetable dyes. Certified child-safe, non-toxic traditional craft.',
    tags: ['Ivory Wood', 'Natural Lacquer', 'GI Certified'],
    stockStatus: 'good'
  },
  {
    id: 'prod-5',
    titleEn: 'Jaipur Hand Block Printed Cotton Bedsheet',
    titleHi: 'जयपुर हैंड ब्लॉक प्रिंटेड सूती चादर',
    category: 'Block Printing',
    provenance: 'Sanganer Rajasthan',
    price: 950,
    stock: 3,
    minPrice: 700,
    image: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=600&auto=format&fit=crop&q=80',
    story: '100% natural cambric cotton dyed with natural indigo and hand carved teakwood blocks in Sanganeri motif.',
    tags: ['Hand Block', 'Indigo Dye', 'Pure Cotton'],
    stockStatus: 'low'
  },
  {
    id: 'prod-6',
    titleEn: 'Dhokra Lost-Wax Cast Brass Figurine',
    titleHi: 'ढोकरा लॉस्ट-वैक्स कांस्य मूर्ति',
    category: 'Metal Craft',
    provenance: 'Bastar Bell Metal',
    price: 2400,
    stock: 5,
    minPrice: 1800,
    image: 'https://images.unsplash.com/photo-1582562124811-c09040d0a901?w=600&auto=format&fit=crop&q=80',
    story: '4,000-year-old tribal metallurgical art using non-ferrous metal casting through wax replica moulds.',
    tags: ['Bell Metal', 'Lost-Wax', 'Tribal Art'],
    stockStatus: 'good'
  }
];

export const INITIAL_ORDERS: B2BOrder[] = [
  {
    id: '#ORD-9421',
    buyerName: 'Hastkala Heritage Emporium',
    buyerType: 'B2B Retailer (New Delhi)',
    location: 'Connaught Place, New Delhi',
    phone: '+91 91234 56789',
    amount: 27400,
    status: 'new',
    itemsText: '4 × Handwoven Banarasi Katan Silk Saree',
  },
  {
    id: '#ORD-9388',
    buyerName: 'Sanskriti Handlooms Collective',
    buyerType: 'Exhibition Consignment (Ahmedabad)',
    location: 'C.G. Road, Ahmedabad',
    phone: '+91 98760 11223',
    amount: 11400,
    status: 'in_progress',
    itemsText: '2 × Handwoven Banarasi Katan Silk Saree',
  },
  {
    id: '#ORD-9210',
    buyerName: 'Dastkar Craft Council',
    buyerType: 'Exhibition Consignment',
    location: 'Kisan Haat, Andheria Modh, New Delhi',
    phone: '+91 94433 22110',
    amount: 10000,
    status: 'completed',
    itemsText: '8 × Handmade Terracotta Decorative Urli',
    settlementNote: 'Delivered & Settled directly to artisan bank account'
  }
];

export const GOVT_SCHEMES: GovtScheme[] = [
  {
    id: 'scheme-1',
    title: 'PM Vishwakarma Scheme - Tool Kit & Credit',
    ministry: 'Ministry of Micro, Small and Medium Enterprises (MSME)',
    badge: 'GOVT SCHEME',
    deadline: 'Open All Year 2026',
    benefitHighlight: '₹15,000 Tool Incentive + Collateral-Free ₹3 Lakh Loan at 5%',
    description: 'End-to-end support for traditional artisans including modern toolkits, digital transaction incentives, and skill training.',
    linkText: 'View Details & Apply ↗'
  },
  {
    id: 'scheme-2',
    title: 'Surajkund International Crafts Mela 2026',
    ministry: 'Haryana Tourism & Ministry of Textiles',
    badge: 'TRADE FAIR',
    deadline: 'November 15, 2026',
    benefitHighlight: 'Free Stall Space + Daily TA/DA Allowance for Master Weavers',
    description: "World's largest craft fair attracting 1.5 million visitors and international buyers. Direct showcase for authentic handmade textiles.",
    linkText: 'View Details & Apply ↗'
  },
  {
    id: 'scheme-3',
    title: 'One District One Product (ODOP) Export Drive',
    ministry: 'Invest India & Ministry of Commerce',
    badge: 'GOVT SCHEME',
    deadline: 'December 31, 2026',
    benefitHighlight: 'Direct Buyer-Seller Meets + Packaging Subsidy',
    description: 'Empowers Varanasi Silk artisans to connect directly with luxury boutique buyers across Europe and Japan.',
    linkText: 'View Details & Apply ↗'
  },
  {
    id: 'scheme-4',
    title: 'SEWA Artisan Digital Empowerment Grant',
    ministry: "Self-Employed Women's Association (SEWA)",
    badge: 'NGO GRANT',
    deadline: 'October 30, 2026',
    benefitHighlight: '₹25,000 Micro-Grant for Raw Materials & Smartphone',
    description: 'Targeted support for female rural artisans to purchase high-quality organic yarn and digital inventory tools.',
    linkText: 'View Details & Apply ↗'
  }
];
