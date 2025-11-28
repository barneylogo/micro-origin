import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Header } from "./Header";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Slider } from "./ui/slider";
import { Textarea } from "./ui/textarea";
import {
  Sparkles,
  Heart,
  X,
  ArrowLeft,
  Wand2,
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { ImageWithFallback } from "./figma/ImageWithFallback";

// モックデータ: AI提案作品（6作品）
const MOCK_ARTWORKS = [
  {
    id: "art1",
    title: "静寂の朝",
    artist: "山田 花子",
    price: "¥48,000",
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800",
    tags: ["抽象", "モダン", "静けさ"]
  },
  {
    id: "art2",
    title: "都市の鼓動",
    artist: "佐藤 太郎",
    price: "¥52,000",
    image: "https://images.unsplash.com/photo-1549887534-1541e9326642?w=800",
    tags: ["都市", "ダイナミック"]
  },
  {
    id: "art3",
    title: "調和",
    artist: "鈴木 美咲",
    price: "¥45,000",
    image: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=800",
    tags: ["自然", "温かみ"]
  },
  {
    id: "art4",
    title: "記憶の断片",
    artist: "田中 健一",
    price: "¥50,000",
    image: "https://images.unsplash.com/photo-1578301978162-7aae4d755744?w=800",
    tags: ["抽象", "クラシック"]
  },
  {
    id: "art5",
    title: "光の軌跡",
    artist: "伊藤 愛",
    price: "¥46,000",
    image: "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=800",
    tags: ["光", "抽象", "エネルギー"]
  },
  {
    id: "art6",
    title: "静かな対話",
    artist: "中村 修",
    price: "¥44,000",
    image: "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=800",
    tags: ["ミニマル", "静寂", "調和"]
  }
];

/**
 * CorporateSpacesPage - AI作品提案ページ
 * 
 * スペース詳細から「AIに作品を提案させる」を押すと、このページで
 * AIがドキドキ演出とともに作品を提案します。
 * 
 * スペース一覧を見たい場合は、ダッシュボードのスペース管理タブに誘導します。
 */
export function CorporateSpacesPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isGenerating, setIsGenerating] = useState(false);
  const [proposals, setProposals] = useState<typeof MOCK_ARTWORKS>([]);
  const [savedCandidates, setSavedCandidates] = useState<typeof MOCK_ARTWORKS>([]);
  const [selectedSpace, setSelectedSpace] = useState<any>(null);

  // テイスト調整用のstate
  const [styleSlider, setStyleSlider] = useState([50]); // モダン <-> クラシック
  const [toneSlider, setToneSlider] = useState([50]); // 明るい <-> 暗い
  const [customRequest, setCustomRequest] = useState("");

  // AI提案モードでない場合は、ダッシュボードのスペース管理タブにリダイレクト
  useEffect(() => {
    const state = location.state as { autoOpenAI?: boolean; spaceId?: string; space?: any } | null;
    
    if (!state?.autoOpenAI) {
      // AI提案モードでない場合は、ダッシュボードのスペース管理タブにリダイレクト
      navigate("/corporate-dashboard", { 
        state: { openTab: "spaces" },
        replace: true 
      });
    } else {
      // AI提案モードの場合は、スペース情報を設定してAI生成を開始
      setSelectedSpace(state.space);
      handleGenerateProposals();
    }
  }, [location.state, navigate]);

  // AI提案を生成
  const handleGenerateProposals = () => {
    setIsGenerating(true);
    setProposals([]);
    
    // AI生成の演出
    setTimeout(() => {
      setProposals(MOCK_ARTWORKS);
      setIsGenerating(false);
    }, 2500);
  };

  const handleRefreshProposals = () => {
    setIsGenerating(true);
    setTimeout(() => {
      // 提案をリフレッシュ（実際にはAPIコール）
      setProposals(MOCK_ARTWORKS);
      setIsGenerating(false);
    }, 1500);
  };

  const handleSaveCandidate = (artwork: typeof MOCK_ARTWORKS[0]) => {
    if (!savedCandidates.find(a => a.id === artwork.id)) {
      setSavedCandidates([...savedCandidates, artwork]);
    }
  };

  const handleRemoveCandidate = (artworkId: string) => {
    setSavedCandidates(savedCandidates.filter(a => a.id !== artworkId));
  };

  const handleSelectArtwork = (artwork: typeof MOCK_ARTWORKS[0]) => {
    // 作品詳細ページに遷移（スペース情報を含む）
    navigate(`/artwork/${artwork.id}`, {
      state: {
        fromCorporateSpaces: true,
        space: selectedSpace,
      }
    });
  };

  const handleBack = () => {
    // スペース詳細ページに戻る
    if (selectedSpace?.id) {
      navigate(`/corporate-space/${selectedSpace.id}`, { state: { space: selectedSpace } });
    } else {
      navigate("/corporate-dashboard", { state: { openTab: "spaces" } });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FAF9F6] to-white">
      <Header />

      {/* AI生成中のエキサイティングな演出 */}
      <AnimatePresence>
        {isGenerating && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-[#3A3A3A]/95 via-[#C3A36D]/95 to-[#3A3A3A]/95"
          >
            {/* パーティクル効果 */}
            <div className="absolute inset-0 overflow-hidden">
              {[...Array(30)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 bg-white rounded-full"
                  initial={{
                    x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
                    y: (typeof window !== 'undefined' ? window.innerHeight : 1000) + 50,
                    opacity: 0,
                    scale: 0,
                  }}
                  animate={{
                    y: -50,
                    opacity: [0, 1, 1, 0],
                    scale: [0, 1, 1, 0],
                  }}
                  transition={{
                    duration: 3 + Math.random() * 2,
                    repeat: Infinity,
                    delay: Math.random() * 2,
                    ease: "easeOut",
                  }}
                />
              ))}
            </div>

            {/* メインコンテンツ */}
            <div className="relative z-10 text-center px-6">
              {/* アイコンアニメーション */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ 
                  scale: [0, 1.2, 1],
                  rotate: [0, 360],
                }}
                transition={{ 
                  duration: 0.8,
                  ease: "easeOut"
                }}
                className="mb-8 flex justify-center"
              >
                <motion.div
                  animate={{ 
                    rotate: 360,
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                  className="relative"
                >
                  <Sparkles className="w-24 h-24 text-white" />
                  <motion.div
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.5, 0.8, 0.5],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="absolute inset-0 bg-white/20 rounded-full blur-xl"
                  />
                </motion.div>
              </motion.div>

              {/* ダイナミックなテキストアニメーション */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="space-y-4"
              >
                <motion.h2
                  animate={{ 
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="text-5xl text-white mb-4"
                >
                  AIが最適な作品を
                  <br />
                  <span className="bg-gradient-to-r from-white to-[#F0E6D6] bg-clip-text text-transparent">
                    選定中...
                  </span>
                </motion.h2>

                {/* メッセージのローテーション */}
                <motion.div className="text-xl text-white/90 h-8 relative">
                  {[
                    "空間の特徴を分析しています",
                    "最適なアート作品を検索中",
                    "あなたの空間にぴったりの作品を見つけています",
                  ].map((text, i) => (
                    <motion.p
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ 
                        opacity: [0, 1, 1, 0],
                        y: [10, 0, 0, -10]
                      }}
                      transition={{
                        duration: 2.5,
                        delay: i * 2.5,
                        times: [0, 0.1, 0.9, 1],
                      }}
                      className="absolute inset-x-0"
                    >
                      {text}
                    </motion.p>
                  ))}
                </motion.div>

                {/* プログレスバー */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="mt-8 max-w-md mx-auto"
                >
                  <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ 
                        duration: 2.5,
                        ease: "easeInOut"
                      }}
                      className="h-full bg-gradient-to-r from-white to-[#F0E6D6] rounded-full"
                    />
                  </div>
                </motion.div>
              </motion.div>

              {/* 装飾的な要素 */}
              <motion.div
                animate={{ 
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear"
                }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 border border-white/10 rounded-full"
              />
              <motion.div
                animate={{ 
                  rotate: [360, 0],
                }}
                transition={{
                  duration: 15,
                  repeat: Infinity,
                  ease: "linear"
                }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-white/5 rounded-full"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-6 pt-24 pb-12">
        {/* ページタイトル */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-col gap-3">
            <Button
              variant="ghost"
              onClick={handleBack}
              className="text-gray-600 self-start"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              スペース詳細に戻る
            </Button>
            <div>
              <h1 className="text-3xl text-[#3A3A3A] mb-2">AI作品提案</h1>
              <p className="text-gray-600">
                {selectedSpace?.name} に最適な作品を提案します
              </p>
            </div>
          </div>
        </motion.div>

        {/* AI提案ビュー */}
        {proposals.length > 0 && (
          <div className="space-y-8">
            {/* 提案された作品 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="bg-gradient-to-br from-[#C3A36D]/5 to-white border-2 border-[#C3A36D]/30">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <Sparkles className="w-6 h-6 text-[#C3A36D]" />
                      AI提案作品
                    </CardTitle>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleRefreshProposals}
                      className="gap-2"
                    >
                      <Wand2 className="w-4 h-4" />
                      再提案
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {proposals.map((artwork, index) => (
                      <motion.div
                        key={artwork.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Card className="group hover:shadow-lg transition-all border-2 hover:border-[#C3A36D] overflow-hidden">
                          <div className="relative aspect-square overflow-hidden">
                            <ImageWithFallback
                              src={artwork.image}
                              alt={artwork.title}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                            />
                            {/* ハートボタン */}
                            <Button
                              variant="ghost"
                              size="icon"
                              className={`absolute top-2 right-2 bg-white/90 hover:bg-white ${
                                savedCandidates.find(a => a.id === artwork.id)
                                  ? "text-red-500"
                                  : "text-gray-400"
                              }`}
                              onClick={() => {
                                if (savedCandidates.find(a => a.id === artwork.id)) {
                                  handleRemoveCandidate(artwork.id);
                                } else {
                                  handleSaveCandidate(artwork);
                                }
                              }}
                            >
                              <Heart
                                className={`w-5 h-5 ${
                                  savedCandidates.find(a => a.id === artwork.id) ? "fill-current" : ""
                                }`}
                              />
                            </Button>
                          </div>
                          <CardContent className="p-4">
                            <h3 className="text-lg mb-1">{artwork.title}</h3>
                            <p className="text-sm text-gray-600 mb-2">{artwork.artist}</p>
                            <div className="flex items-center justify-between mb-3">
                              <span className="text-[#C3A36D]">{artwork.price}</span>
                            </div>
                            <div className="flex flex-wrap gap-1 mb-3">
                              {artwork.tags.map(tag => (
                                <Badge key={tag} variant="secondary" className="text-xs">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                            <Button
                              className="w-full bg-[#C3A36D] hover:bg-[#B39560] text-white"
                              onClick={() => handleSelectArtwork(artwork)}
                            >
                              この作品を選ぶ
                            </Button>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* 保存した候補 */}
            {savedCandidates.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Heart className="w-5 h-5 text-red-500 fill-current" />
                      保存した候補 ({savedCandidates.length})
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
                      {savedCandidates.map((artwork) => (
                        <div key={artwork.id} className="relative group">
                          <div className="aspect-square rounded-lg overflow-hidden border-2 border-gray-200 hover:border-[#C3A36D] transition-colors">
                            <ImageWithFallback
                              src={artwork.image}
                              alt={artwork.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="absolute top-1 right-1 bg-white/90 hover:bg-white text-gray-600 hover:text-red-500"
                            onClick={() => handleRemoveCandidate(artwork.id)}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                          <p className="text-sm mt-2 truncate">{artwork.title}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* テイスト調整 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>テイストを調整</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <label className="text-sm">スタイル</label>
                      <span className="text-xs text-gray-500">
                        {styleSlider[0] < 40 ? "モダン" : styleSlider[0] > 60 ? "クラシック" : "ミックス"}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-gray-500 w-16">モダン</span>
                      <Slider
                        value={styleSlider}
                        onValueChange={setStyleSlider}
                        max={100}
                        step={1}
                        className="flex-1"
                      />
                      <span className="text-xs text-gray-500 w-16 text-right">クラシック</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <label className="text-sm">トーン</label>
                      <span className="text-xs text-gray-500">
                        {toneSlider[0] < 40 ? "明るい" : toneSlider[0] > 60 ? "落ち着いた" : "ミックス"}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-gray-500 w-16">明るい</span>
                      <Slider
                        value={toneSlider}
                        onValueChange={setToneSlider}
                        max={100}
                        step={1}
                        className="flex-1"
                      />
                      <span className="text-xs text-gray-500 w-16 text-right">落ち着いた</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm">リクエスト（任意）</label>
                    <Textarea
                      placeholder="例: もっと暖色系の作品を、抽象画を増やして、など"
                      value={customRequest}
                      onChange={(e) => setCustomRequest(e.target.value)}
                      rows={3}
                    />
                  </div>

                  <Button
                    className="w-full bg-gradient-to-r from-[#C3A36D] to-[#B39560] hover:opacity-90 text-white"
                    onClick={handleRefreshProposals}
                  >
                    <Wand2 className="w-4 h-4 mr-2" />
                    この条件で再提案
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}
