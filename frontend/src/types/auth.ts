export interface AuthResponse {
  accessToken: string;
  type: 'user' | 'guest';
  email?: string;
}

export interface UserProfile {
  id: string;
  name?: string;
  email?: string;
  type: 'user' | 'guest';
}

export interface LoginFormValues {
  email: string;
  password: string;
}

export interface SignupFormValues {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}
