import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Brain, Sparkles, Zap, Heart, X } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Slider } from "./ui/slider";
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

interface AIArtworkPreviewDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  spaceName?: string;
  spaceImage: string;
  artworkPlacementArea?: {
    x: number; // パーセンテージ（0-100）
    y: number; // パーセンテージ（0-100）
    width: number; // パーセンテージ（0-100）
    height: number; // パーセンテージ（0-100）
  };
  onSelectArtwork?: (artwork: Artwork) => void;
  mode?: "purchase" | "display";
}

// モックデータ - 6つの作品
const mockRecommendations: Artwork[] = [
  {
    id: 1,
    title: "静寂の湖畔",
    artist: "田中 一郎",
    image: "https://images.unsplash.com/photo-1703593692994-7854e9143479?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmUlMjBsYW5kc2NhcGUlMjBwYWludGluZ3xlbnwxfHx8fDE3NjIxMzA5OTZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    price: "¥45,000",
    reason: "貴社の過去の傾向から、自然風景画が高い反応を得ています",
    tags: ["風景画", "落ち着いた"]
  },
  {
    id: 2,
    title: "抽象の調和",
    artist: "高橋 由美",
    image: "https://images.unsplash.com/photo-1681235014294-588fea095706?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGFydCUyMHBhaW50aW5nfGVufDF8fHx8MTc2MjEwNTU5NXww&ixlib=rb-4.1.0&q=80&w=1080",
    price: "¥52,000",
    reason: "会議室の雰囲気に最適な現代アート",
    tags: ["抽象画", "モダン"]
  },
  {
    id: 3,
    title: "幾何学的世界",
    artist: "中村 健",
    image: "https://images.unsplash.com/photo-1721527609754-abc50d6f5d30?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcnQlMjBnZW9tZXRyaWN8ZW58MXx8fHwxNzYyMTMwOTk4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    price: "¥48,000",
    reason: "エントランスの明るい雰囲気を引き立てます",
    tags: ["幾何学", "モダン"]
  },
  {
    id: 4,
    title: "青の静寂",
    artist: "佐藤 美咲",
    image: "https://images.unsplash.com/photo-1748201135692-f0516d31aeb4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwYXJ0JTIwYmx1ZXxlbnwxfHx8fDE3NjIxMzA5OTd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    price: "¥39,000",
    reason: "落ち着いた空間に最適なミニマルアート",
    tags: ["ミニマル", "落ち着いた"]
  },
  {
    id: 5,
    title: "カラフルな対話",
    artist: "鈴木 翔太",
    image: "https://images.unsplash.com/photo-1657627157229-b444e57f0612?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjBhcnQlMjBjb2xvcmZ1bHxlbnwxfHx8fDE3NjIxMzA5OTd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    price: "¥55,000",
    reason: "活気のある空間を演出します",
    tags: ["カラフル", "現代アート"]
  },
  {
    id: 6,
    title: "都市の記憶",
    artist: "伊藤 麗子",
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400",
    price: "¥47,000",
    reason: "都会的な雰囲気にマッチする作品",
    tags: ["都市", "モダン"]
  }
];

