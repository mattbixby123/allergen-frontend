# 🚀 Quick Start Guide - Allergen Intelligence Platform

Get up and running in **10 minutes**!

---

## ✅ Prerequisites Checklist

- [ ] Node.js 18+ installed (`node --version`)
- [ ] npm 9+ installed (`npm --version`)
- [ ] Backend API running on `http://localhost:8080`
- [ ] Backend health check passes: `curl http://localhost:8080/actuator/health`

---

## 📦 Step 1: Create Project (2 min)

```bash
# Create Vite project
npm create vite@latest allergen-frontend -- --template react-ts
cd allergen-frontend

# Install dependencies
npm install axios react-router-dom react-hot-toast

# Install dev dependencies
npm install -D tailwindcss postcss autoprefixer @types/node

# Initialize Tailwind
npx tailwindcss init -p
```

---

## 📁 Step 2: Copy Files (1 min)

Copy all project files to your `src/` directory:

```bash
src/
├── api/          # ✅ Copy
├── components/   # ✅ Copy
├── context/      # ✅ Copy
├── hooks/        # ✅ Copy
├── pages/        # ✅ Copy
├── types/        # ✅ Copy
└── utils/        # ✅ Copy
```

---

## ⚙️ Step 3: Configure (2 min)

### 3.1 Update `tailwind.config.js`:

```javascript
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: { 500: '#0ea5e9', 600: '#0284c7' },
      },
    },
  },
  plugins: [],
}
```

### 3.2 Update `src/index.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### 3.3 Create `.env.development`:

```env
VITE_API_BASE_URL=http://localhost:8080
```

### 3.4 Update `src/App.tsx`:

```typescript
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Toaster } from 'react-hot-toast';
import Layout from './components/layout/Layout';
import ProtectedRoute from './components/auth/ProtectedRoute';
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
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/" element={<ProtectedRoute><HomePage /></ProtectedRoute>} />
            <Route path="/analyze" element={<ProtectedRoute><ProductAnalysisPage /></ProtectedRoute>} />
            <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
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

---

## 🔧 Step 4: Fix Backend Mismatch (1 min)

**IMPORTANT:** Your backend returns `token` but the guide expects `accessToken`.

### Fix `src/types/auth.types.ts`:

```typescript
export interface LoginResponse {
  token: string;              // ✅ Changed from accessToken
  refreshToken: string;
  tokenType?: string;         // ✅ Made optional
  expiresIn: number;
}

export interface TokenRefreshResponse {
  token: string;              // ✅ Changed from accessToken
  tokenType?: string;         // ✅ Made optional
  expiresIn: number;
}
```

### Fix `src/api/auth.ts`:

```typescript
async login(data: LoginRequest): Promise<LoginResponse> {
  const response = await apiClient.post<LoginResponse>('/api/auth/login', data);
  
  // ✅ Extract "token" not "accessToken"
  const { token, refreshToken } = response.data;
  localStorage.setItem('accessToken', token);
  localStorage.setItem('refreshToken', refreshToken);
  
  return response.data;
}
```

### Fix `src/api/client.ts` (in refresh handler):

```typescript
// ✅ Extract "token" not "accessToken"
const { token } = response.data;
setAccessToken(token);
```

---

## 🚀 Step 5: Start Development (1 min)

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## ✅ Step 6: Test (3 min)

### 6.1 Register a New User

1. Go to [http://localhost:5173/register](http://localhost:5173/register)
2. Fill in form:
   - First Name: John
   - Last Name: Doe
   - Email: john@example.com
   - Password: Test1234!
3. Click "Create Account"
4. Should redirect to login page

### 6.2 Login

1. Go to [http://localhost:5173/login](http://localhost:5173/login)
2. Enter credentials
3. Click "Sign In"
4. Should redirect to home page

### 6.3 Analyze Product

1. Go to [http://localhost:5173/analyze](http://localhost:5173/analyze)
2. Enter product name: "CeraVe Hydrating Facial Cleanser"
3. Click "Analyze"
4. Wait 30-60 seconds (first time)
5. View detailed results!

### 6.4 Check Dashboard

1. Go to [http://localhost:5173/dashboard](http://localhost:5173/dashboard)
2. View your usage statistics
3. See tokens used and cost

---

## 🐛 Troubleshooting

### Issue 1: 401 Error After Login

**Check:**
```javascript
// In browser console
localStorage.getItem('accessToken')   // Should have JWT token
localStorage.getItem('refreshToken')  // Should have UUID
```

**If null, clear storage and try again:**
```javascript
localStorage.clear();
```

### Issue 2: CORS Error

**Backend logs should show:**
```
POST /api/auth/login → 200 OK
GET /api/auth/me → 200 OK
```

**If 403/404, add CORS to backend SecurityConfig.java**

### Issue 3: Module Not Found

**Check file structure:**
```bash
ls -R src/
```

**Should see:**
```
src/api/
src/components/
src/context/
src/hooks/
src/pages/
src/types/
src/utils/
```

### Issue 4: Type Errors

**Make sure you fixed the token field mismatch (Step 4)**

---

## 📊 Verify It's Working

### Browser Console Should Show:

```
POST http://localhost:8080/api/auth/login
Status: 200 OK
Response: { token: "eyJ...", refreshToken: "uuid...", expiresIn: 3600 }

GET http://localhost:8080/api/auth/me
Status: 200 OK
Response: { email: "john@example.com", firstName: "John", ... }
```

### Backend Logs Should Show:

```
POST /api/auth/login → 200 OK
GET /api/auth/me → 200 OK (with Authorization: Bearer eyJ...)
```

### localStorage Should Have:

```javascript
accessToken:   "eyJhbGciOiJIUzI1NiJ9..."
refreshToken:  "13ffdfc8-256e-4edf-bc96-91cf4e5e30fd"
```

---

## 🎉 Success!

You should now see:

- ✅ Login page with glassmorphism design
- ✅ User dashboard with stats
- ✅ Product analysis working
- ✅ Navigation with user menu
- ✅ Toast notifications
- ✅ Loading states

---

## 📚 Next Steps

1. **Customize Design**
   - Edit `tailwind.config.js` for colors
   - Modify components in `src/components/`

2. **Add Features**
   - Dark mode toggle
   - Export to PDF
   - Search history

3. **Deploy**
   ```bash
   npm run build
   vercel deploy
   ```

---

## 🆘 Still Having Issues?

1. Check [FULL_README.md](./FULL_README.md) for detailed troubleshooting
2. Check [FIX_TOKEN_ISSUE.md](./FIX_TOKEN_ISSUE.md) for auth issues
3. Review backend logs for API errors
4. Check browser console for frontend errors

---

**That's it! You're ready to build! 🚀**

**Total Time:** ~10 minutes  
**Next:** Start analyzing products!