import { toast } from "sonner@2.0.3";
import { motion } from "motion/react";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { getUserByEmail } from "../lib/supabase";
import { ShoppingBag } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

export function CustomerLoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const user = await getUserByEmail(email);

      if (!user) {
        toast.error("ユーザーが見つかりません");
        setLoading(false);
        return;
      }

      if (user.user_type !== "customer") {
        toast.error("購入者アカウントではありません");
        setLoading(false);
        return;
      }

      login("customer", {
        id: user.custom_id, // ✅ BYR-001
        name: user.name,
        email: user.email
      });

      toast.success("ログインしました");

      // お気に入りに追加する作品IDを確認（既存の機能を維持）
      const pendingFavoriteId = localStorage.getItem("mgj_pending_favorite_artwork_id");
      const redirectPath = localStorage.getItem("mgj_redirect_after_login");

      if (pendingFavoriteId) {
        // クリーンアップ
        localStorage.removeItem("mgj_pending_favorite_artwork_id");
        localStorage.removeItem("mgj_redirect_after_login");
      }

      // 元のページに戻る
      if (redirectPath) {
        navigate(redirectPath);
      } else {
        navigate("/my-page");
      }
    } catch (error) {
      console.error("Login error:", error);
      toast.error("ログインに失敗しました");
    } finally {
      setLoading(false);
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
              <h1 className="text-2xl md:text-3xl text-[#222] mb-2">ご購入の方ログイン</h1>
              <p className="text-sm text-gray-600">お気に入り・購入履歴を管理する</p>
            </div>

            {/* フォーム */}
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email">メールアドレス</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="example@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">パスワード</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <div className="flex items-center justify-between mb-6">
                <label className="flex items-center">
                  <input type="checkbox" className="mr-2" />
                  <span className="text-sm">ログイン状態を保持</span>
                </label>
                <a href="#/forgot-password" className="text-[#8B7355] hover:underline">
                  パスワードを忘れた
                </a>
              </div>

              <Button type="submit" className="w-full bg-[#222] hover:bg-[#333] text-white" disabled={loading}>
                {loading ? "ログイン中..." : "ログイン"}
              </Button>
            </form>

            {/* 新規登録リンク */}
            <div className="mt-8 text-center">
              <p className="text-sm text-gray-600">
                初めてご利用の方は
                <Link to="/signup/customer" className="text-[#8B7355] hover:underline ml-1">
                  新規登録
                </Link>
              </p>
            </div>

            {/* 戻るリンク */}
            <div className="mt-6 text-center">
              <Link to="/login-selection" className="text-sm text-gray-500 hover:text-gray-700">
                ← ログイン選択に戻る
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}