export interface User {
  id: string;
  email: string;
  fullName: string;
  avatar?: string;
  role: {
    id: string;
    name: string;
    scopeType: 'GLOBAL' | 'BRANCH';
  };
  permissions: string[];
  branches: Array<{
    id: string;
    name: string;
  }>;
}

export interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}
