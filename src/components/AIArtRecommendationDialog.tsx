import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Brain, Sparkles, Zap, Heart, X } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { useNavigate } from "react-router-dom";

interface Artwork {
  id: number;
  title: string;
  artist: string;
  image: string;
  price: string;
  reason: string;
  tags: string[];
}

interface AIArtRecommendationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  spaceName?: string;
  onSelectArtwork?: (artwork: Artwork) => void;
  mode?: "purchase" | "display"; // 購入モードか展示モードか
}

// モックデータ（実際はAPIから取得）
const mockRecommendations: Artwork[] = [
  {
    id: 1,
    title: "静寂の湖畔",
    artist: "田中 一郎",
    image: "https://images.unsplash.com/photo-1533158326339-7f3cf2404354?w=400",
    price: "¥45,000",
    reason: "貴社の過去の傾向から、自然風景画が高い反応を得ています",
    tags: ["風景画", "落ち着いた"]
  },
  {
    id: 2,
    title: "抽象の調和",
    artist: "高橋 由美",
    image: "https://images.unsplash.com/photo-1549887534-1541e9326642?w=400",
    price: "¥52,000",
    reason: "会議室の雰囲気に最適な現代アート",
    tags: ["抽象画", "モダン"]
  },
  {
    id: 3,
    title: "朝の光",
    artist: "中村 健",
    image: "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=400",
    price: "¥48,000",
    reason: "エントランスの明るい雰囲気を引き立てます",
    tags: ["明るい", "風景画"]
  }
];

