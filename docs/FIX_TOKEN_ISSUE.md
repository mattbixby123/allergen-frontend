# 🔧 URGENT FIX: Backend Token Field Mismatch

## 🚨 Problem

Your backend returns `token` but the frontend guide expects `accessToken`:

**Backend Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "refreshToken": "13ffdfc8-256e-4edf-bc96-91cf4e5e30fd",
  "expiresIn": 3600
}
```

**Frontend Expected:**
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiJ9...",  ❌ WRONG
  "refreshToken": "...",
  "tokenType": "Bearer",
  "expiresIn": 3600
}
```

## ✅ Solution (2 Options)

### **Option 1: Fix Frontend (RECOMMENDED - Easier)**

Replace these 3 files in your `src/` directory:

#### 1. **src/types/auth.types.ts**
```typescript
export interface LoginResponse {
  token: string;              // ✅ Changed from accessToken
  refreshToken: string;
  expiresIn: number;
  tokenType?: string;         // Optional since backend doesn't return it
}

export interface TokenRefreshResponse {
  token: string;              // ✅ Changed from accessToken
  expiresIn: number;
  tokenType?: string;
}

// Keep other types the same...
```

#### 2. **src/api/auth.ts**
```typescript
async login(data: LoginRequest): Promise<LoginResponse> {
  const response = await apiClient.post<LoginResponse>('/api/auth/login', data);
  
  // ✅ CORRECTED: Backend returns "token" but we store it as "accessToken"
  const { token, refreshToken } = response.data;
  localStorage.setItem('accessToken', token);  // Store as accessToken internally
  localStorage.setItem('refreshToken', refreshToken);
  
  return response.data;
}
```

#### 3. **src/api/client.ts**
```typescript
// In the refresh token handler:
const response = await axios.post(`${API_BASE_URL}/api/auth/refresh`, {
  refreshToken,
});

// ✅ CORRECTED: Backend returns "token" not "accessToken"
const { token } = response.data;  // Changed from accessToken
setAccessToken(token);
```

---

### **Option 2: Fix Backend (More Work)**

If you control the backend, change the response DTOs:

```java
// LoginResponse.java
public class LoginResponse {
    private String accessToken;  // Rename from "token"
    private String refreshToken;
    private String tokenType = "Bearer";
    private long expiresIn;
    
    // Getters/Setters
}

// In AuthController:
return ResponseEntity.ok(new LoginResponse(
    jwt,           // This becomes accessToken
    refreshToken,
    "Bearer",
    3600
));
```

---

## 🚀 Quick Fix Steps (Option 1)

1. **Copy the corrected files from outputs:**
   ```bash
   cp corrected-files/auth.types.ts src/types/
   cp corrected-files/auth.ts src/api/
   cp corrected-files/client.ts src/api/
   ```

2. **Clear your browser storage:**
   ```javascript
   // In browser console:
   localStorage.clear();
   ```

3. **Try logging in again!**

---

## 📝 What Changed

### Before (Wrong)
```typescript
// Types
interface LoginResponse {
  accessToken: string;  ❌
}

// API Client
const { accessToken } = response.data;  ❌
localStorage.setItem('accessToken', accessToken);
```

### After (Correct)
```typescript
// Types
interface LoginResponse {
  token: string;  ✅
}

// API Client
const { token } = response.data;  ✅
localStorage.setItem('accessToken', token);  // Still store as "accessToken"
```

The key is: **Backend returns `token`, but we still store it as `accessToken` in localStorage** to keep the rest of the frontend code working!

---

## 🔍 Verify It Works

After the fix, check your browser console:

1. **Login request should succeed:**
   ```
   POST http://localhost:8080/api/auth/login
   Status: 200 OK
   Response: { token: "...", refreshToken: "...", expiresIn: 3600 }
   ```

2. **User info request should work:**
   ```
   GET http://localhost:8080/api/auth/me
   Status: 200 OK
   Headers: Authorization: Bearer eyJhbGciOiJIUzI1NiJ9...
   Response: { email: "...", firstName: "...", ... }
   ```

3. **localStorage should have both tokens:**
   ```javascript
   localStorage.getItem('accessToken')   // "eyJhbGciOiJIUzI1NiJ9..."
   localStorage.getItem('refreshToken')  // "13ffdfc8-256e-4edf-bc96..."
   ```

---

## 🐛 Still Having Issues?

### Check CORS
Your backend logs show the request is going through, so CORS should be OK. But verify:

```java
// In SecurityConfig.java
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

### Check Token Format
Your backend token looks correct: `eyJhbGciOiJIUzI1NiJ9...` (base64 JWT)

### Check Authorization Header
The frontend should be sending:
```
Authorization: Bearer eyJhbGciOiJIUzI1NiJ9...
```

Not:
```
Authorization: eyJhbGciOiJIUzI1NiJ9...  ❌ (missing "Bearer ")
```

---

## 📦 Corrected Files

I've created three corrected files for you:
1. `auth.types.corrected.ts` - Updated type definitions
2. `auth.corrected.ts` - Updated auth API
3. `client.corrected.ts` - Updated API client

Just rename them (remove `.corrected`) and replace your existing files!

---

**This should fix your login issue! 🎉**