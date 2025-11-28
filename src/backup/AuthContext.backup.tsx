import React, { createContext, useContext, useState, useEffect } from "react";

interface User {
  name: string;
  email: string;
  type: "artist" | "corporate" | "customer";
}

interface AuthContextType {
  isAuthenticated: boolean;
  userType: "artist" | "corporate" | "customer" | null;
  user: User | null;
  login: (type: "artist" | "corporate" | "customer", userData?: { name: string; email: string }) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userType, setUserType] = useState<"artist" | "corporate" | "customer" | null>(null);
  const [user, setUser] = useState<User | null>(null);

  // 初期化時にlocalStorageから読み込み
  useEffect(() => {
    const storedAuth = localStorage.getItem("isAuthenticated");
    const storedUserType = localStorage.getItem("userType") as "artist" | "corporate" | "customer" | null;
    const storedUser = localStorage.getItem("user");
    
    if (storedAuth === "true" && storedUserType) {
      setIsAuthenticated(true);
      setUserType(storedUserType);
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    }
  }, []);

  const login = (type: "artist" | "corporate" | "customer", userData?: { name: string; email: string }) => {
    setIsAuthenticated(true);
    setUserType(type);
    
    // ユーザー情報を作成
    const newUser: User = {
      name: userData?.name || "ゲストユーザー",
      email: userData?.email || "",
      type: type
    };
    
    setUser(newUser);
    localStorage.setItem("isAuthenticated", "true");
    localStorage.setItem("userType", type);
    localStorage.setItem("user", JSON.stringify(newUser));
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUserType(null);
    setUser(null);
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("userType");
    localStorage.removeItem("user");
    
    // ログアウト時にお気に入りもクリア（オプション）
    // localStorage.removeItem("favorites");
    
    // ヘッダーを更新
    window.dispatchEvent(new Event("favoritesUpdated"));
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, userType, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
