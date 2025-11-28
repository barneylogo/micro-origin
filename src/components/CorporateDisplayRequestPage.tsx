import { useState, useEffect } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { X, ArrowRight, CheckCircle2, Sparkles, Building2, MapPin, Info } from "lucide-react";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";

// モックデータ - 作品情報
const mockArtwork = {
  id: "artwork-301",
  title: "春の庭",
  artist: {
    name: "佐々木 翔",
  },
  price: 42000,
  image: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&h=600&fit=crop",
  size: {
    width: 72.7,
    height: 53.0,
    depth: 2.0,
  },
  technique: "油彩",
  year: 2024,
  tags: ["風景画", "明るい"]
};

// モックデータ - 法人のスペース一覧
const mockSpaces = [
  {
    id: 1,
    name: "1階エントランス",
    location: "東京本社",
    status: "available",
    currentArtwork: null
  },
  {
    id: 2,
    name: "会議室A",
    location: "東京本社",
    status: "occupied",
    currentArtwork: "Forest Light"
  },
  {
    id: 3,
    name: "受付",
    location: "東京本社",
    status: "available",
    currentArtwork: null
  },
  {
    id: 4,
    name: "2階ラウンジ",
    location: "東京本社",
    status: "available",
    currentArtwork: null
  }
];