export function AIArtRecommendationDialog({ 
  open, 
  onOpenChange,
  spaceName = "このスペース",
  onSelectArtwork,
  mode = "display"
}: AIArtRecommendationDialogProps) {
  const navigate = useNavigate();
  const [aiLoading, setAiLoading] = useState(true);
  const [aiProgress, setAiProgress] = useState(0);
  const [aiStep, setAiStep] = useState(0);
  const [showArtworks, setShowArtworks] = useState<number[]>([]);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [activeTab, setActiveTab] = useState("all");

  const buttonText = mode === "purchase" ? "購入手続きへ" : "この作品を展示する";
  const hoverButtonText = mode === "purchase" ? "購入する" : "展示を申請";

  const aiSteps = [
    { icon: Brain, text: "展示履歴を分析中...", color: "text-blue-600" },
    { icon: Zap, text: "マッチング中...", color: "text-purple-600" },
    { icon: Sparkles, text: "おすすめを生成中...", color: "text-accent" },
  ];

  // ダイアログが開いたらローディングを開始
  useEffect(() => {
    if (open) {
      // リセット
      setAiLoading(true);
      setAiProgress(0);
      setAiStep(0);
      setShowArtworks([]);

      // プログレスバーのアニメーション
      const progressInterval = setInterval(() => {
        setAiProgress(prev => {
          if (prev >= 100) {
            clearInterval(progressInterval);
            return 100;
          }
          return prev + 2;
        });
      }, 30);

      // ステップの切り替え
      const stepTimeouts = [
        setTimeout(() => setAiStep(1), 1000),
        setTimeout(() => setAiStep(2), 2000),
        setTimeout(() => {
          setAiLoading(false);
          // 作品を1つずつ表示
          mockRecommendations.forEach((_, index) => {
            setTimeout(() => {
              setShowArtworks(prev => [...prev, index]);
            }, index * 400);
          });
        }, 3000),
      ];

      return () => {
        clearInterval(progressInterval);
        stepTimeouts.forEach(timeout => clearTimeout(timeout));
      };
    }
  }, [open]);

  const toggleFavorite = (id: number, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fav => fav !== id) : [...prev, id]
    );
  };

  const handleArtworkClick = (artwork: Artwork) => {
    onOpenChange(false);
    if (mode === "purchase") {
      navigate(`/purchase/${artwork.id}`);
    } else {
      // 展示モードの場合は展示申請ページへ
      navigate(`/display/${artwork.id}`);
    }
  };

  const favoriteArtworks = mockRecommendations.filter(artwork => 
    favorites.includes(artwork.id)
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl">
            <Sparkles className="w-6 h-6 text-accent" />
            AIによるおすすめアート
          </DialogTitle>
          <DialogDescription>
            {spaceName}に最適な作品をAIが提案します
          </DialogDescription>
        </DialogHeader>

        <AnimatePresence mode="wait">
          {aiLoading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-16 space-y-6"
            >
              {/* AIステップ表示 */}
              <div className="flex flex-col items-center gap-6">
                <motion.div
                  animate={{ 
                    rotate: 360,
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ 
                    rotate: { duration: 2, repeat: Infinity, ease: "linear" },
                    scale: { duration: 1.5, repeat: Infinity, ease: "easeInOut" }
                  }}
                  className="w-24 h-24 rounded-full bg-gradient-to-br from-accent to-purple-500 flex items-center justify-center shadow-2xl"
                >
                  {(() => {
                    const IconComponent = aiSteps[aiStep].icon;
                    return <IconComponent className="w-12 h-12 text-white" />;
                  })()}
                </motion.div>
                
                <div className="text-center space-y-2">
                  <motion.p
                    key={aiStep}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`text-xl ${aiSteps[aiStep].color}`}
                  >
                    {aiSteps[aiStep].text}
                  </motion.p>
                  <p className="text-sm text-gray-500">
                    {spaceName}に最適な作品を選定しています
                  </p>
                </div>

                {/* プログレスバー */}
                <div className="w-full max-w-md space-y-2">
                  <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-accent via-purple-500 to-pink-500"
                      initial={{ width: "0%" }}
                      animate={{ width: `${aiProgress}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                  <p className="text-xs text-center text-gray-500">
                    {aiProgress}% 完了
                  </p>
                </div>

                {/* パーティクルエフェクト */}
                <div className="flex gap-2">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <motion.div
                      key={i}
                      className="w-2 h-2 rounded-full bg-accent"
                      animate={{
                        y: [0, -12, 0],
                        opacity: [0.3, 1, 0.3]
                      }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                        delay: i * 0.1
                      }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              {/* 完了メッセージ */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-green-800">
                      <span className="font-medium">分析完了！</span> {spaceName}にぴったりの作品を{mockRecommendations.length}点見つけました
                    </p>
                    <p className="text-xs text-green-600 mt-0.5">
                      これらの作品は過去のデータから高いパフォーマンスが期待できます
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* タブ切り替え */}
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-6">
                  <TabsTrigger value="all">
                    すべて ({mockRecommendations.length})
                  </TabsTrigger>
                  <TabsTrigger value="favorites" className="relative">
                    <Heart className="w-4 h-4 mr-2" />
                    お気に入り ({favorites.length})
                    {favorites.length > 0 && (
                      <span className="absolute -top-1 -right-1 w-5 h-5 bg-pink-500 text-white text-xs rounded-full flex items-center justify-center">
                        {favorites.length}
                      </span>
                    )}
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="all" className="mt-0">
                  {/* 作品グリッド */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {mockRecommendations.map((artwork, index) => (
                      <AnimatePresence key={artwork.id}>
                        {showArtworks.includes(index) && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.8, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ 
                              duration: 0.5,
                              ease: "easeOut"
                            }}
                            className="border rounded-lg overflow-hidden hover:shadow-xl transition-all group cursor-pointer relative"
                            onClick={() => handleArtworkClick(artwork)}
                          >
                            {/* AIバッジ */}
                            <div className="absolute top-2 left-2 z-10">
                              <Badge className="bg-gradient-to-r from-accent to-purple-500 text-white border-0 shadow-lg">
                                <Sparkles className="w-3 h-3 mr-1" />
                                AI推薦
                              </Badge>
                            </div>

                            {/* お気に入りボタン */}
                            <button
                              onClick={(e) => toggleFavorite(artwork.id, e)}
                              className="absolute top-2 right-2 z-10 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors shadow-lg"
                            >
                              <Heart 
                                className={`w-4 h-4 transition-colors ${
                                  favorites.includes(artwork.id) 
                                    ? "fill-pink-500 text-pink-500" 
                                    : "text-gray-600"
                                }`}
                              />
                            </button>

                            <div className="aspect-square bg-gray-100 overflow-hidden relative">
                              <ImageWithFallback
                                src={artwork.image}
                                alt={artwork.title}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                              />
                              {/* ホバーオーバーレイ */}
                              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-4">
                                <Button size="sm" className="bg-white text-primary hover:bg-white/90">
                                  {hoverButtonText}
                                </Button>
                              </div>
                            </div>
                            
                            <div className="p-4 space-y-3">
                              <div>
                                <h3 className="text-lg text-primary mb-1">{artwork.title}</h3>
                                <p className="text-sm text-gray-600">{artwork.artist}</p>
                              </div>
                              <p className="text-lg text-accent">{artwork.price}</p>
                              
                              {/* AI推薦理由 */}
                              <div className="p-3 bg-accent/10 border border-accent/20 rounded-lg">
                                <div className="flex items-start gap-2">
                                  <Brain className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                                  <p className="text-xs text-gray-700 leading-relaxed">
                                    {artwork.reason}
                                  </p>
                                </div>
                              </div>

                              <div className="flex flex-wrap gap-2">
                                {artwork.tags.map(tag => (
                                  <Badge key={tag} variant="secondary" className="text-xs">
                                    {tag}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="favorites" className="mt-0">
                  {favorites.length === 0 ? (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="py-16 text-center"
                    >
                      <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500 mb-2">お気に入りの作品がありません</p>
                      <p className="text-sm text-gray-400">
                        ハートアイコンをクリックして作品を保存しましょう
                      </p>
                    </motion.div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {favoriteArtworks.map((artwork) => (
                        <motion.div
                          key={artwork.id}
                          initial={{ opacity: 0, scale: 0.8, y: 20 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          transition={{ duration: 0.5 }}
                          className="border rounded-lg overflow-hidden hover:shadow-xl transition-all group cursor-pointer relative border-pink-200 bg-gradient-to-br from-pink-50 to-white"
                          onClick={() => handleArtworkClick(artwork)}
                        >
                          {/* お気に入りバッジ */}
                          <div className="absolute top-2 left-2 z-10">
                            <Badge className="bg-gradient-to-r from-pink-500 to-rose-500 text-white border-0 shadow-lg">
                              <Heart className="w-3 h-3 mr-1 fill-white" />
                              お気に入り
                            </Badge>
                          </div>

                          {/* お気に入り解除ボタン */}
                          <button
                            onClick={(e) => toggleFavorite(artwork.id, e)}
                            className="absolute top-2 right-2 z-10 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors shadow-lg"
                          >
                            <Heart className="w-4 h-4 fill-pink-500 text-pink-500" />
                          </button>

                          <div className="aspect-square bg-gray-100 overflow-hidden relative">
                            <ImageWithFallback
                              src={artwork.image}
                              alt={artwork.title}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-4">
                              <Button size="sm" className="bg-white text-primary hover:bg-white/90">
                                {hoverButtonText}
                              </Button>
                            </div>
                          </div>
                          
                          <div className="p-4 space-y-3">
                            <div>
                              <h3 className="text-lg text-primary mb-1">{artwork.title}</h3>
                              <p className="text-sm text-gray-600">{artwork.artist}</p>
                            </div>
                            <p className="text-lg text-accent">{artwork.price}</p>
                            
                            <div className="p-3 bg-accent/10 border border-accent/20 rounded-lg">
                              <div className="flex items-start gap-2">
                                <Brain className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                                <p className="text-xs text-gray-700 leading-relaxed">
                                  {artwork.reason}
                                </p>
                              </div>
                            </div>

                            <div className="flex flex-wrap gap-2">
                              {artwork.tags.map(tag => (
                                <Badge key={tag} variant="secondary" className="text-xs">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </TabsContent>
              </Tabs>

              {/* アクションボタン */}
              <div className="flex justify-between items-center pt-4 border-t">
                <p className="text-sm text-gray-600">
                  {favorites.length > 0 ? (
                    <span className="text-accent">
                      {favorites.length}点の作品をお気に入りに追加しました
                    </span>
                  ) : (
                    "気になる作品をハートで保存できます"
                  )}
                </p>
                <Button variant="outline" onClick={() => onOpenChange(false)}>
                  閉じる
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}
