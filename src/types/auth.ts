
export interface User {
  id: string;
  email: string;
  fullName?: string;
  avatarUrl?: string;
  role?: AppRole;
}

export interface UserProfile {
  id: string;
  userId: string;
  bio?: string;
  location?: string;
  website?: string;
  // Add other profile fields here
}

export type AppRole = 'super-admin' | 'hotelier' | 'client' | 'support' | 'advertiser';

export interface AuthResult {
  error?: string;
}

export interface AuthContextType {
  user: User | null;
  profile: UserProfile | null;
  role: AppRole | null;
  isLoading: boolean;
  signUp: (email: string, password: string) => Promise<AuthResult>;
  signIn: (email: string, password: string) => Promise<AuthResult>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<AuthResult>;
  updateProfile: (profileData: Partial<UserProfile>) => Promise<void>;
}
