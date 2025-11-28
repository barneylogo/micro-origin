import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { useNavigate, useLocation } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import {
  CheckCircle,
  Sparkles,
  Package,
  QrCode,
  ArrowRight,
  Home,
  Plus
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function ArtworkConfirmationPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { artwork, space } = location.state || {};
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    // 祝福アニメーション
    setShowConfetti(true);
    const timer = setTimeout(() => setShowConfetti(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  if (!artwork || !space) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#FAF9F6] to-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">作品情報が見つかりません</p>
          <Button onClick={() => navigate('/corporate-spaces')}>
            スペース一覧に戻る
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FAF9F6] via-white to-[#FAF9F6] relative overflow-hidden">
      <Header />

      {/* 背景のアニメーション効果 */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-10">
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={i}
              initial={{
                x: Math.random() * window.innerWidth,
                y: -20,
                rotate: 0,
                opacity: 1,
              }}
              animate={{
                y: window.innerHeight + 20,
                rotate: 360,
                opacity: 0,
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                delay: Math.random() * 0.5,
                ease: "easeOut",
              }}
              className="absolute w-3 h-3 rounded-full"
              style={{
                background: [
                  "#C3A36D",
                  "#D4B478",
                  "#E7E4DD",
                  "#FFD700",
                ][Math.floor(Math.random() * 4)],
              }}
            />
          ))}
        </div>
      )}

      <div className="max-w-4xl mx-auto px-6 py-12 relative z-20">
        {/* メイン祝福カード */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="bg-gradient-to-br from-white to-[#FAF9F6] border-4 border-[#C3A36D]/40 shadow-2xl overflow-hidden">
            <CardContent className="pt-12 pb-12 text-center">
              {/* 成功アイコン */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  delay: 0.2,
                  type: "spring",
                  stiffness: 200,
                  damping: 10,
                }}
                className="mx-auto w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mb-6 shadow-lg"
              >
                <CheckCircle className="w-14 h-14 text-white" />
              </motion.div>

              {/* メインメッセージ */}
              <motion.h1
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-4xl text-[#3A3A3A] mb-4"
              >
                🎉 おめでとうございます！
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-xl text-gray-700 mb-8"
              >
                展示が確定しました
              </motion.p>

              {/* 作品とスペース情報 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="max-w-2xl mx-auto"
              >
                <div className="flex items-center gap-6 p-6 bg-white/80 rounded-xl border-2 border-[#C3A36D]/20 mb-8">
                  <div className="w-32 h-32 flex-shrink-0">
                    <ImageWithFallback
                      src={artwork.image}
                      alt={artwork.title}
                      className="w-full h-full object-cover rounded-lg border-2 border-[#C3A36D]/30"
                    />
                  </div>
                  <div className="flex-1 text-left">
                    <Badge className="bg-green-500 text-white mb-2">
                      <Sparkles className="w-3 h-3 mr-1" />
                      展示確定
                    </Badge>
                    <h3 className="text-2xl text-[#3A3A3A] mb-1">{artwork.title}</h3>
                    <p className="text-base text-gray-600 mb-2">
                      {typeof artwork.artist === 'string' ? artwork.artist : artwork.artist.name}
                    </p>
                    <p className="text-sm text-gray-500">
                      展示場所: <span className="text-[#C3A36D]">{space.name}</span>
                    </p>
                  </div>
                </div>

                {/* 感動的なメッセージ */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="p-6 bg-gradient-to-r from-[#C3A36D]/10 to-[#D4B478]/10 rounded-xl border border-[#C3A36D]/30 mb-8"
                >
                  <p className="text-lg text-[#3A3A3A] leading-relaxed">
                    あなたの空間が、いま<span className="text-[#C3A36D] text-xl">"ギャラリー"</span>になりました。
                  </p>
                </motion.div>
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>

        {/* 次のステップ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-8"
        >
          <Card className="bg-white">
            <CardContent className="pt-6 pb-6">
              <h2 className="text-xl text-[#3A3A3A] mb-6 flex items-center gap-2">
                <Package className="w-6 h-6 text-[#C3A36D]" />
                次のステップ
              </h2>

              <div className="space-y-4">
                {/* ステップ1 */}
                <div className="flex items-start gap-4 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
                  <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center flex-shrink-0 mt-1">
                    1
                  </div>
                  <div>
                    <h3 className="text-base text-[#3A3A3A] mb-1">アーティストに発送依頼を送信しました</h3>
                    <p className="text-sm text-gray-600">
                      数日以内に作品がお手元に届きます。配送状況はマイページの「配送状況」タブで確認できます。
                    </p>
                  </div>
                </div>

                {/* ステップ2 */}
                <div className="flex items-start gap-4 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                  <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center flex-shrink-0 mt-1">
                    2
                  </div>
                  <div>
                    <h3 className="text-base text-[#3A3A3A] mb-1">作品が到着したら展示してください</h3>
                    <p className="text-sm text-gray-600">
                      同封の展示マニュアルに従って、作品を設置してください。
                    </p>
                  </div>
                </div>

                {/* ステップ3 */}
                <div className="flex items-start gap-4 p-4 bg-gradient-to-r from-yellow-50 to-amber-50 rounded-lg border border-yellow-200">
                  <div className="w-8 h-8 rounded-full bg-yellow-500 text-white flex items-center justify-center flex-shrink-0 mt-1">
                    3
                  </div>
                  <div className="flex-1">
                    <h3 className="text-base text-[#3A3A3A] mb-1 flex items-center gap-2">
                      <QrCode className="w-5 h-5" />
                      QRコードを設置してください
                    </h3>
                    <p className="text-sm text-gray-600">
                      作品と一緒にQRコードが同封されています。作品の近くに設置することで、訪問者が作品を購入できるようになります。
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* アクションボタン */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="mt-8 flex flex-col sm:flex-row gap-4"
        >
          <Button
            onClick={() => navigate('/corporate-spaces')}
            className="flex-1 h-14 bg-gradient-to-r from-[#C3A36D] to-[#D4B478] hover:opacity-90 text-white text-base"
          >
            <Plus className="w-5 h-5 mr-2" />
            他のスペースもアートを選ぶ
          </Button>

          <Button
            onClick={() => navigate('/corporate-dashboard')}
            variant="outline"
            className="flex-1 h-14 border-2 border-[#C3A36D] text-[#C3A36D] hover:bg-[#C3A36D]/5 text-base"
          >
            <Home className="w-5 h-5 mr-2" />
            マイページへ戻る
          </Button>
        </motion.div>

        {/* 補足情報 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="mt-8 p-6 bg-blue-50 border border-blue-200 rounded-xl"
        >
          <p className="text-sm text-blue-900 text-center leading-relaxed">
            作品について質問がある場合や、変更をご希望の場合は、<br />
            マイページから24時間いつでもご連絡いただけます。
          </p>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
}
