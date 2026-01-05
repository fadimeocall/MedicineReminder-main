# 💊 Medicine Reminder

Modern, kullanıcı dostu ilaç hatırlatıcı uygulaması. Expo React Native ile geliştirilmiş, Firebase backend ve Google Gemini AI entegrasyonu ile güçlendirilmiş cross-platform mobil uygulama.

![Expo](https://img.shields.io/badge/Expo-54.0.0-black?style=flat&logo=expo&logoColor=white)
![React Native](https://img.shields.io/badge/React%20Native-0.79.1-61DAFB?style=flat&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7.3-3178C6?style=flat&logo=typescript&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-12.7.0-FFCA28?style=flat&logo=firebase&logoColor=black)
![pnpm](https://img.shields.io/badge/pnpm-8.0.0+-F69220?style=flat&logo=pnpm&logoColor=white)

## 📋 İçindekiler

- [Özellikler](#-özellikler)
- [Teknolojiler](#-teknolojiler)
- [Gereksinimler](#-gereksinimler)
- [Kurulum](#-kurulum)
- [Yapılandırma](#-yapılandırma)
- [Geliştirme](#-geliştirme)
- [Build ve Deploy](#-build-ve-deploy)
- [Proje Yapısı](#-proje-yapısı)
- [Mimari](#-mimari)
- [API Dokümantasyonu](#-api-dokümantasyonu)
- [Sorun Giderme](#-sorun-giderme)
- [Katkıda Bulunma](#-katkıda-bulunma)
- [Lisans](#-lisans)

## ✨ Özellikler

- 🔔 **İlaç Hatırlatıcıları**: Zamanlanmış ilaç hatırlatıcıları oluşturma ve yönetme
- 🤖 **AI Asistan**: Google Gemini AI ile ilaç hakkında sorular sorma
- 📱 **Cross-Platform**: iOS, Android ve Web desteği
- 🔐 **Firebase Authentication**: Güvenli kullanıcı kimlik doğrulama
- ☁️ **Cloud Functions**: Serverless backend ile ölçeklenebilir mimari
- 🎨 **Modern UI/UX**: Expo Router ile file-based routing ve modern tasarım
- 📊 **TypeScript**: Tam tip güvenliği
- 🔄 **Real-time Updates**: Firebase Firestore ile gerçek zamanlı veri senkronizasyonu

## 🛠️ Teknolojiler

### Frontend
- **Expo SDK 54** - React Native framework
- **Expo Router 5** - File-based routing
- **React 19** - UI library
- **TypeScript 5.7** - Type safety
- **React Native Reanimated** - Animasyonlar
- **Lucide React Native** - Icon library

### Backend
- **Firebase Functions v6** - Serverless functions
- **Firebase Firestore** - NoSQL database
- **Firebase Authentication** - User management
- **Google Gemini AI** - AI assistant

### Development Tools
- **pnpm** - Fast, disk space efficient package manager
- **ESLint** - Code linting
- **TypeScript** - Static type checking
- **Firebase Emulator** - Local development

## 📦 Gereksinimler

- **Node.js** >= 18.0.0
- **pnpm** >= 8.0.0
- **Firebase CLI** (otomatik yüklenir)
- **Expo CLI** (otomatik yüklenir)
- **Google Gemini API Key** (AI özelliği için)

## 🚀 Kurulum

### 1. Repository'yi Klonlayın

```bash
git clone <repository-url>
cd MedicineReminder-main
```

### 2. Bağımlılıkları Yükleyin

```bash
# Root dependencies
pnpm install

# Functions dependencies
cd functions
pnpm install
cd ..
```

### 3. Environment Variables Yapılandırın

Root dizinde `.env.local` dosyası oluşturun:

```env
# Firebase Configuration
EXPO_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
EXPO_PUBLIC_FIREBASE_APP_ID=your_app_id

# Gemini AI API Key
GEMINI_API_KEY=your_gemini_api_key

# Firebase Functions Configuration
EXPO_PUBLIC_FUNCTIONS_EMULATOR_HOST=localhost
EXPO_PUBLIC_FUNCTIONS_EMULATOR_PORT=5001
EXPO_PUBLIC_FIREBASE_FUNCTIONS_PROJECT_ID=your_functions_project_id
EXPO_PUBLIC_FUNCTIONS_REGION=us-central1

# Expo Configuration
EXPO_PUBLIC_PROJECT_ID=your_expo_project_id
```

### 4. Firebase Yapılandırması

Firebase projenizi yapılandırın:

```bash
# Firebase'e login olun
firebase login

# Projeyi bağlayın
firebase use <your-project-id>
```

## ⚙️ Yapılandırma

### Firebase Setup

1. [Firebase Console](https://console.firebase.google.com/)'da yeni bir proje oluşturun
2. Authentication'ı etkinleştirin (Email/Password)
3. Firestore Database'i oluşturun
4. Functions'ı etkinleştirin

### Google Gemini API

1. [Google AI Studio](https://makersuite.google.com/app/apikey) adresinden API key alın
2. `.env.local` dosyasına `GEMINI_API_KEY` olarak ekleyin

### Firebase Functions

`firebase.json` dosyasında Functions yapılandırması:

```json
{
  "functions": {
    "source": "functions",
    "predeploy": ["pnpm run build:functions"]
  },
  "emulators": {
    "functions": {
      "host": "0.0.0.0",
      "port": 5001,
      "env": {
        "GEMINI_API_KEY": "your_gemini_api_key"
      }
    }
  }
}
```

## 💻 Geliştirme

### Web Development

```bash
# Web'de development server başlat
pnpm run dev:web
```

Uygulama `http://localhost:8081` adresinde açılacaktır.

### Mobile Development

```bash
# Expo development server başlat
pnpm run dev
```

QR kodu Expo Go uygulaması ile tarayın veya simulator'da açın.

### Firebase Functions Development

```bash
# Functions emulator'ı başlat
pnpm run dev:functions
```

Functions emulator `http://localhost:5001` adresinde çalışacaktır.
Emulator UI `http://127.0.0.1:4000` adresinde erişilebilir.

### Type Checking

```bash
# Tüm proje için type check
pnpm run type-check

# Sadece functions için
pnpm run type-check:functions
```

### Linting

```bash
pnpm run lint
```

## 🏗️ Build ve Deploy

### Android APK Build

```bash
# Production build
pnpm run build
# veya
pnpm run build:android
```

### iOS Build

```bash
pnpm run build:ios
```

### Web Build

```bash
pnpm run build:web
```

### Firebase Functions Deploy

```bash
# Functions'ı build et ve deploy et
pnpm run deploy:functions
```

## 📁 Proje Yapısı

```
MedicineReminder-main/
├── app/                          # Expo Router pages (file-based routing)
│   ├── _layout.tsx              # Root layout
│   ├── (tabs)/                  # Tab navigation group
│   │   ├── _layout.tsx         # Tabs layout
│   │   ├── index.tsx           # Reminders screen
│   │   ├── add.tsx             # Add reminder screen
│   │   ├── ai.tsx              # AI assistant screen
│   │   └── profile.tsx          # Profile screen
│   └── +not-found.tsx          # 404 page
│
├── src/                          # Source code
│   ├── components/              # Reusable components
│   │   ├── features/          # Feature-specific components
│   │   │   └── reminders/
│   │   │       └── ReminderCard.tsx
│   │   └── ui/                # UI components
│   │       └── DateTimePicker.tsx
│   │
│   ├── features/               # Feature modules (feature-based architecture)
│   │   ├── ai/                # AI feature
│   │   │   ├── screens/
│   │   │   │   └── AIScreen.tsx
│   │   │   └── services/
│   │   │       └── aiService.ts
│   │   ├── auth/              # Authentication feature
│   │   │   ├── context/
│   │   │   │   └── AuthContext.tsx
│   │   │   ├── hooks/
│   │   │   │   └── index.ts
│   │   │   └── screens/
│   │   │       └── ProfileScreen.tsx
│   │   └── reminders/         # Reminders feature
│   │       ├── context/
│   │       │   └── ReminderContext.tsx
│   │       ├── screens/
│   │       │   ├── RemindersScreen.tsx
│   │       │   └── AddReminderScreen.tsx
│   │       └── types/
│   │           └── reminder.ts
│   │
│   ├── shared/                 # Shared utilities and configs
│   │   ├── config/
│   │   │   └── firebase.ts    # Firebase configuration
│   │   ├── constants/
│   │   │   └── api.ts        # API endpoints
│   │   └── types/
│   │       └── env.d.ts      # Environment types
│   │
│   └── hooks/                  # Custom React hooks
│       └── useFrameworkReady.ts
│
├── functions/                    # Firebase Cloud Functions
│   ├── src/
│   │   └── services/
│   │       └── gemini.service.ts  # Gemini AI service
│   ├── askMedicineAI.ts        # Main function
│   ├── index.ts               # Functions entry point
│   ├── lib/                   # Compiled JavaScript (generated)
│   ├── package.json           # Functions dependencies
│   └── .env                   # Functions environment variables
│
├── assets/                      # Static assets
│   └── images/
│       ├── icon.png
│       └── favicon.png
│
├── .env.local                  # Environment variables (git ignored)
├── firebase.json               # Firebase configuration
├── app.json                    # Expo configuration
├── tsconfig.json              # TypeScript configuration
├── babel.config.js            # Babel configuration
├── metro.config.js            # Metro bundler configuration
├── .eslintrc.js               # ESLint configuration
└── package.json               # Root dependencies
```

## 🏛️ Mimari

### Feature-Based Architecture

Proje, **feature-based modular architecture** kullanır. Her feature kendi:
- Screens
- Components
- Services
- Contexts
- Types
- Hooks

içerir. Bu yaklaşım:
- ✅ Kod organizasyonunu iyileştirir
- ✅ Bakımı kolaylaştırır
- ✅ Test edilebilirliği artırır
- ✅ Yeniden kullanılabilirliği sağlar

### Data Flow

```
User Action → Screen Component → Service → API → Backend → Response → State Update → UI Update
```

### State Management

- **React Context API** - Global state (Auth, Reminders)
- **Local State** - Component-specific state (useState)
- **Firebase Firestore** - Server state (real-time sync)

### API Architecture

```
Frontend (Expo App)
    ↓ HTTP Request
Backend (Firebase Functions)
    ↓ API Call
Google Gemini AI
    ↓ Response
Backend → Frontend
```

## 📡 API Dokümantasyonu

### Firebase Functions

#### `askMedicineAI`

AI asistanı için HTTP endpoint.

**Endpoint:** `POST /askMedicineAI`

**Request:**
```json
{
  "question": "Aspirin ne için kullanılır?"
}
```

**Response:**
```json
{
  "answer": "Aspirin, ağrı kesici ve ateş düşürücü olarak kullanılır..."
}
```

**Error Response:**
```json
{
  "error": "Error message"
}
```

## 🔧 Sorun Giderme

### Functions Emulator Çalışmıyor

```bash
# Functions dependencies'ini yükle
cd functions
pnpm install
cd ..

# Emulator'ı yeniden başlat
pnpm run dev:functions
```

### CORS Hatası

Firebase Functions'da CORS headers doğru ayarlanmış olmalı. `functions/askMedicineAI.ts` dosyasını kontrol edin.

### Module Not Found

```bash
# Root dependencies'ini yeniden yükle
rm -rf node_modules
pnpm install

# Functions dependencies'ini yeniden yükle
cd functions
rm -rf node_modules
pnpm install
cd ..
```

### TypeScript Errors

```bash
# Type check çalıştır
pnpm run type-check

# Build edilmiş dosyaları temizle ve yeniden build et
rm -rf functions/lib
pnpm run build:functions
```

### Firebase Functions v7 `functions.config()` Uyarısı

Bu proje Firebase Functions v6 kullanır. v7'de `functions.config()` deprecated olduğu için v6'ya geçilmiştir.

## 📝 Scripts

| Script | Açıklama |
|--------|----------|
| `pnpm run dev` | Expo development server başlat |
| `pnpm run dev:web` | Web'de development server başlat |
| `pnpm run dev:functions` | Functions emulator başlat (API key ile) |
| `pnpm run build` | Android APK build |
| `pnpm run build:android` | Android APK build |
| `pnpm run build:ios` | iOS build |
| `pnpm run build:web` | Web build |
| `pnpm run build:functions` | Functions TypeScript compile |
| `pnpm run serve:functions` | Functions emulator başlat |
| `pnpm run deploy:functions` | Functions'ı Firebase'e deploy et |
| `pnpm run lint` | ESLint çalıştır |
| `pnpm run type-check` | TypeScript type check |
| `pnpm run type-check:functions` | Functions type check |

## 🤝 Katkıda Bulunma

1. Fork edin
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Commit edin (`git commit -m 'Add some amazing feature'`)
4. Push edin (`git push origin feature/amazing-feature`)
5. Pull Request açın

## 📄 Lisans

Bu proje özel lisans altındadır.

## 👥 Yazar

Medicine Reminder Development Team

## 🙏 Teşekkürler

- [Expo](https://expo.dev/) - Harika React Native framework
- [Firebase](https://firebase.google.com/) - Güçlü backend servisleri
- [Google Gemini AI](https://ai.google.dev/) - AI capabilities
- [React Native Community](https://reactnative.dev/) - Açık kaynak topluluk

---

**Not:** Bu README sürekli güncellenmektedir. Son güncellemeler için `CHANGELOG.md` dosyasına bakın.
