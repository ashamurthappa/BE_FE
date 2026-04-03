/**
 * User Type Definitions
 */

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
}

export interface Profile {
  id: string;
  userId: string;
  bio?: string;
  phone?: string;
  avatar?: string;
  theme: 'light' | 'dark';
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}
