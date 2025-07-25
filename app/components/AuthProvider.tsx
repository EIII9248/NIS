'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  id: string;
  email: string;
  username: string;
  name: string;
  bio?: string;
  avatar?: string;
  userType: string;
  role?: string;
  experience?: number;
  isEmailVerified: boolean;
  createdAt?: string;
}

interface AuthContextType {
  user: User | null;
  isLoggedIn: boolean;
  token: string | null;
  login: (user: User, token: string) => void;
  logout: () => void;
  updateUser: (userData: User) => void;
  refreshUser: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    // 页面加载时检查localStorage中的登录状态
    const storedToken = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (storedToken && userData) {
      try {
        const user = JSON.parse(userData);
        setUser(user);
        setToken(storedToken);
        setIsLoggedIn(true);
      } catch (error) {
        console.error('解析用户数据失败:', error);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
    }
  }, []);

  const login = (userData: User, tokenString: string) => {
    localStorage.setItem('token', tokenString);
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
    setToken(tokenString);
    setIsLoggedIn(true);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setToken(null);
    setIsLoggedIn(false);
  };

  const updateUser = (userData: User) => {
    console.log('Updating user data:', userData); // 添加调试日志
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
    // 强制触发重新渲染
    setIsLoggedIn(true);
  };

  const refreshUser = () => {
    const userData = localStorage.getItem('user');
    if (userData) {
      try {
        const user = JSON.parse(userData);
        setUser(user);
      } catch (error) {
        console.error('刷新用户信息失败:', error);
      }
    }
  };

  return (
    <AuthContext.Provider value={{ user, isLoggedIn, token, login, logout, updateUser, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
} 