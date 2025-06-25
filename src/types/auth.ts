
export type AppRole = 'super-admin' | 'hotelier' | 'client' | 'support';

export interface User {
  id: string;
  email: string;
  role?: AppRole;
}

export interface AuthContextType {
  user: User | null;
  role: AppRole | null;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<{ error?: string }>;
  signUp: (email: string, password: string) => Promise<{ error?: string }>;
  signOut: () => Promise<void>;
}
