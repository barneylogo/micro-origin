import { motion } from "motion/react";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { getUserByEmail } from "../lib/supabase";
import { Building2 } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { toast } from "sonner@2.0.3";

export function CorporateLoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Supabaseからユーザー情報を取得
      const user = await getUserByEmail(email);

      if (!user) {
        toast.error("ユーザーが見つかりません");
        setLoading(false);
        return;
      }

      if (user.user_type !== "corporate") {
        toast.error("法人アカウントではありません");
        setLoading(false);
        return;
      }

      // パスワード認証は現在スキップ（開発モード）
      // 本番環境では、パスワードハッシュの検証を追加してください

      // ログイン処理 - custom_idを渡す
      login("corporate", {
        id: user.custom_id, // ✅ CRP-001
        name: user.name,
        email: user.email
      });

      toast.success("ログインしました");
      navigate("/corporate-dashboard");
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
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#A67C52]/10 to-[#A67C52]/5 flex items-center justify-center">
                <Building2 className="w-8 h-8 text-[#A67C52]" />
              </div>
            </div>

            {/* タイトル */}
            <div className="text-center mb-8">
              <h1 className="text-2xl md:text-3xl text-[#222] mb-2">法人ログイン</h1>
              <p className="text-sm text-gray-600">空間を彩り、収益化する</p>
            </div>

            {/* フォーム */}
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email">メールアドレス</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="example@company.com"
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
                <a href="#/forgot-password" className="text-[#A67C52] hover:underline">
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
                アカウントをお持ちでない方は
                <Link to="/signup/corporate" className="text-[#A67C52] hover:underline ml-1">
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