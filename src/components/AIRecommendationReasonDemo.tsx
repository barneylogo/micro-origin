import { useEffect } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { AIRecommendationReason } from "./AIRecommendationReason";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ArrowLeft, Heart, Share2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

// モックデータ
const mockArtwork = {
  id: "WRK-001",
  title: "静寂の風景",
  artist: "山田 太郎",
  price: 280000,
  image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&h=600&fit=crop",
  size: "72.7 × 53.0 cm",
  technique: "アクリル画"
};

const mockScores = {
  colorMatch: 85,
  styleMatch: 78,
  priceMatch: 92,
  sizeMatch: 88,
  historyMatch: 75
};

export function AIRecommendationReasonDemo() {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Header />
      
      <div className="container mx-auto px-6 py-12 max-w-7xl">
        {/* 戻るボタン */}
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="mb-6 gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          AIレコメンド一覧に戻る
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          {/* 左側：作品画像 */}
          <div className="space-y-6">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl bg-gray-100">
              <ImageWithFallback
                src={mockArtwork.image}
                alt={mockArtwork.title}
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* アクションボタン */}
            <div className="flex gap-3">
              <Button
                size="lg"
                className="flex-1 bg-accent hover:bg-accent/90 h-14"
              >
                この作品を展示申請する
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="h-14 w-14"
              >
                <Heart className="w-5 h-5" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="h-14 w-14"
              >
                <Share2 className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* 右側：作品情報 */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl text-gray-900 mb-2">
                {mockArtwork.title}
              </h1>
              <p className="text-lg text-gray-600">
                {mockArtwork.artist}
              </p>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-3xl text-gray-900">
                ¥{mockArtwork.price.toLocaleString()}
              </span>
              <span className="text-sm text-gray-500">（税込）</span>
            </div>

            <div className="space-y-3 pt-4 border-t border-gray-200">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">サイズ</span>
                <span className="text-gray-900">{mockArtwork.size}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">技法</span>
                <span className="text-gray-900">{mockArtwork.technique}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">作品ID</span>
                <span className="text-gray-900 font-mono">{mockArtwork.id}</span>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <h3 className="text-sm text-gray-600 mb-3">作品について</h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                この作品は、静寂と穏やかさをテーマに制作されました。柔らかな色彩と抽象的な表現が、見る人の心に安らぎをもたらします。オフィスやラウンジなど、落ち着いた雰囲気を演出したい空間に最適です。
              </p>
            </div>
          </div>
        </div>

        {/* AIレコメンド理由セクション */}
        <AIRecommendationReason
          artworkTitle={mockArtwork.title}
          artistName={mockArtwork.artist}
          spaceName="1階エントランス"
          scores={mockScores}
          summary="壁の色と作品のトーンが近く、サイズと予算もスペースにフィットしています。過去の閲覧履歴からも、お好みのスタイルに合致する可能性が高いです。"
        />

        {/* その他のおすすめ作品 */}
        <div className="mt-16 pt-12 border-t border-gray-200">
          <h2 className="text-2xl text-gray-900 mb-6">
            他のおすすめ作品
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
              >
                <div className="aspect-[4/3] bg-gray-100">
                  <ImageWithFallback
                    src={`https://images.unsplash.com/photo-157978390261${i}-a3fb3927b6a5?w=400&h=300&fit=crop`}
                    alt={`おすすめ作品 ${i}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-base text-gray-900 mb-1">
                    作品タイトル {i}
                  </h3>
                  <p className="text-sm text-gray-600 mb-3">
                    アーティスト名
                  </p>
                  <p className="text-lg text-gray-900">
                    ¥{(250000 + i * 10000).toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}