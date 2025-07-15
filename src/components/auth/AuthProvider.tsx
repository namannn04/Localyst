import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from 'react';
import { auth } from '../../lib/firebase';
import { User } from 'firebase/auth';

// 1. Define the context type
interface AuthContextType {
  user: User | null;
}

// 2. Create context with proper type
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// 3. Props type for AuthProvider
interface AuthProviderProps {
  children: ReactNode;
}

// 4. AuthProvider component
export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      setUser(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <AuthContext.Provider value={{ user }}>
      {children}
    </AuthContext.Provider>
  );
};

// 5. useAuth hook with proper type checking
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
