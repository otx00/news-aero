# Changelog

All notable changes to NEWS AERO will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-10-14

### Added - Initial Release

#### 🎨 UI/UX
- Modern, professional interface inspired by major news platforms
- Optimized for iPhone 14 Pro Max (1290×2796 px)
- Comprehensive design system with tokens (colors, typography, spacing)
- Smooth animations and transitions
- Safe area handling for notches

#### 🌐 Internationalization
- Full French support
- Full English support
- Easy language switching from Mon Espace
- i18next integration

#### 🔐 Authentication
- Email/password login
- User registration with country selection
- Guest mode (browse without account)
- Form validation
- Password requirements enforcement

#### 📱 Screens & Features
- **Onboarding**: 4-slide introduction with skip option
- **Home**: 
  - Categorized news feed
  - Flash news section
  - Popular articles
  - Recent publications
  - E-magazine preview
- **Article Detail**:
  - Full article view with images
  - Reading time estimation
  - Save/unsave functionality
  - Share functionality
  - Tags navigation
- **Search**:
  - Real-time search
  - Advanced filters (category, region, country)
  - Search suggestions
- **Live News**: Real-time updates with refresh
- **E-Magazine**: Magazine library with covers and descriptions
- **My Space**:
  - User profile
  - Saved articles
  - Reading history
  - Library (Docuthèque)
  - Calendar
  - Settings (language, notifications)
  - Support contact
  - Newsletter subscription
  - Jobs section
  - Social media links
  - Legal information

#### 🎯 Preferences
- Multi-select categories:
  - Airlines
  - Airports
  - Business Jets
  - Institutions
  - Training
  - Air Agreements
- Geographic regions:
  - Central Africa
  - West Africa
  - East Africa
  - Southern Africa
  - North Africa
  - All Africa

#### 💾 Data & Storage
- AsyncStorage for offline support
- Mock API with 8 sample articles
- 3 sample magazines
- Article save/unsave functionality
- Reading history tracking
- User preferences persistence

#### 🏗️ Architecture
- React Native 0.73 + Expo SDK 50
- TypeScript 5.3
- Context API for state management
- React Navigation (Stack + Bottom Tabs)
- Modular component architecture
- Custom hooks

#### 🧪 Testing
- Jest configuration
- React Native Testing Library
- Unit tests for components (Button, Input)
- API service tests
- Filter utility tests

#### 📚 Documentation
- Comprehensive README
- Development guide (DEVELOPMENT.md)
- API documentation (API.md)
- Inline code documentation
- TypeScript interfaces

#### 🎨 Components
- Button (primary, secondary, outline, text variants)
- Input (with validation, icons, error states)
- Card (default, elevated, outlined)
- ArticleCard (default, compact, featured)
- CategoryChip (selectable with icons)
- LoadingSpinner

#### 📊 Categories
- Airlines ✈️
- Airports 🛫
- Business Jets 🛩️
- Institutions 🏛️
- Training 🎓
- Air Agreements 📋
- Quotes 💬
- On This Day 📅

#### 🌍 Coverage
- 5 African regions
- 15+ countries
- French and English content

### Developer Experience
- Hot reload
- TypeScript strict mode
- ESLint + Prettier ready
- Git ignore configured
- Environment variables template
- Clear project structure

---

## [Unreleased]

### Planned Features
- [ ] Real API integration
- [ ] Push notifications
- [ ] Full offline mode
- [ ] PDF reader for magazines
- [ ] Social media sharing
- [ ] Comments and likes
- [ ] Dark mode
- [ ] Analytics
- [ ] Tablet optimization
- [ ] Progressive Web App (PWA)

### Known Issues
- Placeholder images need to be replaced with real assets
- Some My Space sub-screens are placeholders
- Related articles section not implemented
- Magazine reader not implemented

---

## Version History

- **1.0.0** - Initial release with core features
- **0.9.0** - Beta version for testing
- **0.1.0** - Alpha version with basic structure

---

For detailed information about each release, see the [Releases](https://github.com/newsaero/app/releases) page.

