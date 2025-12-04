// ============================================
// CORRECTED TYPE DEFINITIONS
// Matching your actual backend response format
// ============================================

export interface LoginRequest {
  email: string;
  password: string;
}

// CORRECTED: Backend returns "token" not "accessToken"
export interface LoginResponse {
  token: string;              // Changed from accessToken
  refreshToken: string;
  expiresIn: number;
  // tokenType is optional since backend may not return it
  tokenType?: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

export interface RegisterResponse {
  message: string;
}

export interface UserInfo {
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  createdAt: string;
  usage: {
    totalTokensUsed: number;
    estimatedCost: number;
    analysesRun: number;
  };
}

export interface TokenRefreshRequest {
  refreshToken: string;
}

// CORRECTED: Backend returns "token" not "accessToken"
export interface TokenRefreshResponse {
  token: string;              // Changed from accessToken
  expiresIn: number;
  tokenType?: string;
}