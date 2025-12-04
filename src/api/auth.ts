import apiClient from './client';
import {
  type LoginRequest,
  type LoginResponse,
  type RegisterRequest,
  type RegisterResponse,
  type UserInfo,
} from '../types/auth.types';

export const authApi = {
  async register(data: RegisterRequest): Promise<RegisterResponse> {
    const response = await apiClient.post<RegisterResponse>('/api/auth/register', data);
    return response.data;
  },

  async login(data: LoginRequest): Promise<LoginResponse> {
    const response = await apiClient.post<LoginResponse>('/api/auth/login', data);
    
    // CORRECTED: Backend returns "token" but we store it as "accessToken"
    const { token, refreshToken } = response.data;
    localStorage.setItem('accessToken', token);  // Store token as accessToken
    localStorage.setItem('refreshToken', refreshToken);
    
    return response.data;
  },

  async logout(): Promise<void> {
    // Backend doesn't have logout endpoint - just clear tokens
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
  },

  async getUserInfo(): Promise<UserInfo> {
    const response = await apiClient.get<UserInfo>('/api/auth/me');
    return response.data;
  },
};

export default authApi;