export function CorporateDisplayRequestPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { artworkId } = useParams();
  
  // location.stateから作品データを取得（なければmockArtworkを使用）
  const artwork = location.state?.artwork || mockArtwork;
  // スペースIDとAI提案フラグをlocation.stateから取得
  const preSelectedSpaceId = location.state?.spaceId;
  const fromAI = location.state?.fromAI;

  // AI提案から来た場合でスペースが指定されている場合は、確認ステップから開始
  const [currentStep, setCurrentStep] = useState(2); // 確認ステップから開始
  const [selectedSpaceId, setSelectedSpaceId] = useState<string>("");

  const selectedSpace = mockSpaces.find(s => s.id.toString() === selectedSpaceId);
  
  // スペースIDが渡されている場合、自動選択
  useEffect(() => {
    if (preSelectedSpaceId && !selectedSpaceId) {
      setSelectedSpaceId(preSelectedSpaceId.toString());
    }
  }, [preSelectedSpaceId]);

  const onSubmitStep1 = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSpaceId) return;
    setCurrentStep(2);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const onSubmitStep2 = () => {
    // 展示申請処理をシミュレート
    setTimeout(() => {
      setCurrentStep(3);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 1000);
  };

  const handleClose = () => {
    navigate(-1);
  };

  const handleViewDashboard = () => {
    navigate("/corporate-dashboard");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FAFAFA] to-white">
      {/* ヘッダー */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200/50"
      >
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {currentStep < 3 && (
              <h1 className="text-base text-gray-900 tracking-wide">
                展示申請の確認
              </h1>
            )}
          </div>

          {currentStep < 3 && (
            <Button
              variant="ghost"
              size="icon"
              onClick={handleClose}
              className="rounded-full hover:bg-gray-100"
            >
              <X className="w-5 h-5" />
            </Button>
          )}
        </div>
      </motion.div>

      {/* メインコンテンツ */}
      <div className="pt-24 pb-16 px-6">
        <div className="container mx-auto max-w-5xl">
          <AnimatePresence mode="wait">
            {/* Step 1: スペース選択 */}
            {currentStep === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* 左側：作品情報 */}
                  <div className="lg:col-span-1">
                    <div className="sticky top-24">
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                      >
                        <Card className="overflow-hidden">
                          <div className="aspect-square bg-gray-100">
                            <ImageWithFallback
                              src={artwork.image}
                              alt={artwork.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <CardContent className="p-6">
                            <h2 className="text-2xl text-primary mb-2">{artwork.title}</h2>
                            <p className="text-sm text-gray-600 mb-4">{artwork.artist?.name || artwork.artist}</p>
                            
                            <div className="space-y-2 text-sm mb-4">
                              {artwork.size && (
                                <div className="flex justify-between">
                                  <span className="text-gray-500">サイズ</span>
                                  <span className="text-gray-900">
                                    {artwork.size.width} × {artwork.size.height} cm
                                  </span>
                                </div>
                              )}
                              {artwork.technique && (
                                <div className="flex justify-between">
                                  <span className="text-gray-500">技法</span>
                                  <span className="text-gray-900">{artwork.technique}</span>
                                </div>
                              )}
                              {artwork.year && (
                                <div className="flex justify-between">
                                  <span className="text-gray-500">制作年</span>
                                  <span className="text-gray-900">{artwork.year}年</span>
                                </div>
                              )}
                            </div>

                            {artwork.tags && artwork.tags.length > 0 && (
                              <div className="flex flex-wrap gap-2 mb-4">
                                {artwork.tags.map((tag: string) => (
                                  <Badge key={tag} variant="secondary" className="text-xs">
                                    {tag}
                                  </Badge>
                                ))}
                              </div>
                            )}

                            <Separator className="my-4" />
                            
                            <div className="text-center">
                              <p className="text-xs text-gray-500 mb-1">訪問者向け販売価格</p>
                              <p className="text-2xl text-accent">¥{(typeof artwork.price === 'string' ? parseInt(artwork.price.replace(/[^0-9]/g, '')) : artwork.price).toLocaleString()}</p>
                              <p className="text-xs text-green-600 mt-2">
                                作品が販売された場合、販売価格の10%があなたの収益になります
                              </p>
                            </div>
                          </CardContent>
                        </Card>

                        {/* 展示無料メッセージ */}
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.6, delay: 0.4 }}
                          className="mt-6 p-4 bg-green-50 border-2 border-green-200 rounded-lg"
                        >
                          <div className="flex items-start gap-2 mb-2">
                            <Info className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                            <p className="text-sm text-green-900">展示は完全無料</p>
                          </div>
                          <p className="text-xs text-green-700 leading-relaxed pl-7">
                            展示にかかる費用は一切ありません。表示価格は訪問者が作品を購入する際の販売価格です。作品が売れた場合のみ、売上の10％が収益として還元されます。
                          </p>
                        </motion.div>
                      </motion.div>
                    </div>
                  </div>

                  {/* 右側：スペース選択 */}
                  <div className="lg:col-span-2">
                    <form onSubmit={onSubmitStep1} className="space-y-6">
                      {/* スペース選択 */}
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                      >
                        <Card>
                          <CardContent className="p-6">
                            <div className="flex items-center gap-2 mb-4">
                              <MapPin className="w-5 h-5 text-accent" />
                              <h3 className="text-lg text-primary">展示スペースを選択</h3>
                            </div>

                            <div className="space-y-3">
                              {mockSpaces.map((space) => (
                                <div
                                  key={space.id}
                                  onClick={() => space.status === "available" && setSelectedSpaceId(space.id.toString())}
                                  className={`p-4 border-2 rounded-lg transition-all cursor-pointer ${
                                    selectedSpaceId === space.id.toString()
                                      ? "border-accent bg-accent/5"
                                      : space.status === "available"
                                      ? "border-gray-200 hover:border-accent/50 hover:bg-gray-50"
                                      : "border-gray-200 bg-gray-50 cursor-not-allowed opacity-60"
                                  }`}
                                >
                                  <div className="flex items-start justify-between">
                                    <div className="flex-grow">
                                      <div className="flex items-center gap-2 mb-1">
                                        <h4 className="text-base text-primary">{space.name}</h4>
                                        {space.status === "available" ? (
                                          <Badge className="bg-green-100 text-green-700 border-green-200">
                                            利用可能
                                          </Badge>
                                        ) : (
                                          <Badge variant="secondary">展示中</Badge>
                                        )}
                                      </div>
                                      <p className="text-sm text-gray-600 flex items-center gap-1">
                                        <Building2 className="w-3 h-3" />
                                        {space.location}
                                      </p>
                                      {space.currentArtwork && (
                                        <p className="text-xs text-gray-500 mt-1">
                                          現在の作品: {space.currentArtwork}
                                        </p>
                                      )}
                                    </div>
                                    {selectedSpaceId === space.id.toString() && (
                                      <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
                                    )}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>

                      {/* 次へボタン */}
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.5 }}
                        className="flex justify-end"
                      >
                        <Button
                          type="submit"
                          size="lg"
                          className="bg-primary hover:bg-primary/90 min-w-[200px]"
                          disabled={!selectedSpaceId}
                        >
                          確認画面へ
                          <ArrowRight className="w-5 h-5 ml-2" />
                        </Button>
                      </motion.div>
                    </form>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 2: 確認 */}
            {currentStep === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
              >
                <div className="max-w-3xl mx-auto space-y-6">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                  >
                    <h2 className="text-2xl text-primary mb-2">展示申請内容の確認</h2>
                    <p className="text-sm text-gray-600">
                      以下の内容で展示を申請します。内容をご確認ください。
                    </p>
                  </motion.div>

                  {/* 作品情報 */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                  >
                    <Card>
                      <CardContent className="p-6">
                        <h3 className="text-base text-primary mb-4 flex items-center gap-2">
                          <Sparkles className="w-5 h-5 text-accent" />
                          展示作品
                        </h3>
                        <div className="flex gap-4">
                          <div className="w-32 h-32 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100">
                            <ImageWithFallback
                              src={artwork.image}
                              alt={artwork.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-grow">
                            <h4 className="text-lg text-primary mb-1">{artwork.title}</h4>
                            <p className="text-sm text-gray-600 mb-3">{artwork.artist?.name || artwork.artist}</p>
                            <div className="grid grid-cols-2 gap-2 text-sm">
                              {artwork.size && (
                                <div>
                                  <span className="text-gray-500">サイズ:</span>{" "}
                                  <span className="text-gray-900">
                                    {artwork.size.width} × {artwork.size.height} cm
                                  </span>
                                </div>
                              )}
                              {artwork.technique && (
                                <div>
                                  <span className="text-gray-500">技法:</span>{" "}
                                  <span className="text-gray-900">{artwork.technique}</span>
                                </div>
                              )}
                              <div>
                                <span className="text-gray-500">販売価格:</span>{" "}
                                <span className="text-accent">¥{(typeof artwork.price === 'string' ? parseInt(artwork.price.replace(/[^0-9]/g, '')) : artwork.price).toLocaleString()}</span>
                              </div>
                              <div>
                                <span className="text-gray-500">あなたの収益（販売時）:</span>{" "}
                                <span className="text-green-600">
                                  ¥{((typeof artwork.price === 'string' ? parseInt(artwork.price.replace(/[^0-9]/g, '')) : artwork.price) * 0.1).toLocaleString()}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>

                  {/* 展示スペース情報 */}
                  {selectedSpace && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                    >
                      <Card>
                        <CardContent className="p-6">
                          <h3 className="text-base text-primary mb-4 flex items-center gap-2">
                            <MapPin className="w-5 h-5 text-accent" />
                            展示スペース
                          </h3>
                          <div className="space-y-2">
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">スペース名</span>
                              <span className="text-sm text-gray-900">{selectedSpace.name}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">場所</span>
                              <span className="text-sm text-gray-900">{selectedSpace.location}</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  )}

                  {/* 契約条件 */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                  >
                    <Card className="border-green-200 bg-green-50">
                      <CardContent className="p-6">
                        <h3 className="text-base text-primary mb-3">展示契約について</h3>
                        <ul className="space-y-2 text-sm text-gray-700">
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                            <span>展示は完全無料。作品が売れた場合のみ販売価格の10%があなたの収益になります</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                            <span>展示中の作品は弊社保険でカバーされております</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                            <span>QRコード付きプレートを設置し、オンラインでの販売促進を行います</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                            <span>展示期間中でも、いつでも作品の交換が可能です</span>
                          </li>
                        </ul>
                      </CardContent>
                    </Card>
                  </motion.div>

                  {/* ボタン */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                  >
                    <Button
                      size="lg"
                      onClick={onSubmitStep2}
                      className="w-full bg-primary hover:bg-primary/90"
                    >
                      この内容で申請する
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </motion.div>
                </div>
              </motion.div>
            )}

            {/* Step 3: 完了 */}
            {currentStep === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="max-w-2xl mx-auto text-center py-12"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                  className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center shadow-lg"
                >
                  <CheckCircle2 className="w-12 h-12 text-white" />
                </motion.div>

                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  className="text-3xl text-primary mb-4"
                >
                  展示申請が完了しました
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                  className="text-base text-gray-600 mb-8 leading-relaxed"
                >
                  「{mockArtwork.title}」の展示申請を受け付けました。<br />
                  MGJチームよりアーティストへ連絡し、作品の発送手続きを進めます。<br />
                  展示に必要な資材とマニュアルをお送りしますので、<br />
                  到着後、マニュアルに沿って展示をお願いいたします。
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                  className="bg-accent/10 border border-accent/30 rounded-lg p-6 mb-8"
                >
                  <div className="flex items-start gap-3 mb-4">
                    <Sparkles className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                    <div className="text-left">
                      <h3 className="text-base text-primary mb-2">次のステップ</h3>
                      <ul className="space-y-2 text-sm text-gray-700">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                          <span>MGJチームからアーティストへ連絡</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                          <span>MGJから梱包資材を送付</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                          <span>アーティストから作品が直接御社へ配送</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                          <span>MGJからQRコード、壁掛けフック、展示マニュアルを送付</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                          <span>マニュアルに沿って展示</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                          <span>ダッシュボードで閲覧数・売上を確認</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.6 }}
                  className="flex flex-col sm:flex-row gap-4 justify-center"
                >
                  <Button
                    size="lg"
                    onClick={handleViewDashboard}
                    className="bg-primary hover:bg-primary/90 min-w-[200px]"
                  >
                    ダッシュボードへ
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => navigate("/corporate-spaces")}
                    className="min-w-[200px]"
                  >
                    他の作品を見る
                  </Button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}