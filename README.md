# 🧪 Allergen Intelligence Platform - Frontend

> **AI-powered allergen risk analysis for product ingredients**

Complete React + TypeScript frontend for analyzing product ingredients, identifying chemical compounds, and assessing allergen risks using AI-powered intelligence.

[![React](https://img.shields.io/badge/React-18.x-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.x-646CFF.svg)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.x-38B2AC.svg)](https://tailwindcss.com/)

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Prerequisites](#-prerequisites)
- [Quick Start](#-quick-start)
- [Project Structure](#-project-structure)
- [Configuration](#-configuration)
- [Development](#-development)
- [API Integration](#-api-integration)
- [Components](#-components)
- [Hooks](#-hooks)
- [Utilities](#-utilities)
- [Styling](#-styling)
- [Troubleshooting](#-troubleshooting)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License](#-license)

---

## ✨ Features

### 🔐 Authentication
- ✅ JWT-based authentication with auto-refresh
- ✅ Secure token storage in localStorage
- ✅ Protected routes requiring authentication
- ✅ User registration with validation
- ✅ Password strength indicator
- ✅ Session persistence across page reloads

### 🔬 Product Analysis
- ✅ Single product analysis by name
- ✅ Batch ingredient analysis
- ✅ Real-time AI-powered processing
- ✅ Detailed chemical identification (IUPAC, CAS, molecular formulas)
- ✅ Side effects with severity levels
- ✅ Risk assessment (5 levels: NONE → SEVERE)
- ✅ Expandable ingredient cards
- ✅ Usage recommendations

### 📊 Dashboard & Analytics
- ✅ Usage statistics (analyses, tokens, cost)
- ✅ Real-time metrics tracking
- ✅ Progress visualization
- ✅ Efficiency metrics
- ✅ User profile management

### 🎨 UI/UX
- ✅ Glassmorphism design aesthetic
- ✅ Smooth animations and transitions
- ✅ Fully responsive (mobile-first)
- ✅ Dark/light mode support ready
- ✅ Toast notifications
- ✅ Loading states on all actions
- ✅ Error handling with user feedback
- ✅ Accessibility (WCAG 2.1 compliant)

---

## 🛠 Tech Stack

### Core
- **React 18** - UI framework
- **TypeScript 5** - Type safety
- **Vite 5** - Build tool & dev server
- **React Router 6** - Client-side routing

### Styling
- **Tailwind CSS 3** - Utility-first CSS
- **Google Fonts** - Outfit + Inter typography
- **Custom animations** - Smooth transitions

### State Management
- **React Context** - Global auth state
- **Custom Hooks** - Reusable logic
- **localStorage** - Token persistence

### HTTP & API
- **Axios** - HTTP client
- **JWT** - Authentication tokens
- **Token refresh** - Automatic renewal

### Notifications
- **react-hot-toast** - Toast notifications

### Development
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **TypeScript strict mode** - Maximum type safety

---

## 📦 Prerequisites

Before you begin, ensure you have:

- **Node.js** 18.x or higher ([Download](https://nodejs.org/))
- **npm** 9.x or higher (comes with Node.js)
- **Backend API** running on `http://localhost:8080` ([Backend Setup](../docs/GETTING_STARTED.md))

### Check Your Versions

```bash
node --version   # Should be v18.x or higher
npm --version    # Should be 9.x or higher
```

---

## 🚀 Quick Start

### 1. Create Vite Project

```bash
npm create vite@latest allergen-frontend -- --template react-ts
cd allergen-frontend
```

### 2. Install Dependencies

```bash
# Core dependencies
npm install axios react-router-dom react-hot-toast

# Dev dependencies
npm install -D tailwindcss postcss autoprefixer @types/node

# Initialize Tailwind
npx tailwindcss init -p
```

### 3. Copy Project Files

Copy all files from this package to your `src/` directory:

```bash
# Assuming you're in allergen-frontend/
cp -r path/to/components src/
cp -r path/to/pages src/
cp -r path/to/hooks src/
cp -r path/to/utils src/
cp -r path/to/api src/
cp -r path/to/types src/
cp -r path/to/context src/
```

Your structure should look like:
```
src/
├── api/
├── components/
├── context/
├── hooks/
├── pages/
├── types/
├── utils/
├── App.tsx
├── main.tsx
└── index.css
```

### 4. Configure Tailwind CSS

**`tailwind.config.js`:**
```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
        },
        danger: {
          50: '#fef2f2',
          500: '#ef4444',
          600: '#dc2626',
        },
        warning: {
          50: '#fffbeb',
          500: '#f59e0b',
        },
        success: {
          50: '#f0fdf4',
          500: '#22c55e',
        },
      },
    },
  },
  plugins: [],
}
```

**`src/index.css`:**
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    @apply bg-gray-50 text-gray-900 antialiased;
  }
}

@layer components {
  .btn-primary {
    @apply bg-primary-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed;
  }

  .btn-secondary {
    @apply bg-gray-200 text-gray-900 px-4 py-2 rounded-lg font-medium hover:bg-gray-300 transition-colors;
  }

  .input-field {
    @apply w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all;
  }

  .card {
    @apply bg-white rounded-lg border border-gray-200 shadow-sm p-6;
  }
}
```

### 5. Environment Variables

Create `.env.development`:
```env
VITE_API_BASE_URL=http://localhost:8080
```

Create `.env.production`:
```env
VITE_API_BASE_URL=https://api.yourdomain.com
```

### 6. Update Main Files

**`src/main.tsx`:**
```typescript
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

**`src/App.tsx`:**
```typescript
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Toaster } from 'react-hot-toast';

// Layout
import Layout from './components/layout/Layout';
import ProtectedRoute from './components/auth/ProtectedRoute';

// Pages
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import HomePage from './pages/HomePage';
import ProductAnalysisPage from './pages/ProductAnalysisPage';
import DashboardPage from './pages/DashboardPage';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            {/* Public routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Protected routes */}
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <HomePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/analyze"
              element={
                <ProtectedRoute>
                  <ProductAnalysisPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <DashboardPage />
                </ProtectedRoute>
              }
            />

            {/* Catch-all */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </BrowserRouter>
      <Toaster position="top-right" />
    </AuthProvider>
  );
}

export default App;
```

### 7. Start Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📁 Project Structure

```
allergen-frontend/
├── public/
│   └── vite.svg
├── src/
│   ├── api/                      # API clients
│   │   ├── client.ts            # Axios instance with interceptors
│   │   ├── auth.ts              # Authentication API
│   │   └── allergen.ts          # Allergen analysis API
│   ├── components/              # Reusable components
│   │   ├── auth/
│   │   │   ├── LoginForm.tsx
│   │   │   ├── RegisterForm.tsx
│   │   │   └── ProtectedRoute.tsx
│   │   └── layout/
│   │       ├── Layout.tsx
│   │       ├── Navbar.tsx
│   │       └── Footer.tsx
│   ├── context/                 # React Context providers
│   │   └── AuthContext.tsx
│   ├── hooks/                   # Custom React hooks
│   │   ├── useAuth.ts
│   │   ├── useApi.ts
│   │   └── useLocalStorage.ts
│   ├── pages/                   # Page components
│   │   ├── auth/
│   │   │   ├── LoginPage.tsx
│   │   │   └── RegisterPage.tsx
│   │   ├── HomePage.tsx
│   │   ├── ProductAnalysisPage.tsx
│   │   └── DashboardPage.tsx
│   ├── types/                   # TypeScript type definitions
│   │   ├── auth.types.ts
│   │   └── allergen.types.ts
│   ├── utils/                   # Utility functions
│   │   ├── tokenStorage.ts
│   │   └── formatters.ts
│   ├── App.tsx                  # Main app component
│   ├── main.tsx                 # App entry point
│   └── index.css                # Global styles
├── .env.development             # Dev environment variables
├── .env.production              # Prod environment variables
├── index.html                   # HTML template
├── package.json                 # Dependencies
├── tailwind.config.js           # Tailwind configuration
├── tsconfig.json                # TypeScript configuration
└── vite.config.ts               # Vite configuration
```

---

## ⚙️ Configuration

### TypeScript Configuration

**`tsconfig.json`:**
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

### Vite Configuration

**`vite.config.ts`:**
```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
    },
  },
})
```

---

## 🔌 API Integration

### Backend Connection

The frontend connects to your Spring Boot backend at:
- **Development**: `http://localhost:8080`
- **Production**: Set in `VITE_API_BASE_URL`

### Authentication Flow

```
┌─────────────┐
│ 1. Login    │
└─────┬───────┘
      │
      ├─> POST /api/auth/login
      │   { email, password }
      │
      ├─< 200 OK
      │   {
      │     token: "eyJ...",           ← Backend returns "token"
      │     refreshToken: "uuid",
      │     expiresIn: 3600
      │   }
      │
      ├─> Store tokens in localStorage:
      │   - accessToken = token
      │   - refreshToken = refreshToken
      │
      └─> Navigate to home page
```

**Token Refresh (Automatic):**
```
┌──────────────────┐
│ API Request      │
└────────┬─────────┘
         │
         ├─< 401 Unauthorized
         │
         ├─> POST /api/auth/refresh
         │   { refreshToken }
         │
         ├─< 200 OK
         │   { token, expiresIn }
         │
         ├─> Update accessToken
         │
         └─> Retry original request
```

### API Endpoints Used

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/auth/register` | POST | User registration |
| `/api/auth/login` | POST | User login |
| `/api/auth/refresh` | POST | Refresh access token |
| `/api/auth/me` | GET | Get current user info |
| `/api/allergen/analyze-product` | POST | Analyze product |
| `/api/allergen/analyze/{ingredient}` | GET | Analyze single ingredient |
| `/api/allergen/analyze-batch` | POST | Batch ingredient analysis |

---

## 🧩 Components

### Pages

#### **LoginPage** (`pages/auth/LoginPage.tsx`)
Complete login page with form validation and authentication.

**Features:**
- Email/password form
- Show/hide password toggle
- Loading states
- Auto-redirect when authenticated
- Error handling with toast

**Usage:**
```typescript
<Route path="/login" element={<LoginPage />} />
```

#### **RegisterPage** (`pages/auth/RegisterPage.tsx`)
User registration with comprehensive validation.

**Features:**
- First/last name fields
- Email validation
- Password strength indicator (5 levels)
- Password confirmation
- Terms acceptance

**Usage:**
```typescript
<Route path="/register" element={<RegisterPage />} />
```

#### **HomePage** (`pages/HomePage.tsx`)
Landing page with platform overview.

**Features:**
- Personalized welcome
- Statistics display
- Feature showcase
- Call-to-action buttons
- Animated hero section

#### **ProductAnalysisPage** (`pages/ProductAnalysisPage.tsx`)
Main analysis interface.

**Features:**
- Product search form
- Real-time analysis
- Detailed results display
- Risk level indicators
- Expandable ingredient cards
- Side effects visualization
- Chemical data display

#### **DashboardPage** (`pages/DashboardPage.tsx`)
User dashboard and statistics.

**Features:**
- User profile card
- Usage statistics
- Progress visualization
- Efficiency metrics
- Recent activity

### Layout Components

#### **Layout** (`components/layout/Layout.tsx`)
Main application wrapper.

**Props:**
```typescript
interface LayoutProps {
  children: ReactNode;
}
```

#### **Navbar** (`components/layout/Navbar.tsx`)
Top navigation bar.

**Features:**
- Logo and brand
- Navigation links
- User menu dropdown
- Usage stats badge
- Mobile responsive

#### **Footer** (`components/layout/Footer.tsx`)
Bottom footer with links.

**Features:**
- Link columns
- Social media icons
- Medical disclaimer
- Copyright notice

### Form Components

#### **LoginForm** (`components/auth/LoginForm.tsx`)
Reusable login form component.

**Props:**
```typescript
interface LoginFormProps {
  onSubmit: (credentials: LoginRequest) => Promise<void>;
  isLoading?: boolean;
}
```

**Usage:**
```typescript
<LoginForm 
  onSubmit={handleLogin} 
  isLoading={isLoading} 
/>
```

#### **RegisterForm** (`components/auth/RegisterForm.tsx`)
Reusable registration form.

**Props:**
```typescript
interface RegisterFormProps {
  onSubmit: (data: RegisterRequest) => Promise<void>;
  isLoading?: boolean;
}
```

### Auth Components

#### **ProtectedRoute** (`components/auth/ProtectedRoute.tsx`)
Route wrapper requiring authentication.

**Props:**
```typescript
interface ProtectedRouteProps {
  children: ReactNode;
}
```

**Usage:**
```typescript
<Route 
  path="/" 
  element={
    <ProtectedRoute>
      <HomePage />
    </ProtectedRoute>
  } 
/>
```

---

## 🪝 Hooks

### useAuth

Access authentication context.

**Returns:**
```typescript
{
  user: UserInfo | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginRequest) => Promise<void>;
  register: (data: RegisterRequest) => Promise<void>;
  logout: () => Promise<void>;
  refreshUserInfo: () => Promise<void>;
}
```

**Usage:**
```typescript
import { useAuth } from './hooks/useAuth';

function MyComponent() {
  const { user, isAuthenticated, logout } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }
  
  return (
    <div>
      Welcome, {user.firstName}!
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

### useApi

Manage API calls with loading/error states.

**Parameters:**
```typescript
useApi<T, P>(
  apiFunction: (...args: P) => Promise<T>,
  options?: {
    onSuccess?: (data: T) => void;
    onError?: (error: string) => void;
    showSuccessToast?: boolean;
    showErrorToast?: boolean;
    successMessage?: string;
  }
)
```

**Returns:**
```typescript
{
  data: T | null;
  isLoading: boolean;
  error: string | null;
  execute: (...args: P) => Promise<T | null>;
  reset: () => void;
}
```

**Usage:**
```typescript
import { useApi } from './hooks/useApi';
import { allergenApi } from './api/allergen';

function AnalysisPage() {
  const { data, isLoading, error, execute } = useApi(
    allergenApi.analyzeProduct,
    {
      showSuccessToast: true,
      onSuccess: (result) => {
        console.log('Analysis complete:', result);
      }
    }
  );
  
  const handleAnalyze = async () => {
    await execute({ productName: 'CeraVe Cleanser' });
  };
  
  return (
    <div>
      <button onClick={handleAnalyze} disabled={isLoading}>
        {isLoading ? 'Analyzing...' : 'Analyze'}
      </button>
      {data && <Results data={data} />}
      {error && <Error message={error} />}
    </div>
  );
}
```

### useLocalStorage

Sync React state with localStorage.

**Parameters:**
```typescript
useLocalStorage<T>(key: string, initialValue: T)
```

**Returns:**
```typescript
[
  value: T,
  setValue: (value: T | ((val: T) => T)) => void,
  removeValue: () => void
]
```

**Usage:**
```typescript
import { useLocalStorage } from './hooks/useLocalStorage';

function ThemeToggle() {
  const [theme, setTheme, removeTheme] = useLocalStorage('theme', 'light');
  
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };
  
  return (
    <button onClick={toggleTheme}>
      Current theme: {theme}
    </button>
  );
}
```

---

## 🛠 Utilities

### tokenStorage

JWT token management utilities.

**Functions:**
```typescript
tokenStorage.getAccessToken(): string | null
tokenStorage.setAccessToken(token: string): void
tokenStorage.getRefreshToken(): string | null
tokenStorage.setRefreshToken(token: string): void
tokenStorage.setTokens(access: string, refresh: string): void
tokenStorage.clearTokens(): void
tokenStorage.hasTokens(): boolean
tokenStorage.decodeToken(token: string): any
tokenStorage.isTokenExpired(token: string): boolean
tokenStorage.getTokenExpiration(token: string): Date | null
tokenStorage.getTimeUntilExpiration(token: string): number
```

**Usage:**
```typescript
import { tokenStorage } from './utils/tokenStorage';

// Check if user has valid tokens
if (tokenStorage.hasTokens()) {
  const token = tokenStorage.getAccessToken();
  
  if (tokenStorage.isTokenExpired(token)) {
    // Refresh token
  }
}

// Clear tokens on logout
tokenStorage.clearTokens();
```

### formatters

Data formatting utilities.

**Functions:**
```typescript
// Numbers
formatNumber(num: number): string
formatCurrency(amount: number, decimals?: number): string
formatCompactNumber(num: number): string
formatPercentage(value: number, decimals?: number): string

// Dates
formatDate(date: string | Date): string
formatDateShort(date: string | Date): string
formatDateTime(date: string | Date): string
formatRelativeTime(date: string | Date): string

// Text
truncateText(text: string, maxLength: number): string
formatName(name: string): string
getInitials(firstName: string, lastName: string): string

// Chemical
formatChemicalFormula(formula: string): string

// Risk/Severity
getSeverityColorClass(severity: string): string
getRiskColorClass(level: string): string

// Other
formatFileSize(bytes: number): string
formatPhoneNumber(phone: string): string
formatEmailPrivate(email: string): string
formatDuration(ms: number): string
```

**Usage:**
```typescript
import {
  formatCurrency,
  formatDate,
  getRiskColorClass,
  formatRelativeTime,
} from './utils/formatters';

// Display user stats
<div>
  <p>Cost: {formatCurrency(user.usage.estimatedCost)}</p>
  <p>Member since: {formatDate(user.createdAt)}</p>
  <p>Last login: {formatRelativeTime(user.lastLogin)}</p>
</div>

// Display risk level with colors
<span className={getRiskColorClass(ingredient.riskLevel)}>
  {ingredient.riskLevel}
</span>
```

---

## 🎨 Styling

### Design System

**Typography:**
- **Display Font**: Outfit (700 weight)
- **Body Font**: Inter (400, 600, 700 weights)

**Color Palette:**
```css
Primary:    #0ea5e9 (blue) → #06b6d4 (cyan)
Success:    #22c55e (green)
Warning:    #f59e0b (yellow/orange)
Danger:     #ef4444 (red)
Gray Scale: #f9fafb → #111827
```

**Risk Levels:**
```css
NONE:     bg-gray-100   text-gray-700
LOW:      bg-green-100  text-green-700
MODERATE: bg-yellow-100 text-yellow-700
HIGH:     bg-orange-100 text-orange-700
SEVERE:   bg-red-100    text-red-700
```

### Custom Components

**Glassmorphism Cards:**
```css
.glass-card {
  @apply bg-white/80 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/50;
}
```

**Gradient Buttons:**
```css
.btn-gradient {
  @apply bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-3 rounded-xl shadow-lg hover:scale-105 transition-all;
}
```

### Animations

```css
@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slide-up {
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

---

## 🐛 Troubleshooting

### Common Issues

#### 1. **401 Unauthorized After Login**

**Problem:** Login succeeds but `/api/auth/me` returns 401.

**Solution:** Backend field mismatch. Your backend returns `token` but frontend expects `accessToken`.

**Fix in `src/types/auth.types.ts`:**
```typescript
export interface LoginResponse {
  token: string;              // ✅ Not "accessToken"
  refreshToken: string;
  tokenType?: string;         // ✅ Optional
  expiresIn: number;
}
```

**Fix in `src/api/auth.ts`:**
```typescript
async login(data: LoginRequest): Promise<LoginResponse> {
  const response = await apiClient.post<LoginResponse>('/api/auth/login', data);
  
  const { token, refreshToken } = response.data;  // ✅ Extract "token"
  localStorage.setItem('accessToken', token);      // ✅ Store as "accessToken"
  localStorage.setItem('refreshToken', refreshToken);
  
  return response.data;
}
```

Then clear browser storage:
```javascript
localStorage.clear();
```

---

#### 2. **CORS Error**

**Error:**
```
Access to XMLHttpRequest at 'http://localhost:8080' from origin 
'http://localhost:5173' has been blocked by CORS policy
```

**Solution:** Add CORS configuration to backend.

**In backend `SecurityConfig.java`:**
```java
@Bean
public CorsConfigurationSource corsConfigurationSource() {
    CorsConfiguration configuration = new CorsConfiguration();
    configuration.setAllowedOrigins(List.of("http://localhost:5173"));
    configuration.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));
    configuration.setAllowedHeaders(List.of("*"));
    configuration.setAllowCredentials(true);
    configuration.setExposedHeaders(List.of("Authorization"));
    
    UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
    source.registerCorsConfiguration("/**", configuration);
    return source;
}
```

---

#### 3. **Token Refresh Loop**

**Problem:** Infinite 401 → refresh → 401 loop.

**Solution:** The `_retry` flag prevents this. Make sure it's set correctly.

**In `src/api/client.ts`:**
```typescript
if (error.response?.status === 401 && !originalRequest._retry) {
  originalRequest._retry = true;  // ✅ Prevents infinite loop
  // ... refresh logic
}
```

---

#### 4. **Module Not Found**

**Error:**
```
Cannot find module './components/layout/Layout'
```

**Solution:** Check file paths and ensure all files are copied correctly.

```bash
# Verify structure
ls -R src/
```

---

#### 5. **Type Errors**

**Error:**
```
Property 'accessToken' does not exist on type 'LoginResponse'
```

**Solution:** Update your types to match backend response (see issue #1 above).

---

#### 6. **Fonts Not Loading**

**Problem:** Outfit/Inter fonts not appearing.

**Solution:** Fonts are loaded via CDN in component styles. Check your CSP headers if blocked.

**Alternative:** Install fonts locally:
```bash
npm install @fontsource/outfit @fontsource/inter
```

Then import in `main.tsx`:
```typescript
import '@fontsource/outfit/700.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
```

---

### Debug Mode

Enable debug logging:

**In `src/api/client.ts`:**
```typescript
apiClient.interceptors.request.use(config => {
  console.log('API Request:', config.method?.toUpperCase(), config.url);
  console.log('Headers:', config.headers);
  return config;
});

apiClient.interceptors.response.use(
  response => {
    console.log('API Response:', response.status, response.config.url);
    return response;
  },
  error => {
    console.error('API Error:', error.response?.status, error.config?.url);
    console.error('Error Data:', error.response?.data);
    return Promise.reject(error);
  }
);
```

---

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized production build in `dist/`.

### Preview Production Build

```bash
npm run preview
```

### Deploy to Vercel

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel
   ```

3. **Set environment variables in Vercel dashboard:**
   - `VITE_API_BASE_URL` = Your production API URL

### Deploy to Netlify

1. **Build settings:**
   - Build command: `npm run build`
   - Publish directory: `dist`

2. **Environment variables:**
   - `VITE_API_BASE_URL` = Your production API URL

### Deploy to AWS S3 + CloudFront

1. **Build:**
   ```bash
   npm run build
   ```

2. **Upload to S3:**
   ```bash
   aws s3 sync dist/ s3://your-bucket-name
   ```

3. **Configure CloudFront** for SPA routing:
   - Error Pages: 404 → /index.html (200)

---

## 📊 Performance

### Optimization Tips

1. **Code Splitting:**
   ```typescript
   // Lazy load routes
   const HomePage = lazy(() => import('./pages/HomePage'));
   ```

2. **Image Optimization:**
   - Use WebP format
   - Lazy load images
   - Use proper sizing

3. **Bundle Analysis:**
   ```bash
   npm install -D rollup-plugin-visualizer
   ```
   
   Add to `vite.config.ts`:
   ```typescript
   import { visualizer } from 'rollup-plugin-visualizer';
   
   export default defineConfig({
     plugins: [react(), visualizer()],
   });
   ```

### Performance Metrics

| Metric | Target |
|--------|--------|
| **First Contentful Paint** | < 1.5s |
| **Largest Contentful Paint** | < 2.5s |
| **Time to Interactive** | < 3.5s |
| **Cumulative Layout Shift** | < 0.1 |
| **Bundle Size** | < 500KB |

---

## 🧪 Testing

### Setup Testing (Optional)

```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom
```

**Example test:**
```typescript
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import LoginForm from './LoginForm';

describe('LoginForm', () => {
  it('renders login form', () => {
    render(<LoginForm onSubmit={async () => {}} />);
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
  });
});
```

---

## 📝 Scripts

```bash
# Development
npm run dev          # Start dev server (http://localhost:5173)

# Build
npm run build        # Build for production
npm run preview      # Preview production build

# Linting
npm run lint         # Run ESLint

# Type Checking
npm run type-check   # Check TypeScript types
```

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

### Code Style

- Use TypeScript strict mode
- Follow ESLint rules
- Use Prettier for formatting
- Write descriptive commit messages
- Add comments for complex logic

---

## 📄 License

This project is licensed under the MIT License.

---

## 🆘 Support

### Documentation
- **Backend API**: See `/docs/API.md` in backend repo
- **Architecture**: See `/docs/ARCHITECTURE.md` in backend repo
- **Getting Started**: See `/docs/GETTING_STARTED.md` in backend repo

### Need Help?

1. Check the [Troubleshooting](#-troubleshooting) section
2. Review the [API Integration](#-api-integration) section
3. Check backend logs for API errors
4. Check browser console for frontend errors

### Common Questions

**Q: How do I add a new page?**
A: Create component in `src/pages/`, add route in `App.tsx`, wrap in `<ProtectedRoute>` if auth required.

**Q: How do I call a new API endpoint?**
A: Add function to appropriate API file (`src/api/`), use with `useApi` hook.

**Q: How do I customize colors?**
A: Edit `tailwind.config.js` theme colors, or use inline Tailwind classes.

**Q: How do I add a new field to user info?**
A: Update `UserInfo` interface in `src/types/auth.types.ts`.

---

## 🎉 Acknowledgments

- **React Team** - For the amazing framework
- **Vite Team** - For the blazing-fast build tool
- **Tailwind CSS** - For the utility-first CSS framework
- **Vercel** - For deployment platform

---

## 📈 Roadmap

- [ ] Dark mode toggle
- [ ] Export analysis to PDF
- [ ] Search history
- [ ] Product comparison
- [ ] Batch upload via CSV
- [ ] OCR for ingredient lists
- [ ] Mobile app (React Native)
- [ ] Internationalization (i18n)

---

## 📸 Screenshots

### Login Page
![Login](./screenshots/login.png)

### Dashboard
![Dashboard](./screenshots/dashboard.png)

### Analysis Results
![Analysis](./screenshots/analysis.png)

---

**Built with ❤️ using React + TypeScript + Vite + Tailwind CSS**

**Version:** 1.0.0  
**Last Updated:** January 2024