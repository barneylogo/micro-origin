import { motion } from "motion/react";
import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { ShoppingBag } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Checkbox } from "./ui/checkbox";
import { RecaptchaBadge } from "./RecaptchaBadge";

export function CustomerSignupPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    agreeToTerms: false,
  });

  const handleChange = (field: string, value: string | boolean) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // ログイン処理（モック）- ユーザー情報を渡す
    login("customer", {
      name: formData.name,
      email: formData.email
    });
    
    // お気に入りに追加する作品IDを確認
    const pendingFavoriteId = localStorage.getItem("mgj_pending_favorite_artwork_id");
    const redirectPath = localStorage.getItem("mgj_redirect_after_signup");
    
    if (pendingFavoriteId) {
      // お気に入りに追加（モック）
      const favorites = JSON.parse(localStorage.getItem("mgj_customer_favorites") || "[]");
      if (!favorites.includes(pendingFavoriteId)) {
        favorites.push(pendingFavoriteId);
        localStorage.setItem("mgj_customer_favorites", JSON.stringify(favorites));
      }
      
      // ヘッダーの数字を更新するため、カスタムイベントを発火
      window.dispatchEvent(new Event("favoritesUpdated"));
      
      // クリーンアップ
      localStorage.removeItem("mgj_pending_favorite_artwork_id");
      localStorage.removeItem("mgj_redirect_after_signup");
      
      // 元のページに戻る
      if (redirectPath) {
        navigate(redirectPath);
      } else {
        navigate("/my-page");
      }
    } else {
      // 通常のサインアップ後はマイページへ
      navigate("/my-page");
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* ヘッダー */}
      <div className="border-b border-gray-200/50">
        <div className="container mx-auto px-6 py-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 mb-8 cursor-pointer hover:opacity-70 transition-opacity"
            onClick={() => navigate("/")}
          >
            <div className="w-8 h-8 bg-gradient-to-br from-accent to-primary/80 rounded"></div>
            <span className="tracking-tight">マイクロギャラリー</span>
          </motion.div>
        </div>
      </div>

      {/* メインコンテンツ */}
      <div className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-md">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* アイコン */}
            <div className="flex justify-center mb-8">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#8B7355]/10 to-[#8B7355]/5 flex items-center justify-center">
                <ShoppingBag className="w-8 h-8 text-[#8B7355]" />
              </div>
            </div>

            {/* タイトル */}
            <div className="text-center mb-8">
              <h1 className="text-2xl md:text-3xl text-[#222] mb-2">新規登録</h1>
              <p className="text-sm text-gray-600">アカウントを作成して作品をお気に入り登録</p>
            </div>

            {/* フォーム */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">お名前</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="山田 太郎"
                  value={formData.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">メールアドレス</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="example@email.com"
                  value={formData.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">パスワード</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="8文字以上"
                  value={formData.password}
                  onChange={(e) => handleChange("password", e.target.value)}
                  required
                  minLength={8}
                />
                <p className="text-xs text-gray-500">半角英数字8文字以上で入力してください</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">パスワード（確認）</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="再度入力してください"
                  value={formData.confirmPassword}
                  onChange={(e) => handleChange("confirmPassword", e.target.value)}
                  required
                  minLength={8}
                />
              </div>

              {/* 利用規約 */}
              <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                <Checkbox
                  id="terms"
                  checked={formData.agreeToTerms}
                  onCheckedChange={(checked) => handleChange("agreeToTerms", checked as boolean)}
                  required
                />
                <label htmlFor="terms" className="text-sm text-gray-700 leading-relaxed cursor-pointer">
                  <Link to="/privacy-policy" className="text-[#8B7355] hover:underline">
                    プライバシーポリシー
                  </Link>
                  および
                  <Link to="/artist-terms" className="text-[#8B7355] hover:underline ml-1">
                    利用規約
                  </Link>
                  に同意します
                </label>
              </div>

              <Button
                type="submit"
                className="w-full bg-[#222] hover:bg-[#333] text-white"
                disabled={!formData.agreeToTerms}
              >
                アカウントを作成
              </Button>

              {/* reCAPTCHA v3 バッジ */}
              <div className="pt-4 border-t border-gray-100">
                <RecaptchaBadge />
              </div>
            </form>

            {/* ログインリンク */}
            <div className="mt-8 text-center">
              <p className="text-sm text-gray-600">
                すでにアカウントをお持ちの方は
                <Link to="/login/customer" className="text-[#8B7355] hover:underline ml-1">
                  ログイン
                </Link>
              </p>
            </div>

            {/* 補足 */}
            <div className="mt-8 p-4 bg-gray-50 rounded-lg">
              <p className="text-xs text-gray-600 leading-relaxed">
                ※ アカウント登録は無料です<br />
                ※ 登録後すぐに作品の閲覧・お気に入り登録・購入が可能になります
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}