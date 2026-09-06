export interface FlutterFile {
  path: string;
  category: 'config' | 'theme' | 'state' | 'models' | 'widgets' | 'navigation' | 'screens';
  code: string;
}

export const FLUTTER_CODE_FILES: FlutterFile[] = [
  {
    path: 'pubspec.yaml',
    category: 'config',
    code: `name: kalamitra_artisan
description: "कलाMITRA - AI-Powered Artisan Cataloging, Fair-Wage Pricing & B2B Portal"
publish_to: 'none'
version: 1.0.0+1

environment:
  sdk: '>=3.0.0 <4.0.0'

dependencies:
  flutter:
    sdk: flutter
  google_fonts: ^6.2.1
  provider: ^6.1.2
  lucide_icons: ^0.252.0
  intl: ^0.19.0
  cached_network_image: ^3.3.1
  share_plus: ^10.0.2

dev_dependencies:
  flutter_test:
    sdk: flutter
  flutter_lints: ^3.0.0

flutter:
  uses-material-design: true
`
  },
  {
    path: 'lib/theme/app_theme.dart',
    category: 'theme',
    code: `import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

class AppColors {
  static const Color primaryGold = Color(0xFFFFBB00);
  static const Color primaryGoldDark = Color(0xFFE5A800);
  static const Color primaryGoldLight = Color(0xFFFFF7DB);
  static const Color background = Color(0xFFFAFAFA);
  static const Color surface = Color(0xFFFFFFFF);
  static const Color textDark = Color(0xFF1E1E1E);
  static const Color textMuted = Color(0xFF666666);
  static const Color borderLight = Color(0xFFECECEC);
  static const Color successGreen = Color(0xFF2E7D32);
  static const Color tagYellowBg = Color(0xFFFFF9E6);
  static const Color tagYellowText = Color(0xFF8A6200);
}

class AppTheme {
  static ThemeData get lightTheme {
    return ThemeData(
      useMaterial3: true,
      scaffoldBackgroundColor: AppColors.background,
      colorScheme: ColorScheme.fromSeed(
        seedColor: AppColors.primaryGold,
        primary: AppColors.primaryGold,
        surface: AppColors.surface,
        onPrimary: AppColors.textDark,
      ),
      textTheme: GoogleFonts.plusJakartaSansTextTheme().copyWith(
        displayLarge: GoogleFonts.plusJakartaSans(
          fontSize: 26,
          fontWeight: FontWeight.w700,
          color: AppColors.textDark,
        ),
        headlineMedium: GoogleFonts.plusJakartaSans(
          fontSize: 20,
          fontWeight: FontWeight.w700,
          color: AppColors.textDark,
        ),
        titleMedium: GoogleFonts.plusJakartaSans(
          fontSize: 16,
          fontWeight: FontWeight.w600,
          color: AppColors.textDark,
        ),
        bodyLarge: GoogleFonts.plusJakartaSans(
          fontSize: 16,
          fontWeight: FontWeight.w400,
          color: AppColors.textDark,
        ),
        bodyMedium: GoogleFonts.plusJakartaSans(
          fontSize: 14,
          fontWeight: FontWeight.w400,
          color: AppColors.textMuted,
        ),
      ),
      elevatedButtonTheme: ElevatedButtonThemeData(
        style: ElevatedButton.styleFrom(
          backgroundColor: AppColors.primaryGold,
          foregroundColor: AppColors.textDark,
          elevation: 0,
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(30),
          ),
          padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 16),
          textStyle: GoogleFonts.plusJakartaSans(
            fontSize: 16,
            fontWeight: FontWeight.w700,
          ),
        ),
      ),
    );
  }
}
`
  },
  {
    path: 'lib/state/easy_mode_state.dart',
    category: 'state',
    code: `import 'package:flutter/material.dart';

class EasyModeState extends ChangeNotifier {
  bool _isEasyMode = false;
  String _selectedLanguageCode = 'brx'; // Default Bodo as shown in video
  String _selectedLanguageName = 'बड़ो (Bodo)';

  bool get isEasyMode => _isEasyMode;
  String get selectedLanguageCode => _selectedLanguageCode;
  String get selectedLanguageName => _selectedLanguageName;

  double get scaleFactor => _isEasyMode ? 1.25 : 1.0;
  double get iconScale => _isEasyMode ? 1.3 : 1.0;
  double get buttonPaddingScale => _isEasyMode ? 1.2 : 1.0;

  void toggleEasyMode(bool value) {
    _isEasyMode = value;
    notifyListeners();
  }

  void setLanguage(String code, String name) {
    _selectedLanguageCode = code;
    _selectedLanguageName = name;
    notifyListeners();
  }
}
`
  },
  {
    path: 'lib/models/models.dart',
    category: 'models',
    code: `class ArtisanProfile {
  final String name;
  final String craftSpecialisation;
  final String address;
  final String dob;

  ArtisanProfile({
    required this.name,
    required this.craftSpecialisation,
    required this.address,
    required this.dob,
  });
}

class CraftProduct {
  final String id;
  final String titleEn;
  final String titleHi;
  final String category;
  final String craftProvenance;
  final double price;
  final double minPrice;
  int stock;
  final String imageUrl;
  final String story;
  final List<String> tags;

  CraftProduct({
    required this.id,
    required this.titleEn,
    required this.titleHi,
    required this.category,
    required this.craftProvenance,
    required this.price,
    required this.minPrice,
    required this.stock,
    required this.imageUrl,
    required this.story,
    required this.tags,
  });
}

class B2BOrderModel {
  final String id;
  final String buyerName;
  final String buyerType;
  final String location;
  final String phone;
  final double amount;
  String status; // 'new', 'in_progress', 'completed'
  final String itemsText;
  final String? settlementNote;

  B2BOrderModel({
    required this.id,
    required this.buyerName,
    required this.buyerType,
    required this.location,
    required this.phone,
    required this.amount,
    required this.status,
    required this.itemsText,
    this.settlementNote,
  });
}
`
  },
  {
    path: 'lib/widgets/custom_app_bar.dart',
    category: 'widgets',
    code: `import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../state/easy_mode_state.dart';
import '../theme/app_theme.dart';

class CustomAppBar extends StatelessWidget implements PreferredSizeWidget {
  final String title;
  final bool showBackButton;
  final List<Widget>? actions;
  final VoidCallback? onBack;

  const CustomAppBar({
    Key? key,
    required this.title,
    this.showBackButton = true,
    this.actions,
    this.onBack,
  }) : super(key: key);

  @override
  Size get preferredSize => const Size.fromHeight(60);

  @override
  Widget build(BuildContext context) {
    final easyMode = Provider.of<EasyModeState>(context);

    return AppBar(
      backgroundColor: AppColors.surface,
      elevation: 0,
      scrolledUnderElevation: 0,
      centerTitle: true,
      leading: showBackButton
          ? TextButton.icon(
              onPressed: onBack ?? () => Navigator.maybePop(context),
              icon: Icon(
                Icons.arrow_back_ios_new,
                size: 16 * easyMode.iconScale,
                color: AppColors.primaryGoldDark,
              ),
              label: Text(
                'Back',
                style: TextStyle(
                  color: AppColors.primaryGoldDark,
                  fontSize: 14 * easyMode.scaleFactor,
                  fontWeight: FontWeight.bold,
                ),
              ),
            )
          : null,
      leadingWidth: 84,
      title: Text(
        title,
        style: TextStyle(
          fontSize: 17 * easyMode.scaleFactor,
          fontWeight: FontWeight.w700,
          color: AppColors.textDark,
        ),
      ),
      actions: actions,
      bottom: PreferredSize(
        preferredSize: const Size.fromHeight(1),
        child: Container(
          color: AppColors.borderLight,
          height: 1,
        ),
      ),
    );
  }
}
`
  },
  {
    path: 'lib/widgets/primary_button.dart',
    category: 'widgets',
    code: `import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../state/easy_mode_state.dart';
import '../theme/app_theme.dart';

class PrimaryButton extends StatelessWidget {
  final String label;
  final VoidCallback onPressed;
  final IconData? icon;
  final bool isSecondary;
  final bool fullWidth;

  const PrimaryButton({
    Key? key,
    required this.label,
    required this.onPressed,
    this.icon,
    this.isSecondary = false,
    this.fullWidth = true,
  }) : super(key: key);

  @override
  Widget build(BuildContext context) {
    final easyMode = Provider.of<EasyModeState>(context);

    final widgetChild = Row(
      mainAxisAlignment: MainAxisAlignment.center,
      mainAxisSize: fullWidth ? MainAxisSize.max : MainAxisSize.min,
      children: [
        if (icon != null) ...[
          Icon(icon, size: 20 * easyMode.iconScale, color: isSecondary ? AppColors.textDark : AppColors.textDark),
          const SizedBox(width: 8),
        ],
        Text(
          label,
          style: TextStyle(
            fontSize: (isSecondary ? 15 : 16) * easyMode.scaleFactor,
            fontWeight: FontWeight.w700,
            color: AppColors.textDark,
          ),
        ),
      ],
    );

    return SizedBox(
      width: fullWidth ? double.infinity : null,
      height: (isSecondary ? 50 : 56) * easyMode.buttonPaddingScale,
      child: isSecondary
          ? OutlinedButton(
              onPressed: onPressed,
              style: OutlinedButton.styleFrom(
                side: const BorderSide(color: AppColors.borderLight, width: 1.5),
                shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(30)),
              ),
              child: widgetChild,
            )
          : ElevatedButton(
              onPressed: onPressed,
              style: ElevatedButton.styleFrom(
                backgroundColor: AppColors.primaryGold,
                shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(30)),
              ),
              child: widgetChild,
            ),
    );
  }
}
`
  },
  {
    path: 'lib/main.dart',
    category: 'navigation',
    code: `import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'theme/app_theme.dart';
import 'state/easy_mode_state.dart';
import 'screens/onboarding_screen.dart';
import 'screens/language_screen.dart';
import 'screens/login_screen.dart';
import 'screens/profile_setup_screen.dart';
import 'screens/home_dashboard_screen.dart';
import 'screens/ai_cataloging_screen.dart';
import 'screens/orders_screen.dart';
import 'screens/ask_help_chat_screen.dart';
import 'screens/inventory_screen.dart';
import 'screens/catalog_screen.dart';
import 'screens/schemes_screen.dart';
import 'screens/profile_screen.dart';
import 'screens/growth_analytics_screen.dart';
import 'screens/collaboration_hub_screen.dart';
import 'screens/settings_screen.dart';

void main() {
  runApp(
    MultiProvider(
      providers: [
        ChangeNotifierProvider(create: (_) => EasyModeState()),
      ],
      child: const KalaMitraApp(),
    ),
  );
}

class KalaMitraApp extends StatelessWidget {
  const KalaMitraApp({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'कलाMITRA',
      debugShowCheckedModeBanner: false,
      theme: AppTheme.lightTheme,
      initialRoute: '/onboarding',
      routes: {
        '/onboarding': (context) => const OnboardingScreen(),
        '/language': (context) => const LanguageScreen(),
        '/login': (context) => const LoginScreen(),
        '/profile_setup': (context) => const ProfileSetupScreen(),
        '/home': (context) => const HomeDashboardScreen(),
        '/ai_cataloging': (context) => const AICatalogingScreen(),
        '/orders': (context) => const OrdersScreen(),
        '/ask_help': (context) => const AskHelpChatScreen(),
        '/inventory': (context) => const InventoryScreen(),
        '/catalog': (context) => const CatalogScreen(),
        '/schemes': (context) => const SchemesScreen(),
        '/profile': (context) => const ProfileScreen(),
        '/growth_analytics': (context) => const GrowthAnalyticsScreen(),
        '/collaboration_hub': (context) => const CollaborationHubScreen(),
        '/settings': (context) => const SettingsScreen(),
      },
    );
  }
}
`
  },
  {
    path: 'lib/screens/onboarding_screen.dart',
    category: 'screens',
    code: `import 'package:flutter/material.dart';
import '../theme/app_theme.dart';
import '../widgets/primary_button.dart';

class OnboardingScreen extends StatefulWidget {
  const OnboardingScreen({Key? key}) : super(key: key);

  @override
  State<OnboardingScreen> createState() => _OnboardingScreenState();
}

class _OnboardingScreenState extends State<OnboardingScreen> {
  int _currentPage = 0;
  final PageController _pageController = PageController();

  final List<Map<String, String>> _slides = [
    {
      'badge': 'Handcrafted with Pride',
      'title': 'Your Craft Deserves to Grow',
      'description': 'Turn your handmade products into a professional digital business.',
      'icon': 'sparkles',
    },
    {
      'badge': 'Smart AI Artisan Studio',
      'title': 'AI Makes Things Easier',
      'description': 'Improve photos, create catalogs, and get smart suggestions.',
      'icon': 'camera',
    },
    {
      'badge': 'Simple Craft Books',
      'title': 'Manage Your Craft Business',
      'description': 'Track products, inventory, orders, and opportunities in one place.',
      'icon': 'box',
    },
    {
      'badge': 'Verified B2B Access',
      'title': 'Your Digital Craft Partner',
      'description': 'कलाMITRA helps you take the next step with confidence.',
      'icon': 'handshake',
    },
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.white,
      body: SafeArea(
        child: Column(
          children: [
            Expanded(
              child: PageView.builder(
                controller: _pageController,
                itemCount: _slides.length,
                onPageChanged: (idx) => setState(() => _currentPage = idx),
                itemBuilder: (context, index) {
                  final slide = _slides[index];
                  return Padding(
                    padding: const EdgeInsets.symmetric(horizontal: 28.0),
                    child: Column(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        Container(
                          width: 130,
                          height: 130,
                          decoration: BoxDecoration(
                            shape: BoxShape.circle,
                            border: Border.all(color: AppColors.primaryGold, width: 3),
                          ),
                          child: Center(
                            child: Icon(
                              index == 0
                                  ? Icons.auto_awesome
                                  : index == 1
                                      ? Icons.photo_camera_outlined
                                      : index == 2
                                          ? Icons.inventory_2_outlined
                                          : Icons.handshake_outlined,
                              size: 56,
                              color: AppColors.primaryGold,
                            ),
                          ),
                        ),
                        const SizedBox(height: 28),
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
                          decoration: BoxDecoration(
                            color: AppColors.tagYellowBg,
                            borderRadius: BorderRadius.circular(20),
                          ),
                          child: Text(
                            '✨ \${slide['badge']}',
                            style: const TextStyle(
                              color: AppColors.tagYellowText,
                              fontWeight: FontWeight.w600,
                              fontSize: 14,
                            ),
                          ),
                        ),
                        const SizedBox(height: 20),
                        Text(
                          slide['title']!,
                          textAlign: TextAlign.center,
                          style: const TextStyle(
                            fontSize: 24,
                            fontWeight: FontWeight.w800,
                            color: AppColors.textDark,
                          ),
                        ),
                        const SizedBox(height: 12),
                        Text(
                          slide['description']!,
                          textAlign: TextAlign.center,
                          style: const TextStyle(
                            fontSize: 15,
                            color: AppColors.textMuted,
                            height: 1.4,
                          ),
                        ),
                      ],
                    ),
                  );
                },
              ),
            ),
            Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: List.generate(
                _slides.length,
                (i) => Container(
                  margin: const EdgeInsets.symmetric(horizontal: 4),
                  width: i == _currentPage ? 24 : 8,
                  height: 8,
                  decoration: BoxDecoration(
                    color: i == _currentPage ? AppColors.primaryGold : AppColors.borderLight,
                    borderRadius: BorderRadius.circular(4),
                  ),
                ),
              ),
            ),
            const SizedBox(height: 28),
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 24.0, vertical: 16.0),
              child: PrimaryButton(
                label: _currentPage == _slides.length - 1 ? 'Get Started →' : 'Next →',
                onPressed: () {
                  if (_currentPage < _slides.length - 1) {
                    _pageController.nextPage(
                      duration: const Duration(milliseconds: 300),
                      curve: Curves.easeInOut,
                    );
                  } else {
                    Navigator.pushNamed(context, '/language');
                  }
                },
              ),
            ),
          ],
        ),
      ),
    );
  }
}
`
  },
  {
    path: 'lib/screens/language_screen.dart',
    category: 'screens',
    code: `import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../state/easy_mode_state.dart';
import '../theme/app_theme.dart';
import '../widgets/primary_button.dart';

class LanguageScreen extends StatefulWidget {
  final bool fromSettings;
  const LanguageScreen({Key? key, this.fromSettings = false}) : super(key: key);

  @override
  State<LanguageScreen> createState() => _LanguageScreenState();
}

class _LanguageScreenState extends State<LanguageScreen> {
  String _selectedCode = 'brx'; // Default Bodo as in the video
  String _selectedName = 'बड़ो';
  String _searchQuery = '';

  final List<Map<String, String>> _languages = [
    {'code': 'en', 'native': 'English', 'eng': 'English'},
    {'code': 'hi', 'native': 'हिन्दी', 'eng': 'Hindi'},
    {'code': 'as', 'native': 'অসমীয়া', 'eng': 'Assamese'},
    {'code': 'bn', 'native': 'বাংলা', 'eng': 'Bengali'},
    {'code': 'brx', 'native': 'बड़ो', 'eng': 'Bodo'},
    {'code': 'doi', 'native': 'डोगरी', 'eng': 'Dogri'},
    {'code': 'gu', 'native': 'ગુજરાતી', 'eng': 'Gujarati'},
    {'code': 'kn', 'native': 'ಕನ್ನಡ', 'eng': 'Kannada'},
    {'code': 'ks', 'native': 'कश्मीरी', 'eng': 'Kashmiri'},
    {'code': 'kok', 'native': 'कोंकणी', 'eng': 'Konkani'},
  ];

  @override
  Widget build(BuildContext context) {
    final filtered = _languages.where((l) =>
      l['native']!.toLowerCase().contains(_searchQuery.toLowerCase()) ||
      l['eng']!.toLowerCase().contains(_searchQuery.toLowerCase())
    ).toList();

    return Scaffold(
      backgroundColor: Colors.white,
      appBar: AppBar(
        leading: IconButton(
          icon: const Icon(Icons.arrow_back),
          onPressed: () => Navigator.pop(context),
        ),
        title: const Text('Choose your preferred language', style: TextStyle(fontSize: 17, fontWeight: FontWeight.bold)),
        backgroundColor: Colors.white,
        elevation: 0,
      ),
      body: SafeArea(
        child: Column(
          children: [
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 20.0, vertical: 8.0),
              child: TextField(
                onChanged: (val) => setState(() => _searchQuery = val),
                decoration: InputDecoration(
                  hintText: 'Search language',
                  prefixIcon: const Icon(Icons.search, color: Colors.grey),
                  filled: true,
                  fillColor: const Color(0xFFF7F7F7),
                  border: OutlineInputBorder(
                    borderRadius: BorderRadius.circular(12),
                    borderSide: BorderSide.none,
                  ),
                  contentPadding: const EdgeInsets.symmetric(vertical: 0),
                ),
              ),
            ),
            Expanded(
              child: GridView.builder(
                padding: const EdgeInsets.all(16),
                gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
                  crossAxisCount: 2,
                  childAspectRatio: 2.2,
                  crossAxisSpacing: 12,
                  mainAxisSpacing: 12,
                ),
                itemCount: filtered.length,
                itemBuilder: (context, idx) {
                  final lang = filtered[idx];
                  final isSelected = lang['code'] == _selectedCode;
                  return InkWell(
                    onTap: () {
                      setState(() {
                        _selectedCode = lang['code']!;
                        _selectedName = lang['native']!;
                      });
                    },
                    child: Container(
                      padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 8),
                      decoration: BoxDecoration(
                        color: Colors.white,
                        borderRadius: BorderRadius.circular(16),
                        border: Border.all(
                          color: isSelected ? AppColors.primaryGold : AppColors.borderLight,
                          width: isSelected ? 2 : 1,
                        ),
                      ),
                      child: Row(
                        children: [
                          Expanded(
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              mainAxisAlignment: MainAxisAlignment.center,
                              children: [
                                Text(
                                  lang['native']!,
                                  style: TextStyle(
                                    fontSize: 16,
                                    fontWeight: FontWeight.bold,
                                    color: isSelected ? AppColors.textDark : AppColors.textDark,
                                  ),
                                ),
                                Text(
                                  lang['eng']!,
                                  style: const TextStyle(fontSize: 12, color: Colors.grey),
                                ),
                              ],
                            ),
                          ),
                          Container(
                            width: 22,
                            height: 22,
                            decoration: BoxDecoration(
                              shape: BoxShape.circle,
                              color: isSelected ? AppColors.primaryGold : Colors.transparent,
                              border: Border.all(
                                color: isSelected ? AppColors.primaryGold : Colors.grey.shade300,
                              ),
                            ),
                            child: isSelected ? const Icon(Icons.check, size: 14, color: Colors.white) : null,
                          ),
                        ],
                      ),
                    ),
                  );
                },
              ),
            ),
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 12),
              child: Column(
                children: [
                  PrimaryButton(
                    label: 'Continue in \$_selectedName →',
                    onPressed: () {
                      Provider.of<EasyModeState>(context, listen: false).setLanguage(_selectedCode, _selectedName);
                      ScaffoldMessenger.of(context).showSnackBar(
                        SnackBar(
                          content: Text('✨ Language set to \$_selectedName'),
                          behavior: SnackBarBehavior.floating,
                          backgroundColor: Colors.black87,
                        ),
                      );
                      if (widget.fromSettings) {
                        Navigator.pop(context);
                      } else {
                        Navigator.pushReplacementNamed(context, '/login');
                      }
                    },
                  ),
                  const SizedBox(height: 8),
                  const Text(
                    'You can change your language anytime from Settings.',
                    style: TextStyle(fontSize: 12, color: Colors.grey),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}
`
  },
  {
    path: 'lib/screens/login_screen.dart',
    category: 'screens',
    code: `import 'package:flutter/material.dart';
import '../theme/app_theme.dart';
import '../widgets/primary_button.dart';

class LoginScreen extends StatefulWidget {
  const LoginScreen({Key? key}) : super(key: key);

  @override
  State<LoginScreen> createState() => _LoginScreenState();
}

class _LoginScreenState extends State<LoginScreen> {
  final TextEditingController _phoneController = TextEditingController(text: '9876543210');
  final TextEditingController _passController = TextEditingController(text: '••••••••');
  bool _obscurePassword = true;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.white,
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.symmetric(horizontal: 24.0, vertical: 20.0),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const SizedBox(height: 20),
              const Text(
                'कलाMITRA ARTISAN PORTAL',
                style: TextStyle(
                  fontSize: 12,
                  fontWeight: FontWeight.w700,
                  letterSpacing: 1.2,
                  color: AppColors.primaryGoldDark,
                ),
              ),
              const SizedBox(height: 8),
              const Text(
                'Welcome to कलाMITRA',
                style: TextStyle(
                  fontSize: 24,
                  fontWeight: FontWeight.w800,
                  color: AppColors.textDark,
                ),
              ),
              const SizedBox(height: 8),
              const Text(
                'Sign in to manage your handmade craft business, explore new B2B orders, and access government support.',
                style: TextStyle(fontSize: 14, color: AppColors.textMuted, height: 1.4),
              ),
              const SizedBox(height: 32),
              const Text('Mobile Number or Email', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 13)),
              const SizedBox(height: 6),
              TextField(
                controller: _phoneController,
                keyboardType: TextInputType.phone,
                decoration: InputDecoration(
                  prefixIcon: const Icon(Icons.phone_android, color: Colors.grey),
                  border: OutlineInputBorder(borderRadius: BorderRadius.circular(12), borderSide: const BorderSide(color: AppColors.borderLight)),
                  enabledBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(12), borderSide: const BorderSide(color: AppColors.borderLight)),
                ),
              ),
              const SizedBox(height: 20),
              const Text('Password', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 13)),
              const SizedBox(height: 6),
              TextField(
                controller: _passController,
                obscureText: _obscurePassword,
                decoration: InputDecoration(
                  prefixIcon: const Icon(Icons.lock_outline, color: Colors.grey),
                  suffixIcon: IconButton(
                    icon: Icon(_obscurePassword ? Icons.visibility_outlined : Icons.visibility_off_outlined),
                    onPressed: () => setState(() => _obscurePassword = !_obscurePassword),
                  ),
                  border: OutlineInputBorder(borderRadius: BorderRadius.circular(12), borderSide: const BorderSide(color: AppColors.borderLight)),
                  enabledBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(12), borderSide: const BorderSide(color: AppColors.borderLight)),
                ),
              ),
              Align(
                alignment: Alignment.centerRight,
                child: TextButton(
                  onPressed: () {},
                  child: const Text('Forgot Password?', style: TextStyle(color: AppColors.primaryGoldDark, fontWeight: FontWeight.w600)),
                ),
              ),
              const SizedBox(height: 16),
              PrimaryButton(
                label: '->] Login',
                onPressed: () {
                  Navigator.pushReplacementNamed(context, '/profile_setup');
                },
              ),
              const SizedBox(height: 12),
              PrimaryButton(
                label: '+ Create Account',
                isSecondary: true,
                onPressed: () {
                  Navigator.pushReplacementNamed(context, '/profile_setup');
                },
              ),
              const SizedBox(height: 32),
              Container(
                padding: const EdgeInsets.all(14),
                decoration: BoxDecoration(
                  color: AppColors.tagYellowBg,
                  borderRadius: BorderRadius.circular(12),
                  border: Border.all(color: AppColors.primaryGold.withOpacity(0.4)),
                ),
                child: const Row(
                  children: [
                    Icon(Icons.verified_user_outlined, color: AppColors.primaryGoldDark),
                    SizedBox(width: 12),
                    Expanded(
                      child: Text(
                        'Verified artisan accounts ensure direct payment settlement and access to government grant portals.',
                        style: TextStyle(fontSize: 12, color: AppColors.tagYellowText, height: 1.3),
                      ),
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
`
  },
  {
    path: 'lib/screens/profile_setup_screen.dart',
    category: 'screens',
    code: `import 'package:flutter/material.dart';
import '../theme/app_theme.dart';
import '../widgets/primary_button.dart';

class ProfileSetupScreen extends StatefulWidget {
  const ProfileSetupScreen({Key? key}) : super(key: key);

  @override
  State<ProfileSetupScreen> createState() => _ProfileSetupScreenState();
}

class _ProfileSetupScreenState extends State<ProfileSetupScreen> {
  final TextEditingController _nameController = TextEditingController(text: 'anjali');
  final TextEditingController _dobController = TextEditingController(text: '04-08-1988');
  final TextEditingController _addressController = TextEditingController(
    text: 'House 42, Weavers Colony, Kabir Chaura, Varanasi, Uttar Pradesh - 221001',
  );
  final TextEditingController _craftController = TextEditingController(
    text: 'Master Handloom Weaver & Banarasi Brocade Artisan',
  );

  final List<String> _specialisations = [
    'Handloom Silk Weaving',
    'Terracotta & Clay Pottery',
    'Jaipur Hand Block Printing',
    'Dhokra Lost-Wax Brass Casting',
    'Channapatna Woodcraft & Lacquer Toys',
    'Zardozi & Aari Embroidery',
    'Kashmiri Pashmina & Carpet Weaving',
    'Madhubani & Warli Folk Art',
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.white,
      appBar: AppBar(
        backgroundColor: Colors.white,
        elevation: 0,
        leading: IconButton(
          icon: const Icon(Icons.arrow_back),
          onPressed: () => Navigator.maybePop(context),
        ),
        title: const Text('Artisan Onboarding', style: TextStyle(fontSize: 17, fontWeight: FontWeight.bold)),
      ),
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(20),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const Text('Artisan Profile Details', style: TextStyle(fontSize: 22, fontWeight: FontWeight.w800)),
              const SizedBox(height: 6),
              const Text(
                'Please share your basic details for government schemes, GI tag verification, and B2B buyers.',
                style: TextStyle(fontSize: 13, color: Colors.grey),
              ),
              const SizedBox(height: 20),
              const Text('FULL NAME (पूरा नाम) *', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 13)),
              const SizedBox(height: 6),
              TextField(
                controller: _nameController,
                decoration: InputDecoration(
                  prefixIcon: const Icon(Icons.person_outline),
                  border: OutlineInputBorder(borderRadius: BorderRadius.circular(12)),
                ),
              ),
              const SizedBox(height: 16),
              const Text('DATE OF BIRTH (जन्म तिथि) *', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 13)),
              const SizedBox(height: 6),
              TextField(
                controller: _dobController,
                decoration: InputDecoration(
                  prefixIcon: const Icon(Icons.calendar_today_outlined),
                  border: OutlineInputBorder(borderRadius: BorderRadius.circular(12)),
                  helperText: 'Required for MSME PM Vishwakarma and Ministry of Textiles artisan records.',
                ),
              ),
              const SizedBox(height: 16),
              const Text('WORKSHOP / RESIDENTIAL ADDRESS (पता) *', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 13)),
              const SizedBox(height: 6),
              TextField(
                controller: _addressController,
                maxLines: 2,
                decoration: InputDecoration(
                  prefixIcon: const Icon(Icons.location_on_outlined),
                  border: OutlineInputBorder(borderRadius: BorderRadius.circular(12)),
                ),
              ),
              const SizedBox(height: 16),
              const Text('CRAFT SPECIALISATION (शिल्प विशेषज्ञता) *', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 13)),
              const SizedBox(height: 6),
              TextField(
                controller: _craftController,
                decoration: InputDecoration(
                  border: OutlineInputBorder(borderRadius: BorderRadius.circular(12)),
                ),
              ),
              const SizedBox(height: 12),
              const Text('Quick Select Traditional Specialisation:', style: TextStyle(fontSize: 12, fontWeight: FontWeight.w600, color: Colors.grey)),
              const SizedBox(height: 8),
              Wrap(
                spacing: 8,
                runSpacing: 8,
                children: _specialisations.map((spec) => ActionChip(
                  label: Text(spec, style: const TextStyle(fontSize: 12)),
                  backgroundColor: AppColors.background,
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20), side: const BorderSide(color: AppColors.borderLight)),
                  onPressed: () {
                    setState(() => _craftController.text = spec);
                  },
                )).toList(),
              ),
              const SizedBox(height: 24),
              Container(
                padding: const EdgeInsets.all(12),
                decoration: BoxDecoration(
                  color: AppColors.tagYellowBg,
                  borderRadius: BorderRadius.circular(12),
                ),
                child: const Row(
                  children: [
                    Icon(Icons.shield_outlined, color: AppColors.primaryGoldDark, size: 20),
                    SizedBox(width: 10),
                    Expanded(
                      child: Text(
                        'Your details are encrypted and used only to connect your craft with verified B2B buyers and official government welfare grants.',
                        style: TextStyle(fontSize: 12, color: AppColors.tagYellowText),
                      ),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 24),
              PrimaryButton(
                label: 'Save Details & Enter Studio →',
                onPressed: () {
                  ScaffoldMessenger.of(context).showSnackBar(
                    const SnackBar(
                      content: Text('✨ Profile details saved! Welcome to your studio.'),
                      behavior: SnackBarBehavior.floating,
                      backgroundColor: Colors.black87,
                    ),
                  );
                  Navigator.pushReplacementNamed(context, '/home');
                },
              ),
            ],
          ),
        ),
      ),
    );
  }
}
`
  },
  {
    path: 'lib/screens/home_dashboard_screen.dart',
    category: 'screens',
    code: `import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../state/easy_mode_state.dart';
import '../theme/app_theme.dart';

class HomeDashboardScreen extends StatefulWidget {
  const HomeDashboardScreen({Key? key}) : super(key: key);

  @override
  State<HomeDashboardScreen> createState() => _HomeDashboardScreenState();
}

class _HomeDashboardScreenState extends State<HomeDashboardScreen> {
  int _currentNavIndex = 0;

  @override
  Widget build(BuildContext context) {
    final easyMode = Provider.of<EasyModeState>(context);

    return Scaffold(
      backgroundColor: AppColors.background,
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.symmetric(horizontal: 20.0, vertical: 16.0),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              // Header
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        'Namaste, anjali 👋',
                        style: TextStyle(
                          fontSize: 22 * easyMode.scaleFactor,
                          fontWeight: FontWeight.w800,
                          color: AppColors.textDark,
                        ),
                      ),
                      const SizedBox(height: 4),
                      Text(
                        'Master Handloom Weaver & Banarasi Brocade Artisan',
                        style: TextStyle(
                          fontSize: 13 * easyMode.scaleFactor,
                          color: AppColors.textMuted,
                        ),
                      ),
                    ],
                  ),
                  CircleAvatar(
                    radius: 22 * easyMode.iconScale,
                    backgroundColor: AppColors.primaryGold,
                    child: Text(
                      'a',
                      style: TextStyle(
                        fontSize: 18 * easyMode.scaleFactor,
                        fontWeight: FontWeight.bold,
                        color: Colors.white,
                      ),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 24),
              Text(
                'WHAT WOULD YOU LIKE TO DO?',
                style: TextStyle(
                  fontSize: 12 * easyMode.scaleFactor,
                  fontWeight: FontWeight.w800,
                  letterSpacing: 1.1,
                  color: AppColors.textMuted,
                ),
              ),
              const SizedBox(height: 14),

              // 4 Large Action Cards (2x2 Grid)
              GridView.count(
                shrinkWrap: true,
                physics: const NeverScrollableScrollPhysics(),
                crossAxisCount: 2,
                crossAxisSpacing: 14,
                mainAxisSpacing: 14,
                childAspectRatio: 0.85,
                children: [
                  _buildActionCard(
                    icon: Icons.cloud_upload_outlined,
                    title: 'Upload Product',
                    subtitle: 'AI auto-photo & catalog: snap photo and list automatically',
                    onTap: () => Navigator.pushNamed(context, '/ai_cataloging'),
                  ),
                  _buildActionCard(
                    icon: Icons.shopping_bag_outlined,
                    title: 'New Orders',
                    badge: '1 New',
                    subtitle: '3 pending wholesale orders from Ahmedabad & Jaipur',
                    onTap: () => Navigator.pushNamed(context, '/orders'),
                  ),
                  _buildActionCard(
                    icon: Icons.chat_bubble_outline,
                    title: 'Ask Help',
                    subtitle: 'Chat with your AI partner about fair pricing or materials',
                    onTap: () => Navigator.pushNamed(context, '/ask_help'),
                  ),
                  _buildActionCard(
                    icon: Icons.inventory_2_outlined,
                    title: 'Inventory',
                    subtitle: 'Track stock levels of your handloom & handicraft items',
                    onTap: () => Navigator.pushNamed(context, '/inventory'),
                  ),
                ],
              ),
              const SizedBox(height: 20),

              // Craft Status Overview
              Container(
                padding: const EdgeInsets.all(18),
                decoration: BoxDecoration(
                  color: Colors.white,
                  borderRadius: BorderRadius.circular(16),
                  border: Border.all(color: AppColors.borderLight),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            const Text('Craft Status Overview', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
                            const SizedBox(height: 2),
                            Text('Varanasi Handloom Cluster', style: TextStyle(fontSize: 12, color: Colors.grey.shade600)),
                          ],
                        ),
                        TextButton(
                          onPressed: () => Navigator.pushNamed(context, '/catalog'),
                          child: const Text('View Catalog →', style: TextStyle(color: AppColors.primaryGoldDark, fontWeight: FontWeight.bold)),
                        ),
                      ],
                    ),
                    const SizedBox(height: 16),
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceAround,
                      children: [
                        _buildStat('Digitized', '5 Items'),
                        Container(width: 1, height: 36, color: AppColors.borderLight),
                        _buildStat('Catalog Views', '342'),
                        Container(width: 1, height: 36, color: AppColors.borderLight),
                        _buildStat('Revenue', '₹48.8K'),
                      ],
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 16),

              // PM Vishwakarma Banner
              InkWell(
                onTap: () => Navigator.pushNamed(context, '/schemes'),
                child: Container(
                  padding: const EdgeInsets.all(16),
                  decoration: BoxDecoration(
                    color: AppColors.tagYellowBg,
                    borderRadius: BorderRadius.circular(16),
                    border: Border.all(color: AppColors.primaryGold.withOpacity(0.5)),
                  ),
                  child: const Row(
                    children: [
                      Icon(Icons.card_giftcard, color: AppColors.primaryGoldDark, size: 28),
                      SizedBox(width: 12),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text('PM Vishwakarma Toolkit Voucher', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 14)),
                            SizedBox(height: 2),
                            Text('₹15,000 tool subsidy + 5% loan access', style: TextStyle(fontSize: 12, color: AppColors.tagYellowText)),
                          ],
                        ),
                      ),
                      Text('Explore →', style: TextStyle(fontWeight: FontWeight.bold, color: AppColors.primaryGoldDark)),
                    ],
                  ),
                ),
              ),
              const SizedBox(height: 80),
            ],
          ),
        ),
      ),
      bottomNavigationBar: BottomAppBar(
        color: Colors.white,
        elevation: 8,
        shape: const CircularNotchedRectangle(),
        notchMargin: 8,
        child: SizedBox(
          height: 60,
          child: Row(
            mainAxisAlignment: MainAxisAlignment.spaceAround,
            children: [
              _buildNavItem(0, Icons.home, 'HOME', '/home'),
              _buildNavItem(1, Icons.menu_book, 'CATALOG', '/catalog'),
              const SizedBox(width: 48), // Floating action button space
              _buildNavItem(2, Icons.handshake, 'GOVT & B2B', '/schemes'),
              _buildNavItem(3, Icons.person, 'PROFILE', '/profile'),
            ],
          ),
        ),
      ),
      floatingActionButton: FloatingActionButton(
        onPressed: () => Navigator.pushNamed(context, '/ai_cataloging'),
        backgroundColor: AppColors.primaryGold,
        elevation: 3,
        shape: const CircleBorder(),
        child: const Icon(Icons.add, size: 30, color: Colors.white),
      ),
      floatingActionButtonLocation: FloatingActionButtonLocation.centerDocked,
    );
  }

  Widget _buildActionCard({
    required IconData icon,
    required String title,
    required String subtitle,
    String? badge,
    required VoidCallback onTap,
  }) {
    final easyMode = Provider.of<EasyModeState>(context);

    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(20),
      child: Container(
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(20),
          border: Border.all(color: AppColors.borderLight),
        ),
        child: Stack(
          children: [
            Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Container(
                  padding: const EdgeInsets.all(12),
                  decoration: BoxDecoration(
                    color: AppColors.primaryGoldLight,
                    shape: BoxShape.circle,
                  ),
                  child: Icon(icon, color: AppColors.primaryGoldDark, size: 28 * easyMode.iconScale),
                ),
                Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      title,
                      style: TextStyle(
                        fontSize: 16 * easyMode.scaleFactor,
                        fontWeight: FontWeight.bold,
                        color: AppColors.textDark,
                      ),
                    ),
                    const SizedBox(height: 4),
                    Text(
                      subtitle,
                      style: TextStyle(
                        fontSize: 11 * easyMode.scaleFactor,
                        color: AppColors.textMuted,
                        height: 1.3,
                      ),
                      maxLines: 3,
                    ),
                  ],
                ),
              ],
            ),
            if (badge != null)
              Positioned(
                top: 0,
                right: 0,
                child: Container(
                  padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                  decoration: BoxDecoration(
                    color: AppColors.primaryGoldLight,
                    border: Border.all(color: AppColors.primaryGold),
                    borderRadius: BorderRadius.circular(12),
                  ),
                  child: Text(
                    badge,
                    style: const TextStyle(fontSize: 10, fontWeight: FontWeight.bold, color: AppColors.primaryGoldDark),
                  ),
                ),
              ),
          ],
        ),
      ),
    );
  }

  Widget _buildStat(String label, String val) {
    return Column(
      children: [
        Text(label, style: const TextStyle(fontSize: 12, color: Colors.grey)),
        const SizedBox(height: 4),
        Text(val, style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w800, color: AppColors.textDark)),
      ],
    );
  }

  Widget _buildNavItem(int idx, IconData icon, String label, String route) {
    final isSelected = _currentNavIndex == idx;
    return InkWell(
      onTap: () {
        setState(() => _currentNavIndex = idx);
        if (route != '/home') {
          Navigator.pushNamed(context, route);
        }
      },
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          Icon(icon, color: isSelected ? AppColors.primaryGoldDark : Colors.grey.shade400, size: 22),
          const SizedBox(height: 2),
          Text(
            label,
            style: TextStyle(
              fontSize: 10,
              fontWeight: FontWeight.bold,
              color: isSelected ? AppColors.primaryGoldDark : Colors.grey.shade400,
            ),
          ),
        ],
      ),
    );
  }
}
`
  },
  {
    path: 'lib/screens/ai_cataloging_screen.dart',
    category: 'screens',
    code: `import 'package:flutter/material.dart';
import '../theme/app_theme.dart';
import '../widgets/custom_app_bar.dart';
import '../widgets/primary_button.dart';

class AICatalogingScreen extends StatefulWidget {
  const AICatalogingScreen({Key? key}) : super(key: key);

  @override
  State<AICatalogingScreen> createState() => _AICatalogingScreenState();
}

class _AICatalogingScreenState extends State<AICatalogingScreen> {
  int _currentStep = 1; // 1 to 6, then 7 is success
  bool _isCleaningDone = false;
  bool _isRecording = false;

  // Form states
  final TextEditingController _voiceDescController = TextEditingController(
    text: 'Pure silk Banarasi saree with gold zari work, woven on handloom over two weeks with traditional mango bootidars.',
  );
  final TextEditingController _titleEnController = TextEditingController(text: 'Handwoven Banarasi Katan Silk Saree');
  final TextEditingController _titleHiController = TextEditingController(text: 'हाथ से बुनी बनारसी कातान सिल्क साड़ी');
  final TextEditingController _storyController = TextEditingController(
    text: 'Authentic hand-loomed pure Katan silk with gold Zari floral motifs (Kadhwa technique). Woven over 14 days by Varanasi master artisan.',
  );
  final TextEditingController _materialCostController = TextEditingController(text: '2800');
  final TextEditingController _craftingHoursController = TextEditingController(text: '36');

  double get suggestedPrice {
    final mat = double.tryParse(_materialCostController.text) ?? 2800;
    final hrs = double.tryParse(_craftingHoursController.text) ?? 36;
    final labor = hrs * 65.0; // ₹65/hr artisan wage
    final total = (mat + labor) * 1.35; // 35% craft reserve
    return total.roundToDouble();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.white,
      appBar: CustomAppBar(
        title: _currentStep <= 6 ? 'AI Studio: Step \$_currentStep of 6' : 'Product Added!',
        onBack: () {
          if (_currentStep > 1) {
            setState(() => _currentStep--);
          } else {
            Navigator.pop(context);
          }
        },
      ),
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(20),
          child: _buildCurrentStepView(),
        ),
      ),
    );
  }

  Widget _buildCurrentStepView() {
    switch (_currentStep) {
      case 1:
        return _buildStep1AddPhoto();
      case 2:
        return _buildStep2CleanBackground();
      case 3:
        return _buildStep3VoiceDescribe();
      case 4:
        return _buildStep4AutoCatalogedDetails();
      case 5:
        return _buildStep5FairWagePricing();
      case 6:
        return _buildStep6CatalogPreview();
      default:
        return _buildSuccessStep();
    }
  }

  // STEP 1: Add Product Photo
  Widget _buildStep1AddPhoto() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const Text('STEP 1 OF 6', style: TextStyle(fontSize: 12, fontWeight: FontWeight.bold, color: AppColors.primaryGoldDark)),
        const SizedBox(height: 6),
        const Text('Add Product Photo', style: TextStyle(fontSize: 22, fontWeight: FontWeight.w800)),
        const SizedBox(height: 4),
        const Text('Take a clear photo in your workshop or select from your gallery.', style: TextStyle(color: Colors.grey)),
        const SizedBox(height: 18),
        Stack(
          children: [
            ClipRRect(
              borderRadius: BorderRadius.circular(16),
              child: Image.network(
                'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&auto=format&fit=crop&q=80',
                height: 320,
                width: double.infinity,
                fit: BoxFit.cover,
              ),
            ),
            Positioned(
              top: 12,
              right: 12,
              child: Container(
                padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(20)),
                child: const Row(
                  children: [
                    Icon(Icons.check, color: Colors.green, size: 16),
                    SizedBox(width: 4),
                    Text('Photo Selected', style: TextStyle(fontSize: 12, fontWeight: FontWeight.bold)),
                  ],
                ),
              ),
            ),
          ],
        ),
        const SizedBox(height: 16),
        Row(
          children: [
            Expanded(
              child: OutlinedButton.icon(
                onPressed: () {},
                icon: const Icon(Icons.camera_alt_outlined),
                label: const Text('Take Photo'),
                style: OutlinedButton.styleFrom(shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12))),
              ),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: OutlinedButton.icon(
                onPressed: () {},
                icon: const Icon(Icons.photo_library_outlined),
                label: const Text('Choose Gallery'),
                style: OutlinedButton.styleFrom(shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12))),
              ),
            ),
          ],
        ),
        const SizedBox(height: 24),
        PrimaryButton(
          label: 'Next Step →',
          onPressed: () => setState(() => _currentStep = 2),
        ),
      ],
    );
  }

  // STEP 2: AI Background Cleanup
  Widget _buildStep2CleanBackground() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const Text('STEP 2 OF 6', style: TextStyle(fontSize: 12, fontWeight: FontWeight.bold, color: AppColors.primaryGoldDark)),
        const SizedBox(height: 6),
        const Text('AI Cleaning Background Automatically...', style: TextStyle(fontSize: 20, fontWeight: FontWeight.w800)),
        const SizedBox(height: 4),
        const Text('Isolating craft motifs & balancing studio lighting', style: TextStyle(color: Colors.grey)),
        const SizedBox(height: 18),
        Stack(
          alignment: Alignment.center,
          children: [
            ClipRRect(
              borderRadius: BorderRadius.circular(16),
              child: Image.network(
                'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&auto=format&fit=crop&q=80',
                height: 300,
                width: double.infinity,
                fit: BoxFit.cover,
              ),
            ),
            Positioned(
              bottom: 16,
              child: Container(
                padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
                decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(20)),
                child: const Row(
                  children: [
                    Icon(Icons.auto_awesome, color: AppColors.primaryGoldDark, size: 18),
                    SizedBox(width: 6),
                    Text('AI Auto-Enhanced Studio Quality', style: TextStyle(fontSize: 13, fontWeight: FontWeight.bold)),
                  ],
                ),
              ),
            ),
          ],
        ),
        const SizedBox(height: 20),
        Container(
          padding: const EdgeInsets.all(16),
          decoration: BoxDecoration(
            color: const Color(0xFFF9FFF9),
            borderRadius: BorderRadius.circular(16),
            border: Border.all(color: const Color(0xFFD3F2D3)),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const Row(
                children: [
                  Icon(Icons.check_circle, color: Colors.green, size: 20),
                  SizedBox(width: 8),
                  Text('Automated Studio Enhancements Applied', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 14)),
                ],
              ),
              const SizedBox(height: 12),
              Wrap(
                spacing: 12,
                runSpacing: 8,
                children: [
                  _buildEnhanceChip('Workshop clutter removed'),
                  _buildEnhanceChip('Studio lighting balanced'),
                  _buildEnhanceChip('Zari & thread tone enhanced'),
                  _buildEnhanceChip('High-res export ready'),
                ],
              ),
            ],
          ),
        ),
        const SizedBox(height: 24),
        PrimaryButton(
          label: 'Next Step →',
          onPressed: () {
            ScaffoldMessenger.of(context).showSnackBar(
              const SnackBar(content: Text('✨ AI automatically cleaned workshop clutter & balanced lighting!')),
            );
            setState(() => _currentStep = 3);
          },
        ),
      ],
    );
  }

  Widget _buildEnhanceChip(String label) {
    return Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        const Icon(Icons.circle, color: Colors.green, size: 8),
        const SizedBox(width: 6),
        Text(label, style: const TextStyle(fontSize: 12, color: AppColors.textDark)),
      ],
    );
  }

  // STEP 3: Describe Your Craft
  Widget _buildStep3VoiceDescribe() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const Text('STEP 3 OF 6', style: TextStyle(fontSize: 12, fontWeight: FontWeight.bold, color: AppColors.primaryGoldDark)),
        const SizedBox(height: 6),
        const Text('Describe Your Craft', style: TextStyle(fontSize: 22, fontWeight: FontWeight.w800)),
        const SizedBox(height: 4),
        const Text('No need to type! Just tap the microphone and speak in Hindi or English.', style: TextStyle(color: Colors.grey)),
        const SizedBox(height: 24),
        Center(
          child: InkWell(
            onTap: () {
              setState(() => _isRecording = !_isRecording);
              if (!_isRecording) {
                ScaffoldMessenger.of(context).showSnackBar(
                  const SnackBar(content: Text('✨ Voice captured & transcribed!')),
                );
              }
            },
            child: Container(
              width: 140,
              height: 140,
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                color: _isRecording ? Colors.red.shade50 : AppColors.primaryGoldLight,
                border: Border.all(color: _isRecording ? Colors.red : AppColors.primaryGold, width: 3),
              ),
              child: Column(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  Icon(
                    _isRecording ? Icons.mic : Icons.mic_none,
                    size: 48,
                    color: _isRecording ? Colors.red : AppColors.primaryGoldDark,
                  ),
                  const SizedBox(height: 8),
                  Text(
                    _isRecording ? 'Listening...' : 'Tap and Speak (बोलें)',
                    style: TextStyle(
                      fontSize: 12,
                      fontWeight: FontWeight.bold,
                      color: _isRecording ? Colors.red : AppColors.primaryGoldDark,
                    ),
                  ),
                ],
              ),
            ),
          ),
        ),
        const SizedBox(height: 16),
        const Center(
          child: Text(
            '"What is this product? What material did you use? How long did it take?"',
            style: TextStyle(fontStyle: FontStyle.italic, color: Colors.grey, fontSize: 13),
            textAlign: TextAlign.center,
          ),
        ),
        const SizedBox(height: 24),
        const Text('Transcribed Craft Description:', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 13)),
        const SizedBox(height: 8),
        TextField(
          controller: _voiceDescController,
          maxLines: 4,
          decoration: InputDecoration(
            border: OutlineInputBorder(borderRadius: BorderRadius.circular(12)),
          ),
        ),
        const SizedBox(height: 24),
        PrimaryButton(
          label: 'Next Step →',
          onPressed: () => setState(() => _currentStep = 4),
        ),
      ],
    );
  }

  // STEP 4: AI Auto-Cataloged Details
  Widget _buildStep4AutoCatalogedDetails() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Container(
          padding: const EdgeInsets.all(14),
          decoration: BoxDecoration(
            color: AppColors.tagYellowBg,
            borderRadius: BorderRadius.circular(12),
          ),
          child: const Row(
            children: [
              Icon(Icons.auto_awesome, color: AppColors.primaryGoldDark),
              SizedBox(width: 10),
              Expanded(
                child: Text(
                  'कलाMITRA AI Auto-Cataloged. We generated bilingual titles, craft heritage story, and buyer search tags.',
                  style: TextStyle(fontSize: 12, color: AppColors.tagYellowText),
                ),
              ),
            ],
          ),
        ),
        const SizedBox(height: 20),
        const Text('Product Title (English):', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 13)),
        const SizedBox(height: 6),
        TextField(controller: _titleEnController, decoration: InputDecoration(border: OutlineInputBorder(borderRadius: BorderRadius.circular(12)))),
        const SizedBox(height: 16),
        const Text('Product Title (Hindi / हिंदी):', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 13)),
        const SizedBox(height: 6),
        TextField(controller: _titleHiController, decoration: InputDecoration(border: OutlineInputBorder(borderRadius: BorderRadius.circular(12)))),
        const SizedBox(height: 16),
        Row(
          children: [
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text('Category', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 13)),
                  const SizedBox(height: 6),
                  Container(
                    padding: const EdgeInsets.all(14),
                    decoration: BoxDecoration(color: const Color(0xFFF7F7F7), borderRadius: BorderRadius.circular(12)),
                    child: const Text('Handloom Weaving', style: TextStyle(fontWeight: FontWeight.w600)),
                  ),
                ],
              ),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text('Craft Provenance', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 13)),
                  const SizedBox(height: 6),
                  Container(
                    padding: const EdgeInsets.all(14),
                    decoration: BoxDecoration(color: const Color(0xFFF7F7F7), borderRadius: BorderRadius.circular(12)),
                    child: const Text('Banarasi Silk', style: TextStyle(fontWeight: FontWeight.w600)),
                  ),
                ],
              ),
            ),
          ],
        ),
        const SizedBox(height: 16),
        const Text('Artisan Story & Provenance Note:', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 13)),
        const SizedBox(height: 6),
        TextField(controller: _storyController, maxLines: 3, decoration: InputDecoration(border: OutlineInputBorder(borderRadius: BorderRadius.circular(12)))),
        const SizedBox(height: 16),
        const Text('Buyer Search Tags:', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 13)),
        const SizedBox(height: 8),
        const Wrap(
          spacing: 8,
          children: [
            Chip(label: Text('#Pure Silk')),
            Chip(label: Text('#Zari Work')),
            Chip(label: Text('#GI Tagged')),
            Chip(label: Text('#Handloom')),
          ],
        ),
        const SizedBox(height: 24),
        PrimaryButton(
          label: 'Next Step →',
          onPressed: () => setState(() => _currentStep = 5),
        ),
      ],
    );
  }

  // STEP 5: Smart Fair-Wage Pricing
  Widget _buildStep5FairWagePricing() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const Text('STEP 5 OF 6', style: TextStyle(fontSize: 12, fontWeight: FontWeight.bold, color: AppColors.primaryGoldDark)),
        const SizedBox(height: 6),
        const Text('Smart Fair-Wage Pricing', style: TextStyle(fontSize: 22, fontWeight: FontWeight.w800)),
        const SizedBox(height: 4),
        const Text('Never underprice your hard work. We calculate raw materials + fair artisan hourly wages.', style: TextStyle(color: Colors.grey)),
        const SizedBox(height: 20),
        Row(
          children: [
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text('Material Cost', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 13)),
                  const SizedBox(height: 6),
                  TextField(
                    controller: _materialCostController,
                    keyboardType: TextInputType.number,
                    onChanged: (_) => setState(() {}),
                    decoration: InputDecoration(prefixText: '₹ ', border: OutlineInputBorder(borderRadius: BorderRadius.circular(12))),
                  ),
                ],
              ),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text('Crafting Hours', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 13)),
                  const SizedBox(height: 6),
                  TextField(
                    controller: _craftingHoursController,
                    keyboardType: TextInputType.number,
                    onChanged: (_) => setState(() {}),
                    decoration: InputDecoration(suffixText: 'Hours', border: OutlineInputBorder(borderRadius: BorderRadius.circular(12))),
                  ),
                ],
              ),
            ),
          ],
        ),
        const SizedBox(height: 20),
        Container(
          padding: const EdgeInsets.all(20),
          decoration: BoxDecoration(
            color: Colors.white,
            borderRadius: BorderRadius.circular(16),
            border: Border.all(color: AppColors.primaryGold, width: 2),
            boxShadow: [
              BoxShadow(color: AppColors.primaryGold.withOpacity(0.1), blurRadius: 10, offset: const Offset(0, 4)),
            ],
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  const Text('AI SUGGESTED SELLING PRICE', style: TextStyle(fontSize: 11, fontWeight: FontWeight.bold, color: Colors.grey)),
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                    decoration: BoxDecoration(color: const Color(0xFFFFF4D3), borderRadius: BorderRadius.circular(12)),
                    child: const Text('Fair Trade Certified', style: TextStyle(fontSize: 11, fontWeight: FontWeight.bold, color: Color(0xFF8B6400))),
                  ),
                ],
              ),
              const SizedBox(height: 10),
              Row(
                crossAxisAlignment: CrossAxisAlignment.baseline,
                textBaseline: TextBaseline.alphabetic,
                children: [
                  Text('₹\${suggestedPrice.toStringAsFixed(0)}', style: const TextStyle(fontSize: 32, fontWeight: FontWeight.w900, color: AppColors.textDark)),
                  const SizedBox(width: 10),
                  const Text('(Min ₹5,140)', style: TextStyle(fontSize: 13, color: Colors.grey)),
                ],
              ),
              const Divider(height: 24),
              const Text('Why this price?', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 13)),
              const SizedBox(height: 6),
              const Text('• Raw materials: ₹2800', style: TextStyle(fontSize: 12, color: Colors.grey)),
              const Text('• Artisan labour: 36 hrs × ₹65/hr = ₹2340', style: TextStyle(fontSize: 12, color: Colors.grey)),
              const Text('• 35% craft reserve margin for business growth', style: TextStyle(fontSize: 12, color: Colors.grey)),
            ],
          ),
        ),
        const SizedBox(height: 24),
        PrimaryButton(
          label: 'Next Step →',
          onPressed: () => setState(() => _currentStep = 6),
        ),
      ],
    );
  }

  // STEP 6: Catalog Preview
  Widget _buildStep6CatalogPreview() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const Text('STEP 6 OF 6', style: TextStyle(fontSize: 12, fontWeight: FontWeight.bold, color: AppColors.primaryGoldDark)),
        const SizedBox(height: 6),
        const Text('Catalog Preview', style: TextStyle(fontSize: 22, fontWeight: FontWeight.w800)),
        const SizedBox(height: 4),
        const Text('This is exactly how institutional buyers and craft lovers will see your product.', style: TextStyle(color: Colors.grey)),
        const SizedBox(height: 18),
        Container(
          decoration: BoxDecoration(
            color: Colors.white,
            borderRadius: BorderRadius.circular(16),
            border: Border.all(color: AppColors.borderLight),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              ClipRRect(
                borderRadius: const BorderRadius.vertical(top: Radius.circular(16)),
                child: Image.network(
                  'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&auto=format&fit=crop&q=80',
                  height: 220,
                  width: double.infinity,
                  fit: BoxFit.cover,
                ),
              ),
              Padding(
                padding: const EdgeInsets.all(16),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Expanded(
                          child: Text(
                            _titleEnController.text,
                            style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
                          ),
                        ),
                        Text('₹\${suggestedPrice.toStringAsFixed(0)}', style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w900, color: AppColors.primaryGoldDark)),
                      ],
                    ),
                    const SizedBox(height: 4),
                    Text(_titleHiController.text, style: const TextStyle(fontSize: 13, color: Colors.grey)),
                    const SizedBox(height: 10),
                    Text(_storyController.text, style: const TextStyle(fontSize: 13, color: AppColors.textDark, height: 1.4)),
                    const SizedBox(height: 12),
                    const Wrap(
                      spacing: 6,
                      children: [
                        Chip(label: Text('Pure Silk', style: TextStyle(fontSize: 11))),
                        Chip(label: Text('Zari Work', style: TextStyle(fontSize: 11))),
                        Chip(label: Text('GI Tagged', style: TextStyle(fontSize: 11))),
                      ],
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
        const SizedBox(height: 24),
        PrimaryButton(
          label: 'Add to My Catalog →',
          onPressed: () => setState(() => _currentStep = 7),
        ),
      ],
    );
  }

  // SUCCESS STEP: Product Added
  Widget _buildSuccessStep() {
    return Column(
      mainAxisAlignment: MainAxisAlignment.center,
      children: [
        const SizedBox(height: 40),
        Container(
          width: 90,
          height: 90,
          decoration: const BoxDecoration(
            color: AppColors.primaryGoldLight,
            shape: BoxShape.circle,
          ),
          child: const Center(
            child: Icon(Icons.celebration, color: AppColors.primaryGoldDark, size: 48),
          ),
        ),
        const SizedBox(height: 24),
        const Text('Product Added to Your Catalog!', style: TextStyle(fontSize: 22, fontWeight: FontWeight.w800), textAlign: TextAlign.center),
        const SizedBox(height: 8),
        const Text(
          'Your craft is now digitized and ready to share with B2B buyers and exhibitions.',
          textAlign: TextAlign.center,
          style: TextStyle(fontSize: 14, color: Colors.grey),
        ),
        const SizedBox(height: 36),
        ElevatedButton.icon(
          onPressed: () {
            ScaffoldMessenger.of(context).showSnackBar(
              const SnackBar(content: Text('✨ Product link copied for WhatsApp sharing!')),
            );
          },
          icon: const Icon(Icons.share, color: Colors.white),
          label: const Text('Share on WhatsApp', style: TextStyle(color: Colors.white, fontWeight: FontWeight.bold)),
          style: ElevatedButton.styleFrom(
            backgroundColor: const Color(0xFF25D366),
            minimumSize: const Size(double.infinity, 54),
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(30)),
          ),
        ),
        const SizedBox(height: 12),
        PrimaryButton(
          label: 'Go to My Catalog',
          isSecondary: true,
          onPressed: () => Navigator.pushReplacementNamed(context, '/catalog'),
        ),
      ],
    );
  }
}
`
  },
  {
    path: 'lib/screens/orders_screen.dart',
    category: 'screens',
    code: `import 'package:flutter/material.dart';
import '../theme/app_theme.dart';
import '../widgets/custom_app_bar.dart';

class OrdersScreen extends StatefulWidget {
  const OrdersScreen({Key? key}) : super(key: key);

  @override
  State<OrdersScreen> createState() => _OrdersScreenState();
}

class _OrdersScreenState extends State<OrdersScreen> with SingleTickerProviderStateMixin {
  late TabController _tabController;

  final List<Map<String, dynamic>> _orders = [
    {
      'id': '#ORD-9421',
      'buyerName': 'Hastkala Heritage Emporium',
      'buyerType': 'B2B Retailer (New Delhi)',
      'location': 'Connaught Place, New Delhi',
      'phone': '+91 91234 56789',
      'amount': 27400,
      'status': 'new',
      'items': '4 × Handwoven Banarasi Katan Silk Saree',
    },
    {
      'id': '#ORD-9388',
      'buyerName': 'Sanskriti Handlooms Collective',
      'buyerType': 'Exhibition Consignment (Ahmedabad)',
      'location': 'C.G. Road, Ahmedabad',
      'phone': '+91 98760 11223',
      'amount': 11400,
      'status': 'in_progress',
      'items': '2 × Handwoven Banarasi Katan Silk Saree',
    },
    {
      'id': '#ORD-9210',
      'buyerName': 'Dastkar Craft Council',
      'buyerType': 'Exhibition Consignment',
      'location': 'Kisan Haat, Andheria Modh, New Delhi',
      'phone': '+91 94433 22110',
      'amount': 10000,
      'status': 'completed',
      'items': '8 × Handmade Terracotta Decorative Urli',
      'settlementNote': 'Delivered & Settled directly to artisan bank account',
    },
  ];

  @override
  void initState() {
    super.initState();
    _tabController = TabController(length: 3, vsync: this);
  }

  @override
  Widget build(BuildContext context) {
    final newOrders = _orders.where((o) => o['status'] == 'new').toList();
    final inProgressOrders = _orders.where((o) => o['status'] == 'in_progress').toList();
    final completedOrders = _orders.where((o) => o['status'] == 'completed').toList();

    return Scaffold(
      backgroundColor: AppColors.background,
      appBar: CustomAppBar(
        title: 'B2B & Exhibition Orders',
      ),
      body: SafeArea(
        child: Column(
          children: [
            Container(
              color: Colors.white,
              child: TabBar(
                controller: _tabController,
                indicatorColor: AppColors.primaryGold,
                labelColor: AppColors.textDark,
                unselectedLabelColor: Colors.grey,
                indicatorWeight: 3,
                tabs: [
                  Tab(text: 'New (\${newOrders.length})'),
                  Tab(text: 'In Progress (\${inProgressOrders.length})'),
                  Tab(text: 'Completed (\${completedOrders.length})'),
                ],
              ),
            ),
            Expanded(
              child: TabBarView(
                controller: _tabController,
                children: [
                  _buildOrdersList(newOrders, 'new'),
                  _buildOrdersList(inProgressOrders, 'in_progress'),
                  _buildOrdersList(completedOrders, 'completed'),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildOrdersList(List<Map<String, dynamic>> list, String status) {
    if (list.isEmpty) {
      return Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(Icons.shopping_bag_outlined, size: 48, color: Colors.grey.shade300),
            const SizedBox(height: 12),
            const Text('No orders in this status', style: TextStyle(color: Colors.grey, fontSize: 14)),
          ],
        ),
      );
    }

    return ListView.builder(
      padding: const EdgeInsets.all(16),
      itemCount: list.length,
      itemBuilder: (context, idx) {
        final ord = list[idx];
        return Container(
          margin: const EdgeInsets.only(bottom: 16),
          padding: const EdgeInsets.all(18),
          decoration: BoxDecoration(
            color: Colors.white,
            borderRadius: BorderRadius.circular(16),
            border: Border.all(color: AppColors.borderLight),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Text('ORDER \${ord['id']}', style: const TextStyle(fontSize: 11, fontWeight: FontWeight.bold, color: Colors.grey)),
                  Text('₹\${ord['amount']}', style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w900, color: AppColors.textDark)),
                ],
              ),
              const SizedBox(height: 8),
              Text(ord['buyerName'], style: const TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
              Text(ord['buyerType'], style: const TextStyle(fontSize: 12, color: Colors.grey)),
              const Divider(height: 20),
              Text(ord['items'], style: const TextStyle(fontWeight: FontWeight.w600, fontSize: 13)),
              const SizedBox(height: 4),
              Row(
                children: [
                  const Icon(Icons.location_on_outlined, size: 14, color: Colors.grey),
                  const SizedBox(width: 4),
                  Text(ord['location'], style: const TextStyle(fontSize: 12, color: Colors.grey)),
                ],
              ),
              const SizedBox(height: 16),
              if (status == 'new')
                Row(
                  children: [
                    Expanded(
                      child: ElevatedButton(
                        onPressed: () {
                          setState(() => ord['status'] = 'in_progress');
                          ScaffoldMessenger.of(context).showSnackBar(
                            SnackBar(content: Text('✨ Accepted order \${ord['id']}! Added to In Progress.')),
                          );
                        },
                        style: ElevatedButton.styleFrom(backgroundColor: AppColors.primaryGold),
                        child: const Text('Accept Order', style: TextStyle(color: AppColors.textDark, fontWeight: FontWeight.bold)),
                      ),
                    ),
                    const SizedBox(width: 12),
                    OutlinedButton(
                      onPressed: () {
                        setState(() => _orders.remove(ord));
                      },
                      child: const Text('Decline', style: TextStyle(color: Colors.grey)),
                    ),
                  ],
                ),
              if (status == 'in_progress')
                ElevatedButton(
                  onPressed: () {
                    setState(() {
                      ord['status'] = 'completed';
                      ord['settlementNote'] = 'Delivered & Settled directly to artisan bank account';
                    });
                    ScaffoldMessenger.of(context).showSnackBar(
                      SnackBar(content: Text('✨ Order \${ord['id']} marked as completed!')),
                    );
                  },
                  style: ElevatedButton.styleFrom(
                    backgroundColor: Colors.black87,
                    minimumSize: const Size(double.infinity, 44),
                  ),
                  child: const Text('Mark as Dispatched / Completed', style: TextStyle(color: Colors.white)),
                ),
              if (status == 'completed' && ord['settlementNote'] != null)
                Container(
                  padding: const EdgeInsets.all(10),
                  decoration: BoxDecoration(color: const Color(0xFFE8F5E9), borderRadius: BorderRadius.circular(8)),
                  child: Row(
                    children: [
                      const Icon(Icons.check_circle, color: Colors.green, size: 16),
                      const SizedBox(width: 8),
                      Expanded(
                        child: Text(ord['settlementNote'], style: const TextStyle(fontSize: 12, color: Colors.green, fontWeight: FontWeight.bold)),
                      ),
                    ],
                  ),
                ),
            ],
          ),
        );
      },
    );
  }
}
`
  },
  {
    path: 'lib/screens/ask_help_chat_screen.dart',
    category: 'screens',
    code: `import 'package:flutter/material.dart';
import '../theme/app_theme.dart';
import '../widgets/custom_app_bar.dart';

class AskHelpChatScreen extends StatefulWidget {
  const AskHelpChatScreen({Key? key}) : super(key: key);

  @override
  State<AskHelpChatScreen> createState() => _AskHelpChatScreenState();
}

class _AskHelpChatScreenState extends State<AskHelpChatScreen> {
  final TextEditingController _msgController = TextEditingController();
  final List<Map<String, String>> _messages = [
    {
      'sender': 'ai',
      'text': 'Namaste Priya ji! I am कलाMITRA AI Sarthi, your virtual craft advisor. How can I assist your artisan business today?',
      'time': '10:00 AM',
    },
    {
      'sender': 'user',
      'text': 'How do I take sharp photos of my handloom sarees with low natural light?',
      'time': '10:02 AM',
    },
    {
      'sender': 'ai',
      'text': 'Use morning window light placed at a 45° angle. Avoid flashlight, which causes glare on zari. कलाMITRA AI Studio will automatically clean the background!',
      'time': '10:02 AM',
    },
  ];

  final List<String> _quickChips = [
    '📷 Photography Tips',
    '🏷️ Pricing Calculation',
    '📜 GI Tag Certification',
    '🧵 Raw Material Sourcing',
    '🏛️ Govt Subsidies',
  ];

  void _send(String text) {
    if (text.trim().isEmpty) return;
    setState(() {
      _messages.add({'sender': 'user', 'text': text, 'time': 'Just now'});
      _msgController.clear();
    });

    Future.delayed(const Duration(milliseconds: 600), () {
      if (!mounted) return;
      setState(() {
        _messages.add({
          'sender': 'ai',
          'text': 'Great question! For authentic Banarasi handloom, ensure you highlight the Kadhwa zari technique. This unlocks premium export buyer interest.',
          'time': 'Just now'
        });
      });
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.white,
      appBar: CustomAppBar(
        title: 'Ask कलाMITRA AI',
        actions: [
          IconButton(
            icon: const Icon(Icons.volume_up_outlined, color: AppColors.primaryGoldDark),
            onPressed: () {},
          ),
        ],
      ),
      body: SafeArea(
        child: Column(
          children: [
            // Quick prompts
            Container(
              height: 48,
              padding: const EdgeInsets.symmetric(vertical: 6),
              child: ListView.builder(
                scrollDirection: Axis.horizontal,
                padding: const EdgeInsets.symmetric(horizontal: 16),
                itemCount: _quickChips.length,
                itemBuilder: (context, idx) {
                  return Padding(
                    padding: const EdgeInsets.only(right: 8.0),
                    child: ActionChip(
                      label: Text(_quickChips[idx], style: const TextStyle(fontSize: 12)),
                      backgroundColor: const Color(0xFFFFF9E6),
                      side: const BorderSide(color: Color(0xFFFFE082)),
                      onPressed: () => _send(_quickChips[idx]),
                    ),
                  );
                },
              ),
            ),
            const Divider(height: 1),
            // Chat list
            Expanded(
              child: ListView.builder(
                padding: const EdgeInsets.all(16),
                itemCount: _messages.length,
                itemBuilder: (context, idx) {
                  final msg = _messages[idx];
                  final isAi = msg['sender'] == 'ai';
                  return Align(
                    alignment: isAi ? Alignment.centerLeft : Alignment.centerRight,
                    child: Container(
                      margin: const EdgeInsets.only(bottom: 12),
                      constraints: BoxConstraints(maxWidth: MediaQuery.of(context).size.width * 0.8),
                      padding: const EdgeInsets.all(14),
                      decoration: BoxDecoration(
                        color: isAi ? const Color(0xFFFFFBEA) : const Color(0xFF1E293B),
                        borderRadius: BorderRadius.circular(16),
                        border: isAi ? Border.all(color: const Color(0xFFFFECB3)) : null,
                      ),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          if (isAi)
                            const Text(
                              '✨ कलाMITRA AI ADVISOR',
                              style: TextStyle(fontSize: 10, fontWeight: FontWeight.bold, color: AppColors.primaryGoldDark),
                            ),
                          if (isAi) const SizedBox(height: 4),
                          Text(
                            msg['text']!,
                            style: TextStyle(
                              fontSize: 14,
                              color: isAi ? AppColors.textDark : Colors.white,
                              height: 1.4,
                            ),
                          ),
                        ],
                      ),
                    ),
                  );
                },
              ),
            ),
            // Input bar
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 10),
              decoration: const BoxDecoration(
                color: Colors.white,
                border: Border(top: BorderSide(color: AppColors.borderLight)),
              ),
              child: Row(
                children: [
                  IconButton(
                    icon: const Icon(Icons.mic, color: AppColors.primaryGoldDark),
                    onPressed: () {
                      _send('How can I apply for PM Vishwakarma ₹15,000 tool kit subsidy?');
                    },
                  ),
                  Expanded(
                    child: TextField(
                      controller: _msgController,
                      decoration: const InputDecoration(
                        hintText: 'Ask anything in Hindi or English...',
                        border: InputBorder.none,
                      ),
                      onSubmitted: _send,
                    ),
                  ),
                  IconButton(
                    icon: const Icon(Icons.send, color: AppColors.primaryGoldDark),
                    onPressed: () => _send(_msgController.text),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}
`
  },
  {
    path: 'lib/screens/inventory_screen.dart',
    category: 'screens',
    code: `import 'package:flutter/material.dart';
import '../theme/app_theme.dart';
import '../widgets/custom_app_bar.dart';

class InventoryScreen extends StatefulWidget {
  const InventoryScreen({Key? key}) : super(key: key);

  @override
  State<InventoryScreen> createState() => _InventoryScreenState();
}

class _InventoryScreenState extends State<InventoryScreen> {
  final List<Map<String, dynamic>> _items = [
    {
      'title': 'Handwoven Banarasi Katan Silk Saree',
      'category': 'HANDLOOM WEAVING',
      'price': 6939,
      'stock': 5,
      'status': 'Good',
      'image': 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&auto=format&fit=crop&q=80',
    },
    {
      'title': 'Handwoven Banarasi Katan Silk Saree',
      'category': 'HANDLOOM WEAVING',
      'price': 6850,
      'stock': 8,
      'status': 'Good',
      'image': 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=600&auto=format&fit=crop&q=80',
    },
    {
      'title': 'Handmade Terracotta Decorative Urli',
      'category': 'TERRACOTTA POTTERY',
      'price': 1250,
      'stock': 14,
      'status': 'Good',
      'image': 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=600&auto=format&fit=crop&q=80',
    },
    {
      'title': 'Channapatna Non-Toxic Woodcraft Toys',
      'category': 'WOODCRAFT',
      'price': 890,
      'stock': 22,
      'status': 'Good',
      'image': 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=600&auto=format&fit=crop&q=80',
    },
    {
      'title': 'Jaipur Hand Block Printed Cotton Bedsheet',
      'category': 'BLOCK PRINTING',
      'price': 950,
      'stock': 3,
      'status': 'Low',
      'image': 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=600&auto=format&fit=crop&q=80',
    },
  ];

  int get totalStock => _items.fold(0, (acc, item) => acc + (item['stock'] as int));
  int get lowStockCount => _items.where((item) => (item['stock'] as int) <= 3).length;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.background,
      appBar: CustomAppBar(
        title: 'Craft Inventory',
      ),
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(16),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  Expanded(
                    child: Container(
                      padding: const EdgeInsets.all(16),
                      decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(16), border: Border.all(color: AppColors.borderLight)),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          const Row(
                            children: [
                              Icon(Icons.inventory_2_outlined, size: 16, color: Colors.grey),
                              SizedBox(width: 4),
                              Text('Total Units', style: TextStyle(fontSize: 12, color: Colors.grey)),
                            ],
                          ),
                          const SizedBox(height: 6),
                          Text('\$totalStock In Stock', style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w900)),
                        ],
                      ),
                    ),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: Container(
                      padding: const EdgeInsets.all(16),
                      decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(16), border: Border.all(color: AppColors.borderLight)),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          const Row(
                            children: [
                              Icon(Icons.warning_amber_rounded, size: 16, color: Colors.orange),
                              SizedBox(width: 4),
                              Text('Low Stock', style: TextStyle(fontSize: 12, color: Colors.grey)),
                            ],
                          ),
                          const SizedBox(height: 6),
                          Text('\$lowStockCount Products', style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w900, color: Colors.orange)),
                        ],
                      ),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 20),
              const Text('Live Artisan Stock & Adjustments', style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
              const SizedBox(height: 12),
              ListView.builder(
                shrinkWrap: true,
                physics: const NeverScrollableScrollPhysics(),
                itemCount: _items.length,
                itemBuilder: (context, idx) {
                  final item = _items[idx];
                  return Container(
                    margin: const EdgeInsets.only(bottom: 12),
                    padding: const EdgeInsets.all(12),
                    decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(16), border: Border.all(color: AppColors.borderLight)),
                    child: Row(
                      children: [
                        ClipRRect(
                          borderRadius: BorderRadius.circular(10),
                          child: Image.network(item['image'], width: 70, height: 70, fit: BoxFit.cover),
                        ),
                        const SizedBox(width: 12),
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(item['category'], style: const TextStyle(fontSize: 10, fontWeight: FontWeight.bold, color: Colors.grey)),
                              const SizedBox(height: 2),
                              Text(item['title'], maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 13)),
                              const SizedBox(height: 2),
                              Text('₹\${item['price']}', style: const TextStyle(color: Colors.grey, fontSize: 12)),
                            ],
                          ),
                        ),
                        Row(
                          children: [
                            IconButton(
                              icon: const Icon(Icons.remove_circle_outline, size: 22, color: Colors.grey),
                              onPressed: () {
                                if (item['stock'] > 0) {
                                  setState(() => item['stock']--);
                                }
                              },
                            ),
                            Text('\${item['stock']}', style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 15)),
                            IconButton(
                              icon: const Icon(Icons.add_circle_outline, size: 22, color: AppColors.primaryGoldDark),
                              onPressed: () {
                                setState(() => item['stock']++);
                              },
                            ),
                          ],
                        ),
                      ],
                    ),
                  );
                },
              ),
            ],
          ),
        ),
      ),
    );
  }
}
`
  },
  {
    path: 'lib/screens/catalog_screen.dart',
    category: 'screens',
    code: `import 'package:flutter/material.dart';
import '../theme/app_theme.dart';
import '../widgets/custom_app_bar.dart';

class CatalogScreen extends StatefulWidget {
  const CatalogScreen({Key? key}) : super(key: key);

  @override
  State<CatalogScreen> createState() => _CatalogScreenState();
}

class _CatalogScreenState extends State<CatalogScreen> {
  String _selectedCategory = 'All';
  final List<String> _categories = ['All', 'Handloom Weaving', 'Terracotta Pottery', 'Block Printing', 'Woodcraft'];

  final List<Map<String, dynamic>> _catalog = [
    {
      'titleEn': 'Handwoven Banarasi Katan Silk Saree',
      'titleHi': 'हाथ से बुनी बनारसी कातान सिल्क साड़ी',
      'category': 'Handloom Weaving',
      'price': 6939,
      'stock': 5,
      'image': 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&auto=format&fit=crop&q=80',
    },
    {
      'titleEn': 'Handmade Terracotta Decorative Urli',
      'titleHi': 'हस्तनिर्मित टेराकोटा पारंपरिक उरली',
      'category': 'Terracotta Pottery',
      'price': 1250,
      'stock': 14,
      'image': 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=600&auto=format&fit=crop&q=80',
    },
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.background,
      appBar: CustomAppBar(
        title: 'My Digital Catalog',
        actions: [
          IconButton(
            icon: const Icon(Icons.file_download_outlined, color: AppColors.primaryGoldDark),
            onPressed: () {},
          ),
        ],
      ),
      body: SafeArea(
        child: Column(
          children: [
            Padding(
              padding: const EdgeInsets.all(16),
              child: TextField(
                decoration: InputDecoration(
                  hintText: 'Search craft, silk, terracotta, GI tag...',
                  prefixIcon: const Icon(Icons.search),
                  filled: true,
                  fillColor: Colors.white,
                  border: OutlineInputBorder(borderRadius: BorderRadius.circular(12), borderSide: BorderSide.none),
                ),
              ),
            ),
            SizedBox(
              height: 40,
              child: ListView.builder(
                scrollDirection: Axis.horizontal,
                padding: const EdgeInsets.symmetric(horizontal: 16),
                itemCount: _categories.length,
                itemBuilder: (context, idx) {
                  final cat = _categories[idx];
                  final isSelected = cat == _selectedCategory;
                  return Padding(
                    padding: const EdgeInsets.only(right: 8.0),
                    child: ChoiceChip(
                      label: Text(cat),
                      selected: isSelected,
                      selectedColor: AppColors.textDark,
                      backgroundColor: Colors.white,
                      labelStyle: TextStyle(color: isSelected ? Colors.white : AppColors.textDark, fontSize: 12),
                      onSelected: (val) => setState(() => _selectedCategory = cat),
                    ),
                  );
                },
              ),
            ),
            const SizedBox(height: 12),
            Expanded(
              child: ListView.builder(
                padding: const EdgeInsets.all(16),
                itemCount: _catalog.length,
                itemBuilder: (context, idx) {
                  final item = _catalog[idx];
                  return Container(
                    margin: const EdgeInsets.only(bottom: 16),
                    decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(16), border: Border.all(color: AppColors.borderLight)),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        ClipRRect(
                          borderRadius: const BorderRadius.vertical(top: Radius.circular(16)),
                          child: Image.network(item['image'], height: 180, width: double.infinity, fit: BoxFit.cover),
                        ),
                        Padding(
                          padding: const EdgeInsets.all(14),
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Row(
                                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                                children: [
                                  Text(item['category'], style: const TextStyle(fontSize: 11, fontWeight: FontWeight.bold, color: AppColors.primaryGoldDark)),
                                  Text('₹\${item['price']}', style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w900, color: AppColors.textDark)),
                                ],
                              ),
                              const SizedBox(height: 4),
                              Text(item['titleEn'], style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 15)),
                              Text(item['titleHi'], style: const TextStyle(color: Colors.grey, fontSize: 13)),
                            ],
                          ),
                        ),
                      ],
                    ),
                  );
                },
              ),
            ),
          ],
        ),
      ),
    );
  }
}
`
  },
  {
    path: 'lib/screens/schemes_screen.dart',
    category: 'screens',
    code: `import 'package:flutter/material.dart';
import '../theme/app_theme.dart';
import '../widgets/custom_app_bar.dart';

class SchemesScreen extends StatelessWidget {
  const SchemesScreen({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.background,
      appBar: CustomAppBar(
        title: 'Government & Market Schemes',
      ),
      body: SafeArea(
        child: ListView(
          padding: const EdgeInsets.all(16),
          children: [
            Container(
              padding: const EdgeInsets.all(14),
              decoration: BoxDecoration(color: AppColors.tagYellowBg, borderRadius: BorderRadius.circular(12)),
              child: const Row(
                children: [
                  Icon(Icons.info_outline, color: AppColors.primaryGoldDark),
                  SizedBox(width: 10),
                  Expanded(
                    child: Text(
                      'Curated official artisan schemes: MSME Vishwakarma, Ministry of Textiles, and UNESCO craft grants.',
                      style: TextStyle(fontSize: 12, color: AppColors.tagYellowText),
                    ),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 16),
            _buildSchemeCard(
              badge: 'GOVT SCHEME',
              title: 'PM Vishwakarma Scheme - Tool Kit & Credit',
              ministry: 'Ministry of Micro, Small and Medium Enterprises (MSME)',
              benefit: '₹15,000 Tool Incentive + Collateral-Free ₹3 Lakh Loan at 5%',
              desc: 'End-to-end support for traditional artisans including modern toolkits, digital transaction incentives, and skill training.',
              deadline: 'Open All Year 2026',
            ),
            const SizedBox(height: 16),
            _buildSchemeCard(
              badge: 'TRADE FAIR',
              title: 'Surajkund International Crafts Mela 2026',
              ministry: 'Haryana Tourism & Ministry of Textiles',
              benefit: 'Free Stall Space + Daily TA/DA Allowance for Master Weavers',
              desc: "World's largest craft fair attracting 1.5 million visitors and international buyers.",
              deadline: 'November 15, 2026',
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildSchemeCard({
    required String badge,
    required String title,
    required String ministry,
    required String benefit,
    required String desc,
    required String deadline,
  }) {
    return Container(
      padding: const EdgeInsets.all(18),
      decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(16), border: Border.all(color: AppColors.borderLight)),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                decoration: BoxDecoration(color: AppColors.tagYellowBg, borderRadius: BorderRadius.circular(8)),
                child: Text(badge, style: const TextStyle(fontSize: 10, fontWeight: FontWeight.bold, color: AppColors.tagYellowText)),
              ),
              Row(
                children: [
                  const Icon(Icons.calendar_today, size: 12, color: Colors.grey),
                  const SizedBox(width: 4),
                  Text(deadline, style: const TextStyle(fontSize: 11, color: Colors.grey)),
                ],
              ),
            ],
          ),
          const SizedBox(height: 10),
          Text(title, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
          Text(ministry, style: const TextStyle(fontSize: 12, color: Colors.grey)),
          const SizedBox(height: 12),
          Container(
            padding: const EdgeInsets.all(12),
            decoration: BoxDecoration(color: AppColors.background, borderRadius: BorderRadius.circular(10)),
            child: Text(benefit, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 13, color: AppColors.primaryGoldDark)),
          ),
          const SizedBox(height: 12),
          Text(desc, style: const TextStyle(fontSize: 13, color: Colors.grey, height: 1.4)),
          const SizedBox(height: 16),
          ElevatedButton(
            onPressed: () {},
            style: ElevatedButton.styleFrom(
              backgroundColor: AppColors.primaryGold,
              minimumSize: const Size(double.infinity, 44),
            ),
            child: const Text('View Details & Apply ↗', style: TextStyle(color: AppColors.textDark, fontWeight: FontWeight.bold)),
          ),
        ],
      ),
    );
  }
}
`
  },
  {
    path: 'lib/screens/profile_screen.dart',
    category: 'screens',
    code: `import 'package:flutter/material.dart';
import '../theme/app_theme.dart';
import '../widgets/custom_app_bar.dart';

class ProfileScreen extends StatelessWidget {
  const ProfileScreen({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.background,
      appBar: CustomAppBar(
        title: 'Artisan Profile',
        actions: [
          IconButton(
            icon: const Icon(Icons.settings_outlined, color: AppColors.textDark),
            onPressed: () => Navigator.pushNamed(context, '/settings'),
          ),
        ],
      ),
      body: SafeArea(
        child: ListView(
          padding: const EdgeInsets.all(16),
          children: [
            _buildProfileCard(
              icon: Icons.inventory_2_outlined,
              title: 'Orders & Shipments',
              subtitle: 'Wholesale B2B requests and exhibition consignments',
              onTap: () => Navigator.pushNamed(context, '/orders'),
            ),
            const SizedBox(height: 12),
            _buildProfileCard(
              icon: Icons.trending_up,
              title: 'My Craft Growth & Analytics',
              subtitle: 'Track views, revenue & artisan tiers',
              onTap: () => Navigator.pushNamed(context, '/growth_analytics'),
            ),
            const SizedBox(height: 12),
            _buildProfileCard(
              icon: Icons.group_outlined,
              title: 'Artisan Collaboration Hub',
              subtitle: 'Connect with master weavers, NIFT designers & NGOs',
              onTap: () => Navigator.pushNamed(context, '/collaboration_hub'),
            ),
            const SizedBox(height: 12),
            _buildProfileCard(
              icon: Icons.tune,
              title: 'Settings & Preferences',
              subtitle: 'Language, voice assist & notifications',
              onTap: () => Navigator.pushNamed(context, '/settings'),
            ),
            const SizedBox(height: 32),
            OutlinedButton.icon(
              onPressed: () => Navigator.pushReplacementNamed(context, '/login'),
              icon: const Icon(Icons.logout, color: Colors.red),
              label: const Text('Log Out of कलाMITRA', style: TextStyle(color: Colors.red, fontWeight: FontWeight.bold)),
              style: OutlinedButton.styleFrom(
                side: const BorderSide(color: Colors.redAccent),
                minimumSize: const Size(double.infinity, 50),
                shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(25)),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildProfileCard({
    required IconData icon,
    required String title,
    required String subtitle,
    required VoidCallback onTap,
  }) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(16),
      child: Container(
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(16), border: Border.all(color: AppColors.borderLight)),
        child: Row(
          children: [
            Container(
              padding: const EdgeInsets.all(10),
              decoration: BoxDecoration(color: AppColors.primaryGoldLight, shape: BoxShape.circle),
              child: Icon(icon, color: AppColors.primaryGoldDark, size: 24),
            ),
            const SizedBox(width: 14),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(title, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 15)),
                  const SizedBox(height: 2),
                  Text(subtitle, style: const TextStyle(color: Colors.grey, fontSize: 12)),
                ],
              ),
            ),
            const Icon(Icons.chevron_right, color: Colors.grey),
          ],
        ),
      ),
    );
  }
}
`
  },
  {
    path: 'lib/screens/settings_screen.dart',
    category: 'screens',
    code: `import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../state/easy_mode_state.dart';
import '../theme/app_theme.dart';
import '../widgets/custom_app_bar.dart';

class SettingsScreen extends StatelessWidget {
  const SettingsScreen({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    final easyMode = Provider.of<EasyModeState>(context);

    return Scaffold(
      backgroundColor: AppColors.background,
      appBar: CustomAppBar(
        title: 'Settings & Preferences',
      ),
      body: SafeArea(
        child: ListView(
          padding: const EdgeInsets.all(16),
          children: [
            // User Card
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(16), border: Border.all(color: AppColors.borderLight)),
              child: Row(
                children: [
                  CircleAvatar(
                    radius: 24,
                    backgroundColor: AppColors.primaryGoldLight,
                    child: const Icon(Icons.person, color: AppColors.primaryGoldDark),
                  ),
                  const SizedBox(width: 12),
                  const Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text('anjali', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
                        Text('Edit profile details, DOB, address & craft', style: TextStyle(fontSize: 12, color: Colors.grey)),
                      ],
                    ),
                  ),
                  TextButton(
                    onPressed: () => Navigator.pushNamed(context, '/profile_setup'),
                    child: const Text('Edit >', style: TextStyle(color: AppColors.primaryGoldDark, fontWeight: FontWeight.bold)),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 20),
            const Text('APP PREFERENCES', style: TextStyle(fontSize: 12, fontWeight: FontWeight.bold, color: Colors.grey)),
            const SizedBox(height: 8),
            Container(
              decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(16), border: Border.all(color: AppColors.borderLight)),
              child: Column(
                children: [
                  ListTile(
                    leading: const Icon(Icons.translate, color: AppColors.primaryGoldDark),
                    title: const Text('App Language (भाषा)', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 14)),
                    subtitle: Text('Currently: \${easyMode.selectedLanguageName}'),
                    trailing: const Icon(Icons.chevron_right),
                    onTap: () => Navigator.pushNamed(context, '/language'),
                  ),
                  const Divider(height: 1),
                  SwitchListTile(
                    secondary: const Icon(Icons.notifications_outlined, color: AppColors.primaryGoldDark),
                    title: const Text('Order & Scheme Alerts', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 14)),
                    subtitle: const Text('SMS & notification reminders', style: TextStyle(fontSize: 12)),
                    value: true,
                    activeColor: AppColors.primaryGold,
                    onChanged: (val) {},
                  ),
                  const Divider(height: 1),
                  Padding(
                    padding: const EdgeInsets.all(16),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Row(
                          mainAxisAlignment: MainAxisAlignment.spaceBetween,
                          children: [
                            const Row(
                              children: [
                                Icon(Icons.text_fields, color: AppColors.primaryGoldDark),
                                SizedBox(width: 8),
                                Text('Text Size Preference', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 14)),
                              ],
                            ),
                            Text(
                              easyMode.isEasyMode ? 'Large (Easy Mode)' : 'Standard',
                              style: const TextStyle(fontWeight: FontWeight.bold, color: AppColors.primaryGoldDark),
                            ),
                          ],
                        ),
                        const SizedBox(height: 8),
                        Slider(
                          value: easyMode.isEasyMode ? 1.0 : 0.0,
                          divisions: 1,
                          activeColor: AppColors.primaryGold,
                          inactiveColor: Colors.grey.shade300,
                          onChanged: (val) {
                            easyMode.toggleEasyMode(val > 0.5);
                          },
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 20),
            const Text('SUPPORT & SECURITY', style: TextStyle(fontSize: 12, fontWeight: FontWeight.bold, color: Colors.grey)),
            const SizedBox(height: 8),
            Container(
              decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(16), border: Border.all(color: AppColors.borderLight)),
              child: const Column(
                children: [
                  ListTile(
                    leading: Icon(Icons.help_outline, color: AppColors.primaryGoldDark),
                    title: Text('Helpline & AI Artisan Support', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 14)),
                    subtitle: Text('Toll-free voice assistance & guidance', style: TextStyle(fontSize: 12)),
                    trailing: Icon(Icons.chevron_right),
                  ),
                  Divider(height: 1),
                  ListTile(
                    leading: Icon(Icons.verified_outlined, color: AppColors.primaryGoldDark),
                    title: Text('Artisan Design IP Protection', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 14)),
                    subtitle: Text('GI Registry & blockchain timestamping', style: TextStyle(fontSize: 12)),
                    trailing: Icon(Icons.chevron_right),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}
`
  },
  {
    path: 'lib/screens/growth_analytics_screen.dart',
    category: 'screens',
    code: `import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../state/easy_mode_state.dart';
import '../theme/app_theme.dart';
import '../widgets/custom_app_bar.dart';

class GrowthAnalyticsScreen extends StatelessWidget {
  const GrowthAnalyticsScreen({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    final easyMode = Provider.of<EasyModeState>(context);

    return Scaffold(
      backgroundColor: AppColors.background,
      appBar: const CustomAppBar(
        title: 'My Craft Growth & Analytics',
      ),
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(16.0),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              // Tier Progress Card
              Container(
                padding: const EdgeInsets.all(18),
                decoration: BoxDecoration(
                  color: Colors.white,
                  borderRadius: BorderRadius.circular(16),
                  border: Border.all(color: AppColors.borderLight),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Text(
                          'CATALOG DIGITIZATION',
                          style: TextStyle(
                            fontSize: 11 * easyMode.scaleFactor,
                            fontWeight: FontWeight.bold,
                            letterSpacing: 1.1,
                            color: Colors.grey.shade500,
                          ),
                        ),
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                          decoration: BoxDecoration(
                            color: AppColors.tagYellowBg,
                            borderRadius: BorderRadius.circular(20),
                            border: Border.all(color: AppColors.primaryGold.withOpacity(0.5)),
                          ),
                          child: const Row(
                            children: [
                              Icon(Icons.military_tech, size: 16, color: AppColors.primaryGoldDark),
                              SizedBox(width: 4),
                              Text(
                                'Silver Artisan Tier',
                                style: TextStyle(
                                  fontSize: 11,
                                  fontWeight: FontWeight.bold,
                                  color: AppColors.primaryGoldDark,
                                ),
                              ),
                            ],
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 12),
                    Row(
                      crossAxisAlignment: CrossAxisAlignment.baseline,
                      textBaseline: TextBaseline.alphabetic,
                      children: [
                        Text(
                          '6',
                          style: TextStyle(
                            fontSize: 28 * easyMode.scaleFactor,
                            fontWeight: FontWeight.w900,
                            color: AppColors.textDark,
                          ),
                        ),
                        const SizedBox(width: 6),
                        Text(
                          '/ 10 Products Digitized',
                          style: TextStyle(
                            fontSize: 14 * easyMode.scaleFactor,
                            fontWeight: FontWeight.w600,
                            color: Colors.grey.shade500,
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 12),
                    ClipRRect(
                      borderRadius: BorderRadius.circular(10),
                      child: const LinearProgressIndicator(
                        value: 0.6,
                        minHeight: 10,
                        backgroundColor: Color(0xFFF0F0F0),
                        valueColor: AlwaysStoppedAnimation<Color>(AppColors.primaryGold),
                      ),
                    ),
                    const SizedBox(height: 12),
                    Text(
                      'Digitize 4 more products to unlock the National Handloom & Handicraft Export Directory.',
                      style: TextStyle(
                        fontSize: 12 * easyMode.scaleFactor,
                        color: Colors.grey.shade600,
                      ),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 16),

              // 2 Stats Grid
              Row(
                children: [
                  Expanded(
                    child: Container(
                      padding: const EdgeInsets.all(16),
                      decoration: BoxDecoration(
                        color: Colors.white,
                        borderRadius: BorderRadius.circular(16),
                        border: Border.all(color: AppColors.borderLight),
                      ),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Row(
                            children: [
                              Icon(Icons.visibility_outlined, size: 16, color: Colors.grey.shade500),
                              const SizedBox(width: 6),
                              Text('Catalog Views', style: TextStyle(fontSize: 12, fontWeight: FontWeight.bold, color: Colors.grey.shade500)),
                            ],
                          ),
                          const SizedBox(height: 8),
                          Text(
                            '342',
                            style: TextStyle(
                              fontSize: 22 * easyMode.scaleFactor,
                              fontWeight: FontWeight.w900,
                              color: AppColors.textDark,
                            ),
                          ),
                          const SizedBox(height: 4),
                          const Text(
                            '↗ +18% this month',
                            style: TextStyle(fontSize: 11, fontWeight: FontWeight.bold, color: Colors.green),
                          ),
                        ],
                      ),
                    ),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: Container(
                      padding: const EdgeInsets.all(16),
                      decoration: BoxDecoration(
                        color: Colors.white,
                        borderRadius: BorderRadius.circular(16),
                        border: Border.all(color: AppColors.borderLight),
                      ),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Row(
                            children: [
                              Icon(Icons.currency_rupee, size: 16, color: Colors.grey.shade500),
                              const SizedBox(width: 6),
                              Text('Gross Revenue', style: TextStyle(fontSize: 12, fontWeight: FontWeight.bold, color: Colors.grey.shade500)),
                            ],
                          ),
                          const SizedBox(height: 8),
                          Text(
                            '₹48,800',
                            style: TextStyle(
                              fontSize: 22 * easyMode.scaleFactor,
                              fontWeight: FontWeight.w900,
                              color: AppColors.textDark,
                            ),
                          ),
                          const SizedBox(height: 4),
                          Text(
                            '3 Completed B2B Orders',
                            style: TextStyle(fontSize: 11, color: Colors.grey.shade500),
                          ),
                        ],
                      ),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 16),

              // Artisan Performance Insights Card
              Container(
                padding: const EdgeInsets.all(18),
                decoration: BoxDecoration(
                  color: Colors.white,
                  borderRadius: BorderRadius.circular(16),
                  border: Border.all(color: AppColors.borderLight),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Row(
                      children: [
                        Icon(Icons.auto_awesome, color: AppColors.primaryGoldDark, size: 20),
                        SizedBox(width: 8),
                        Text(
                          'Artisan Performance Insights',
                          style: TextStyle(fontSize: 14, fontWeight: FontWeight.bold, color: AppColors.textDark),
                        ),
                      ],
                    ),
                    const SizedBox(height: 12),
                    Text(
                      '• Your Banarasi Silk collection received high inquiry rates from wholesale boutique buyers in New Delhi and Bangalore.',
                      style: TextStyle(fontSize: 13 * easyMode.scaleFactor, color: Colors.grey.shade700, height: 1.4),
                    ),
                    const SizedBox(height: 10),
                    Text(
                      '• Products with detailed fair pricing calculations (materials + artisan labor) sell 40% faster on verified B2B marketplaces.',
                      style: TextStyle(fontSize: 13 * easyMode.scaleFactor, color: Colors.grey.shade700, height: 1.4),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 24),

              // Digitize CTA button
              ElevatedButton.icon(
                onPressed: () => Navigator.pushNamed(context, '/ai_cataloging'),
                icon: const Icon(Icons.add, color: AppColors.textDark),
                label: Text(
                  'Digitize Another Craft Product',
                  style: TextStyle(
                    fontSize: 15 * easyMode.scaleFactor,
                    fontWeight: FontWeight.bold,
                    color: AppColors.textDark,
                  ),
                ),
                style: ElevatedButton.styleFrom(
                  backgroundColor: AppColors.primaryGold,
                  minimumSize: Size(double.infinity, 52 * easyMode.buttonPaddingScale),
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(30)),
                  elevation: 0,
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
`
  },
  {
    path: 'lib/screens/collaboration_hub_screen.dart',
    category: 'screens',
    code: `import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../state/easy_mode_state.dart';
import '../theme/app_theme.dart';
import '../widgets/custom_app_bar.dart';

class CollaborationHubScreen extends StatelessWidget {
  const CollaborationHubScreen({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    final easyMode = Provider.of<EasyModeState>(context);

    final hubs = [
      {
        'title': 'Master Artisans & Guilds',
        'badge': '450 Active Guilds',
        'desc': 'Connect with 1,200+ fellow weavers and craftspeople across Varanasi, Kutch, and Jaipur. Share raw materials and bulk loom orders.',
        'btn': 'Find Fellow Artisans',
        'icon': Icons.groups_outlined,
      },
      {
        'title': 'NIFT Textile Designers',
        'badge': '180 Verified Mentors',
        'desc': 'Collaborate with contemporary product and textile designers to blend traditional GI motifs with modern export silhouettes.',
        'btn': 'Request Design Mentorship',
        'icon': Icons.school_outlined,
      },
      {
        'title': 'NGOs & Craft Foundations',
        'badge': '85 Partner Orgs',
        'desc': 'Partner with organizations like SEWA, Dastkar, and Craftsvilla Foundation for women artisan tool grants and fair pricing.',
        'btn': 'Connect with NGOs',
        'icon': Icons.volunteer_activism_outlined,
      },
      {
        'title': 'Verified B2B Buyers & Curators',
        'badge': '320 Verified Buyers',
        'desc': 'Direct institutional buyers seeking certified ethical handicrafts, museum stores, and boutique hotels.',
        'btn': 'Browse Buyer RFQs',
        'icon': Icons.storefront_outlined,
      },
    ];

    return Scaffold(
      backgroundColor: AppColors.background,
      appBar: const CustomAppBar(
        title: 'Artisan Collaboration Hub',
      ),
      body: SafeArea(
        child: ListView.separated(
          padding: const EdgeInsets.all(16),
          itemCount: hubs.length,
          separatorBuilder: (_, __) => const SizedBox(height: 14),
          itemBuilder: (context, index) {
            final hub = hubs[index];
            return Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.circular(16),
                border: Border.all(color: AppColors.borderLight),
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Container(
                        padding: const EdgeInsets.all(10),
                        decoration: BoxDecoration(
                          color: AppColors.primaryGoldLight,
                          borderRadius: BorderRadius.circular(12),
                        ),
                        child: Icon(hub['icon'] as IconData, color: AppColors.primaryGoldDark, size: 24),
                      ),
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                        decoration: BoxDecoration(
                          color: AppColors.tagYellowBg,
                          borderRadius: BorderRadius.circular(14),
                          border: Border.all(color: AppColors.primaryGold.withOpacity(0.4)),
                        ),
                        child: Text(
                          hub['badge'] as String,
                          style: const TextStyle(fontSize: 10, fontWeight: FontWeight.bold, color: AppColors.tagYellowText),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 12),
                  Text(
                    hub['title'] as String,
                    style: TextStyle(
                      fontSize: 16 * easyMode.scaleFactor,
                      fontWeight: FontWeight.bold,
                      color: AppColors.textDark,
                    ),
                  ),
                  const SizedBox(height: 6),
                  Text(
                    hub['desc'] as String,
                    style: TextStyle(
                      fontSize: 12 * easyMode.scaleFactor,
                      color: Colors.grey.shade600,
                      height: 1.4,
                    ),
                  ),
                  const SizedBox(height: 14),
                  OutlinedButton(
                    onPressed: () {
                      ScaffoldMessenger.of(context).showSnackBar(
                        SnackBar(
                          content: Text('Connected with \${hub["title"]} network!'),
                          backgroundColor: AppColors.primaryGoldDark,
                        ),
                      );
                    },
                    style: OutlinedButton.styleFrom(
                      side: const BorderSide(color: AppColors.borderLight),
                      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                      minimumSize: const Size(double.infinity, 42),
                    ),
                    child: Row(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        Text(
                          hub['btn'] as String,
                          style: const TextStyle(fontSize: 12, fontWeight: FontWeight.bold, color: AppColors.textDark),
                        ),
                        const SizedBox(width: 6),
                        const Icon(Icons.arrow_forward, size: 14, color: Colors.grey),
                      ],
                    ),
                  ),
                ],
              ),
            );
          },
        ),
      ),
    );
  }
}
`
  }
];