export function AIArtworkPreviewDialog({
  open,
  onOpenChange,
  spaceName = "このスペース",
  spaceImage,
  artworkPlacementArea = { x: 30, y: 20, width: 25, height: 40 },
  onSelectArtwork,
  mode = "display"
}: AIArtworkPreviewDialogProps) {
  const navigate = useNavigate();
  const [aiLoading, setAiLoading] = useState(true);
  const [aiProgress, setAiProgress] = useState(0);
  const [aiStep, setAiStep] = useState(0);
  const [selectedArtworkIndex, setSelectedArtworkIndex] = useState(0);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [activeTab, setActiveTab] = useState("proposals");
  
  // テイスト調整用のstate
  const [modernLevel, setModernLevel] = useState([50]);
  const [colorLevel, setColorLevel] = useState([50]);
  const [abstractLevel, setAbstractLevel] = useState([50]);

  const buttonText = mode === "purchase" ? "この作品を購入する" : "この作品を展示する";

  const aiSteps = [
    { icon: Brain, text: "スペースの雰囲気を分析中...", color: "text-blue-600" },
    { icon: Zap, text: "最適な作品をマッチング中...", color: "text-purple-600" },
    { icon: Sparkles, text: "プレビューを生成中...", color: "text-accent" },
  ];

  // ダイアログが開いたらローディングを開始
  useEffect(() => {
    if (open) {
      // リセット
      setAiLoading(true);
      setAiProgress(0);
      setAiStep(0);
      setSelectedArtworkIndex(0);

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

  const handleArtworkSelect = () => {
    const selectedArtwork = mockRecommendations[selectedArtworkIndex];
    onOpenChange(false);
    if (mode === "purchase") {
      navigate(`/purchase/${selectedArtwork.id}`);
    } else {
      // 展示モードの場合は展示申請ページへ
      navigate(`/display/${selectedArtwork.id}`);
    }
  };

  const selectedArtwork = mockRecommendations[selectedArtworkIndex];
  const otherArtworks = mockRecommendations.filter((_, index) => index !== selectedArtworkIndex);
  const favoriteArtworks = mockRecommendations.filter(artwork =>
    favorites.includes(artwork.id)
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl">
            <Sparkles className="w-6 h-6 text-accent" />
            AIによる作品プレビュー
          </DialogTitle>
          <DialogDescription>
            {spaceName}に最適な作品をスペース写真で確認できます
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
                    {spaceName}に最適な作品をプレビュー生成しています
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
                      スペース写真で実際の見え方を確認できます
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* タブ切り替え */}
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-6">
                  <TabsTrigger value="proposals">
                    <Sparkles className="w-4 h-4 mr-2" />
                    AIによる提案 ({mockRecommendations.length})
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

                <TabsContent value="proposals" className="mt-0 space-y-6">
                  {/* メインプレビューエリア */}
                  <div className="relative">
                    <div className="relative aspect-video overflow-hidden rounded-xl bg-gray-100">
                      {/* スペース背景画像 */}
                      <ImageWithFallback
                        src={spaceImage}
                        alt={spaceName}
                        className="w-full h-full object-cover"
                      />

                      {/* 作品オーバーレイ */}
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={selectedArtworkIndex}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          transition={{ duration: 0.3 }}
                          className="absolute shadow-2xl rounded-lg overflow-hidden"
                          style={{
                            left: `${artworkPlacementArea.x}%`,
                            top: `${artworkPlacementArea.y}%`,
                            width: `${artworkPlacementArea.width}%`,
                            height: `${artworkPlacementArea.height}%`,
                          }}
                        >
                          <ImageWithFallback
                            src={selectedArtwork.image}
                            alt={selectedArtwork.title}
                            className="w-full h-full object-cover"
                          />
                        </motion.div>
                      </AnimatePresence>

                      {/* AIバッジ */}
                      <div className="absolute top-4 left-4 z-10">
                        <Badge className="bg-gradient-to-r from-accent to-purple-500 text-white border-0 shadow-lg">
                          <Sparkles className="w-3 h-3 mr-1" />
                          AI推薦
                        </Badge>
                      </div>

                      {/* お気に入りボタン */}
                      <button
                        onClick={(e) => toggleFavorite(selectedArtwork.id, e)}
                        className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors shadow-lg"
                      >
                        <Heart
                          className={`w-5 h-5 transition-colors ${favorites.includes(selectedArtwork.id)
                            ? "fill-pink-500 text-pink-500"
                            : "text-gray-600"
                            }`}
                        />
                      </button>
                    </div>

                    {/* 選択中の作品情報 */}
                    <div className="mt-4 p-4 bg-white border rounded-lg">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-xl text-primary mb-1">{selectedArtwork.title}</h3>
                          <p className="text-sm text-gray-600 mb-2">{selectedArtwork.artist}</p>
                          <p className="text-lg text-accent">{selectedArtwork.price}</p>
                        </div>
                      </div>

                      {/* AI推薦理由 */}
                      <div className="p-3 bg-accent/10 border border-accent/20 rounded-lg mb-3">
                        <div className="flex items-start gap-2">
                          <Brain className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                          <p className="text-xs text-gray-700 leading-relaxed">
                            {selectedArtwork.reason}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {selectedArtwork.tags.map(tag => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>

                      <Button
                        onClick={handleArtworkSelect}
                        className="w-full bg-gradient-to-r from-accent to-purple-500 hover:from-accent/90 hover:to-purple-600 text-white"
                      >
                        {buttonText}
                      </Button>
                    </div>
                  </div>

                  {/* 他の作品サムネイル（5つ） */}
                  <div>
                    <h4 className="text-sm text-gray-600 mb-3">他の提案作品</h4>
                    <div className="grid grid-cols-5 gap-3">
                      {otherArtworks.map((artwork, index) => {
                        const originalIndex = mockRecommendations.findIndex(a => a.id === artwork.id);
                        return (
                          <motion.div
                            key={artwork.id}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setSelectedArtworkIndex(originalIndex)}
                            className="relative cursor-pointer group"
                          >
                            <div className="aspect-square overflow-hidden rounded-lg border-2 border-gray-200 group-hover:border-accent transition-all">
                              <ImageWithFallback
                                src={artwork.image}
                                alt={artwork.title}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                              />
                            </div>
                            
                            {/* お気に入りアイコン */}
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleFavorite(artwork.id, e);
                              }}
                              className="absolute top-1 right-1 w-6 h-6 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors opacity-0 group-hover:opacity-100"
                            >
                              <Heart
                                className={`w-3 h-3 ${favorites.includes(artwork.id)
                                  ? "fill-pink-500 text-pink-500"
                                  : "text-gray-600"
                                  }`}
                              />
                            </button>

                            {/* タイトル表示（ホバー時） */}
                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-end p-2">
                              <p className="text-xs text-white truncate">{artwork.title}</p>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>

                  {/* テイストを調整 */}
                  <div className="p-4 bg-gray-50 rounded-lg space-y-4">
                    <h4 className="text-sm text-gray-700 mb-3">テイストを調整</h4>
                    
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-xs text-gray-600 mb-2">
                          <span>クラシック</span>
                          <span>モダン</span>
                        </div>
                        <Slider
                          value={modernLevel}
                          onValueChange={setModernLevel}
                          max={100}
                          step={1}
                          className="w-full"
                        />
                      </div>

                      <div>
                        <div className="flex justify-between text-xs text-gray-600 mb-2">
                          <span>モノトーン</span>
                          <span>カラフル</span>
                        </div>
                        <Slider
                          value={colorLevel}
                          onValueChange={setColorLevel}
                          max={100}
                          step={1}
                          className="w-full"
                        />
                      </div>

                      <div>
                        <div className="flex justify-between text-xs text-gray-600 mb-2">
                          <span>具象的</span>
                          <span>抽象的</span>
                        </div>
                        <Slider
                          value={abstractLevel}
                          onValueChange={setAbstractLevel}
                          max={100}
                          step={1}
                          className="w-full"
                        />
                      </div>
                    </div>

                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full"
                      onClick={() => {
                        // TODO: テイストに基づいて再検索
                        console.log("Searching with taste preferences:", { modernLevel, colorLevel, abstractLevel });
                      }}
                    >
                      <Sparkles className="w-4 h-4 mr-2" />
                      このテイストで再検索
                    </Button>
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
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {favoriteArtworks.map((artwork) => (
                        <motion.div
                          key={artwork.id}
                          initial={{ opacity: 0, scale: 0.8, y: 20 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          transition={{ duration: 0.5 }}
                          onClick={() => {
                            const index = mockRecommendations.findIndex(a => a.id === artwork.id);
                            setSelectedArtworkIndex(index);
                            setActiveTab("proposals");
                          }}
                          className="border rounded-lg overflow-hidden hover:shadow-xl transition-all group cursor-pointer relative border-pink-200 bg-gradient-to-br from-pink-50 to-white"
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
                          </div>

                          <div className="p-3 space-y-2">
                            <div>
                              <h3 className="text-sm text-primary mb-0.5">{artwork.title}</h3>
                              <p className="text-xs text-gray-600">{artwork.artist}</p>
                            </div>
                            <p className="text-sm text-accent">{artwork.price}</p>
                            
                            <div className="flex flex-wrap gap-1">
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