import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from 'react';
import { fetchProfile, loginUser, registerUser } from '../services/authService';
import { clearAuth, getStoredToken, getStoredUser, storeAuth } from '../utils/authStorage';

interface AuthUser {
  id: string;
  name: string;
  email: string;
}

interface LoginPayload {
  email: string;
  password: string;
}

interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

interface AuthContextType {
  token: string | null;
  user: AuthUser | null;
  loading: boolean;
  isAuthenticated: boolean;
  login: (payload: LoginPayload) => Promise<AuthUser>;
  register: (payload: RegisterPayload) => Promise<AuthUser>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [token, setToken] = useState<string | null>(getStoredToken());
  const [user, setUser] = useState<AuthUser | null>(getStoredUser());
  const [loading, setLoading] = useState<boolean>(Boolean(getStoredToken()));

  useEffect(() => {
    const hydrateProfile = async () => {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const profile = await fetchProfile();
        setUser({
          id: (profile as unknown as { _id: string })._id || '',
          name: profile.name,
          email: profile.email,
        });
      } catch {
        clearAuth();
        setToken(null);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    hydrateProfile();
  }, [token]);

  const login = async (payload: LoginPayload): Promise<AuthUser> => {
    const data = await loginUser(payload);
    const mappedUser: AuthUser = {
      id: data._id,
      name: data.name,
      email: data.email,
    };

    storeAuth({ token: data.token, user: mappedUser });
    setToken(data.token);
    setUser(mappedUser);
    return mappedUser;
  };

  const register = async (payload: RegisterPayload): Promise<AuthUser> => {
    const data = await registerUser(payload);
    const mappedUser: AuthUser = {
      id: data._id,
      name: data.name,
      email: data.email,
    };

    storeAuth({ token: data.token, user: mappedUser });
    setToken(data.token);
    setUser(mappedUser);
    return mappedUser;
  };

  const logout = () => {
    clearAuth();
    setToken(null);
    setUser(null);
  };

  const value = useMemo<AuthContextType>(
    () => ({
      token,
      user,
      loading,
      isAuthenticated: Boolean(token),
      login,
      register,
      logout,
    }),
    [token, user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
