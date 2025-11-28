// BACKUP作成日時: 2025年 - マーケティングサイトとECサイト分離前
// このファイルは正常に動作している状態のバックアップです

import { motion } from "motion/react";
import { Link, useNavigate } from "react-router-dom";
import { User, LogOut, Heart, ChevronDown, LayoutDashboard, Building2, Package, Palette, MapPin, Settings, HelpCircle } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { useState, useEffect } from "react";

export function Header() {
  const { isAuthenticated, userType, user, logout } = useAuth();
  const navigate = useNavigate();
  const [favoritesCount, setFavoritesCount] = useState(0);

  // お気に入り数を取得
  useEffect(() => {
    const updateFavoritesCount = () => {
      if (isAuthenticated) {
        let totalCount = 0;
        
        // 通常のお気に入り
        const storageKey = userType === "customer" ? "favorites" : userType === "corporate" ? "corporate_favorites" : "favorites";
        const favorites = JSON.parse(localStorage.getItem(storageKey) || "[]");
        totalCount += favorites.length;
        
        // AI提案のお気に入り（法人のみ）
        if (userType === "corporate") {
          // すべてのlocalStorageキーをチェック
          for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key && key.startsWith("ai-favorites-")) {
              const aiFavorites = JSON.parse(localStorage.getItem(key) || "[]");
              totalCount += aiFavorites.length;
            }
          }
        }
        
        setFavoritesCount(totalCount);
      } else {
        setFavoritesCount(0);
      }
    };

    updateFavoritesCount();
    
    // お気に入りが更新されたときにカウントを更新
    window.addEventListener("favoritesUpdated", updateFavoritesCount);
    // ストレージの変更を監視
    window.addEventListener("storage", updateFavoritesCount);
    
    return () => {
      window.removeEventListener("favoritesUpdated", updateFavoritesCount);
      window.removeEventListener("storage", updateFavoritesCount);
    };
  }, [isAuthenticated, userType]);

  const handleLogout = () => {
    logout();
    navigate("/logout-confirmation");
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <div className="w-8 h-8 bg-gradient-to-br from-accent to-primary/80 rounded"></div>
          <span className="tracking-tight">Micro Gallery Japan</span>
        </Link>
        <nav className="flex items-center gap-4 md:gap-8 text-sm md:text-base overflow-x-auto">
          <Link to="/#how" className="text-gray-600 hover:text-primary transition-colors whitespace-nowrap">
            仕組み
          </Link>
          <Link to="/artworks" className="text-gray-600 hover:text-primary transition-colors whitespace-nowrap">
            掲載作品
          </Link>
          <Link to="/artists" className="text-gray-600 hover:text-primary transition-colors whitespace-nowrap">
            アーティストの方
          </Link>
          <Link to="/corporate" className="text-gray-600 hover:text-primary transition-colors whitespace-nowrap">
            法人の方
          </Link>
          
          {/* よくある質問ドロップダウン */}
          <DropdownMenu>
            <DropdownMenuTrigger className="text-gray-600 hover:text-primary transition-colors whitespace-nowrap flex items-center gap-1">
              よくある質問 <ChevronDown className="w-4 h-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuItem onClick={() => navigate("/artists#faq")}>
                <Palette className="mr-2 h-4 w-4" />
                <span>アーティスト向け</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => navigate("/corporate#faq")}>
                <Building2 className="mr-2 h-4 w-4" />
                <span>法人向け</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          
          <Link to="/admin" className="text-gray-600 hover:text-primary transition-colors whitespace-nowrap">
            管理者用
          </Link>
          
          {/* Right side icons */}
          <div className="flex items-center gap-4 ml-4">
            {/* 購入者でログインしている場合 */}
            {isAuthenticated && userType === "customer" && user ? (
              <>
                {/* Favorites icon with count */}
                <Link 
                  to="/my-page#favorites" 
                  className="relative flex items-center gap-2 text-gray-600 hover:text-red-500 transition-colors whitespace-nowrap"
                  title="お気に入り"
                >
                  <Heart className="w-5 h-5" />
                  {favoritesCount > 0 && (
                    <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                      {favoritesCount}
                    </span>
                  )}
                </Link>
                
                {/* User dropdown menu */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button className="flex items-center gap-2 text-gray-600 hover:text-primary transition-colors whitespace-nowrap focus:outline-none">
                      <User className="w-5 h-5" />
                      <span className="hidden md:inline">{user.name}</span>
                      <ChevronDown className="w-4 h-4" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48">
                    <DropdownMenuItem onSelect={() => navigate("/my-page#profile")}>
                      <User className="w-4 h-4 mr-2" />
                      マイページ
                    </DropdownMenuItem>
                    <DropdownMenuItem onSelect={() => navigate("/my-page#orders")}>
                      <Package className="w-4 h-4 mr-2" />
                      購入履歴
                    </DropdownMenuItem>
                    <DropdownMenuItem onSelect={() => navigate("/my-page#favorites")}>
                      <Heart className="w-4 h-4 mr-2" />
                      お気に入り
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout} className="text-red-600">
                      <LogOut className="w-4 h-4 mr-2" />
                      ログアウト
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : isAuthenticated && userType === "artist" ? (
              <>
                {/* アーティストの場合 */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button className="flex items-center gap-2 text-gray-600 hover:text-primary transition-colors whitespace-nowrap focus:outline-none">
                      <User className="w-5 h-5" />
                      <span className="hidden md:inline">{user?.name || "アーティスト"}</span>
                      <ChevronDown className="w-4 h-4" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48">
                    <DropdownMenuItem onSelect={() => navigate("/dashboard#dashboard")}>
                      <LayoutDashboard className="w-4 h-4 mr-2" />
                      ダッシュボード
                    </DropdownMenuItem>
                    <DropdownMenuItem onSelect={() => navigate("/dashboard#profile")}>
                      <User className="w-4 h-4 mr-2" />
                      プロフィール
                    </DropdownMenuItem>
                    <DropdownMenuItem onSelect={() => navigate("/dashboard#artworks")}>
                      <Palette className="w-4 h-4 mr-2" />
                      作品管理
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout} className="text-red-600">
                      <LogOut className="w-4 h-4 mr-2" />
                      ログアウト
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : isAuthenticated && userType === "corporate" ? (
              <>
                {/* 法人の場合 */}
                {/* Favorites icon with count */}
                <button
                  onClick={() => navigate("/corporate-dashboard#favorites")}
                  className="relative flex items-center gap-2 text-gray-600 hover:text-red-500 transition-colors whitespace-nowrap"
                  title="お気に入り"
                >
                  <Heart className="w-5 h-5" />
                  {favoritesCount > 0 && (
                    <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                      {favoritesCount}
                    </span>
                  )}
                </button>
                
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button className="flex items-center gap-2 text-gray-600 hover:text-primary transition-colors whitespace-nowrap focus:outline-none">
                      <Building2 className="w-5 h-5" />
                      <span className="hidden md:inline">{user?.name || "法人"}</span>
                      <ChevronDown className="w-4 h-4" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48">
                    <DropdownMenuItem onSelect={() => navigate("/corporate-dashboard#dashboard")}>
                      <LayoutDashboard className="w-4 h-4 mr-2" />
                      ダッシュボード
                    </DropdownMenuItem>
                    <DropdownMenuItem onSelect={() => navigate("/corporate-dashboard#spaces")}>
                      <MapPin className="w-4 h-4 mr-2" />
                      スペース管理
                    </DropdownMenuItem>
                    <DropdownMenuItem onSelect={() => navigate("/corporate-dashboard#artworks")}>
                      <Palette className="w-4 h-4 mr-2" />
                      展示作品一覧
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout} className="text-red-600">
                      <LogOut className="w-4 h-4 mr-2" />
                      ログアウト
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <>
                {/* Not logged in */}
                <Link to="/login-selection">
                  <Button 
                    variant="outline" 
                    className="border-gray-300 hover:bg-gray-50 whitespace-nowrap"
                  >
                    ログイン
                  </Button>
                </Link>
              </>
            )}
          </div>
        </nav>
      </div>
    </motion.header>
  );
}
