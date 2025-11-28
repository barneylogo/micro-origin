import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "motion/react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { CheckCircle, Home, ArrowLeft, Shield, FileText } from "lucide-react";

export function ArtworkReportCompletePage() {
  const navigate = useNavigate();
  const location = useLocation();
  
  const { artworkTitle, reportReason } = location.state || {};

  // ページ遷移時に一番上にスクロール
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-cream/30 via-white to-gray-50">
      <Header />

      <div className="pt-24 pb-20">
        <div className="container mx-auto px-6 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center space-y-8"
          >
            {/* 成功アイコン */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-green-100 to-green-200 mb-6"
            >
              <CheckCircle className="w-12 h-12 text-green-600" />
            </motion.div>

            {/* メインメッセージ */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="space-y-4"
            >
              <h1 className="text-4xl md:text-5xl text-primary">
                通報を受け付けました
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                ご報告いただき、ありがとうございます。<br />
                MGJ運営チームが内容を確認し、適切に対応いたします。
              </p>
            </motion.div>

            {/* 通報内容の概要 */}
            {artworkTitle && reportReason && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
              >
                <Card className="border-2 border-gray-200 bg-white">
                  <CardContent className="p-8">
                    <div className="space-y-4 text-left">
                      <div>
                        <p className="text-sm text-gray-500 mb-1">通報対象作品</p>
                        <p className="text-lg text-primary">{artworkTitle}</p>
                      </div>
                      <div className="h-px bg-gray-200" />
                      <div>
                        <p className="text-sm text-gray-500 mb-1">通報理由</p>
                        <p className="text-lg text-gray-900">{reportReason}</p>
                      </div>
                      <div className="h-px bg-gray-200" />
                      <div>
                        <p className="text-sm text-gray-500 mb-1">受付日時</p>
                        <p className="text-lg text-gray-900">
                          {new Date().toLocaleString("ja-JP", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                            hour: "2-digit",
                            minute: "2-digit"
                          })}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* 対応フローの説明 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              <Card className="border-2 border-blue-200 bg-gradient-to-r from-blue-50 to-transparent">
                <CardContent className="p-8">
                  <div className="flex gap-4 items-start">
                    <Shield className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                    <div className="text-left space-y-4">
                      <h3 className="text-lg text-primary">今後の対応について</h3>
                      <ul className="space-y-3 text-gray-700 leading-relaxed">
                        <li className="flex gap-2">
                          <span className="text-blue-600 flex-shrink-0">1.</span>
                          <span>運営チームが通報内容を確認します（通常1〜3営業日）</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-blue-600 flex-shrink-0">2.</span>
                          <span>必要に応じて追加の調査を行います</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-blue-600 flex-shrink-0">3.</span>
                          <span>規約違反が確認された場合、適切な措置を取ります</span>
                        </li>
                      </ul>
                      <p className="text-sm text-gray-600 pt-4 border-t">
                        ※ 個別の対応結果の通知は、プライバシー保護のため行っておりません。ご了承ください。
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* 関連リンク */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.8 }}
              className="pt-8 space-y-4"
            >
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={() => navigate("/")}
                  size="lg"
                  className="bg-primary hover:bg-primary/90 gap-2"
                >
                  <Home className="w-5 h-5" />
                  トップページへ
                </Button>
                <Button
                  onClick={() => navigate("/artworks")}
                  variant="outline"
                  size="lg"
                  className="gap-2"
                >
                  <ArrowLeft className="w-5 h-5" />
                  作品一覧へ
                </Button>
              </div>

              <div className="pt-6 border-t border-gray-200 mt-8">
                <a
                  href="/report-policy"
                  target="_blank"
                  className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-primary transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  通報・削除ポリシーを確認する
                </a>
              </div>
            </motion.div>

            {/* サポート情報 */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="pt-12"
            >
              <Card className="bg-gradient-to-r from-cream/30 to-transparent border-0 shadow-none">
                <CardContent className="p-8">
                  <p className="text-gray-600 leading-relaxed">
                    ご不明な点やお問い合わせがございましたら<br />
                    <a href="mailto:support@microgalleryjapan.com" className="text-primary hover:underline">
                      support@microgalleryjapan.com
                    </a>
                    までご連絡ください
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
