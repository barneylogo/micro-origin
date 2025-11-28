import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { Heart, X, Check, User, Mail, Lock, ShoppingBag, CreditCard, MapPin } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";

type FlowStep = "artwork-detail" | "signup-popup" | "confirmation" | "my-page";

export function FavoriteFlowDemo() {
  const [currentStep, setCurrentStep] = useState<FlowStep>("artwork-detail");
  const [showSignupPopup, setShowSignupPopup] = useState(false);
  const [favoritesCount, setFavoritesCount] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const mockArtwork = {
    id: "WRK-001",
    title: "静寂の風景",
    artist: "山田花子",
    price: "¥45,000",
    image: "https://images.unsplash.com/photo-1578301978162-7aae4d755744?w=800&q=80",
  };

  const mockFavorites = [
    {
      id: "WRK-001",
      title: "静寂の風景",
      artist: "山田花子",
      price: "¥45,000",
      image: "https://images.unsplash.com/photo-1578301978162-7aae4d755744?w=400&q=80",
    },
    {
      id: "WRK-002",
      title: "都会の夜",
      artist: "佐藤太郎",
      price: "¥38,000",
      image: "https://images.unsplash.com/photo-1549887534-1541e9326642?w=400&q=80",
    },
    {
      id: "WRK-003",
      title: "抽象的思考",
      artist: "鈴木美咲",
      price: "¥52,000",
      image: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=400&q=80",
    },
  ];

  const mockRecommendations = [
    {
      id: "WRK-004",
      title: "海の記憶",
      artist: "田中健",
      price: "¥41,000",
      image: "https://images.unsplash.com/photo-1579762715118-a6f1d4b934f1?w=400&q=80",
    },
    {
      id: "WRK-005",
      title: "森の詩",
      artist: "高橋愛",
      price: "¥47,000",
      image: "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=400&q=80",
    },
  ];

  const handleHeartClick = () => {
    if (currentStep === "artwork-detail" && favoritesCount === 0) {
      setShowSignupPopup(true);
    }
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSignupPopup(false);
    setFavoritesCount(1);
    setCurrentStep("confirmation");
  };

  const goToMyPage = () => {
    setFavoritesCount(3);
    setCurrentStep("my-page");
  };

  const resetFlow = () => {
    setCurrentStep("artwork-detail");
    setShowSignupPopup(false);
    setFavoritesCount(0);
    setFormData({ name: "", email: "", password: "" });
  };

  // Global Header Component
  const GlobalHeader = () => (
    <div className="border-b border-gray-200/50 bg-white sticky top-0 z-40">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-[#D4A574] to-[#8B7355] rounded"></div>
            <span className="tracking-tight">Micro Gallery Japan</span>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Heart Icon with Badge */}
            <button className="relative p-2 hover:bg-gray-50 rounded-full transition-colors">
              <Heart className={`w-6 h-6 ${favoritesCount > 0 ? 'fill-red-500 text-red-500' : 'text-gray-700'}`} />
              {favoritesCount > 0 && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center text-xs"
                >
                  {favoritesCount}
                </motion.div>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  // Screen A: Artwork Detail Page
  const ArtworkDetailScreen = () => (
    <div className="min-h-screen bg-white">
      <GlobalHeader />
      
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Image Section */}
          <div className="relative">
            <div className="aspect-square rounded-lg overflow-hidden bg-gray-100 relative group">
              <ImageWithFallback
                src={mockArtwork.image}
                alt={mockArtwork.title}
                className="w-full h-full object-cover"
              />
              
              {/* Heart Icon on Thumbnail */}
              <button
                onClick={handleHeartClick}
                className="absolute top-4 right-4 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
              >
                <Heart className="w-6 h-6 text-gray-700" />
              </button>
            </div>
          </div>

          {/* Details Section */}
          <div className="flex flex-col">
            <div className="mb-6">
              <h1 className="text-3xl text-[#222] mb-2">{mockArtwork.title}</h1>
              <p className="text-lg text-gray-600">{mockArtwork.artist}</p>
            </div>

            <div className="mb-8">
              <p className="text-2xl text-[#222]">{mockArtwork.price}</p>
              <p className="text-sm text-gray-500 mt-1">税込・送料無料</p>
            </div>

            <div className="space-y-4 mb-8">
              <div>
                <h3 className="text-sm text-gray-600 mb-2">サイズ</h3>
                <p className="text-[#222]">45.5 × 53.0 cm</p>
              </div>
              <div>
                <h3 className="text-sm text-gray-600 mb-2">技法</h3>
                <p className="text-[#222]">アクリル・キャンバス</p>
              </div>
              <div>
                <h3 className="text-sm text-gray-600 mb-2">制作年</h3>
                <p className="text-[#222]">2024</p>
              </div>
            </div>

            <div className="space-y-3 mt-auto">
              <Button className="w-full h-12 bg-[#222] hover:bg-[#333] text-white">
                購入する
              </Button>
              <Button
                onClick={handleHeartClick}
                variant="outline"
                className="w-full h-12 border-gray-300"
              >
                <Heart className="w-5 h-5 mr-2" />
                お気に入りに追加
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Flow Control */}
      <div className="fixed bottom-6 right-6 flex gap-3">
        <Button
          onClick={resetFlow}
          variant="outline"
          className="bg-white shadow-lg"
        >
          フローをリセット
        </Button>
      </div>
    </div>
  );

  // Popup: Signup Modal
  const SignupPopup = () => (
    <AnimatePresence>
      {showSignupPopup && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowSignupPopup(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md z-50"
          >
            <div className="bg-white rounded-xl shadow-2xl p-8 m-4 relative">
              {/* Close Button */}
              <button
                onClick={() => setShowSignupPopup(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Icon */}
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-red-50 to-pink-50 flex items-center justify-center">
                  <Heart className="w-8 h-8 text-red-500" />
                </div>
              </div>

              {/* Content */}
              <div className="text-center mb-6">
                <h2 className="text-2xl text-[#222] mb-2">サインアップしてお気に入りを保存</h2>
                <p className="text-sm text-gray-600">
                  作品をお気に入りに追加するにはアカウントが必要です
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSignup} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-sm text-gray-700">名前</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      id="name"
                      type="text"
                      placeholder="山田 太郎"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm text-gray-700">メールアドレス</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="example@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="text-sm text-gray-700">パスワード</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      id="password"
                      type="password"
                      placeholder="8文字以上"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      className="pl-10"
                      required
                      minLength={8}
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full h-12 bg-[#222] hover:bg-[#333] text-white mt-6"
                >
                  サインアップ
                </Button>
              </form>

              {/* Login Link */}
              <div className="mt-6 text-center">
                <p className="text-sm text-gray-600">
                  すでにアカウントをお持ちの方は
                  <button className="text-[#8B7355] hover:underline ml-1">
                    こちら
                  </button>
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );

  // Screen B: Confirmation Screen
  const ConfirmationScreen = () => (
    <div className="min-h-screen bg-white">
      <GlobalHeader />
      
      <div className="container mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-lg mx-auto text-center"
        >
          {/* Check Icon */}
          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-50 to-emerald-50 flex items-center justify-center">
              <Check className="w-10 h-10 text-green-500" />
            </div>
          </div>

          {/* Title */}
          <h1 className="text-3xl text-[#222] mb-4">お気に入りに追加しました！</h1>
          
          {/* Artwork Thumbnail */}
          <div className="mb-8 inline-block">
            <div className="w-48 h-48 rounded-lg overflow-hidden shadow-lg relative">
              <ImageWithFallback
                src={mockArtwork.image}
                alt={mockArtwork.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 right-3 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center">
                <Heart className="w-5 h-5 fill-red-500 text-red-500" />
              </div>
            </div>
            <p className="mt-3 text-[#222]">{mockArtwork.title}</p>
            <p className="text-sm text-gray-600">{mockArtwork.artist}</p>
          </div>

          {/* Button */}
          <Button
            onClick={goToMyPage}
            className="w-full max-w-sm h-12 bg-[#222] hover:bg-[#333] text-white mb-4"
          >
            お気に入りを見る
          </Button>

          {/* Back Link */}
          <button
            onClick={() => setCurrentStep("artwork-detail")}
            className="text-sm text-gray-600 hover:text-[#8B7355] hover:underline"
          >
            作品詳細に戻る
          </button>
        </motion.div>
      </div>
    </div>
  );

  // Screen C: My Page
  const MyPageScreen = () => (
    <div className="min-h-screen bg-gray-50">
      <GlobalHeader />
      
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Page Title */}
          <div className="mb-8">
            <h1 className="text-3xl text-[#222] mb-2">マイページ</h1>
            <p className="text-gray-600">アカウント情報とお気に入り作品</p>
          </div>

          <div className="grid lg:grid-cols-4 gap-6">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <Card className="p-6 space-y-4">
                <div className="flex items-center gap-3 pb-4 border-b border-gray-200">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#D4A574]/20 to-[#8B7355]/20 flex items-center justify-center">
                    <User className="w-6 h-6 text-[#8B7355]" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">ようこそ</p>
                    <p className="text-[#222]">{formData.name || "ユーザー"}</p>
                  </div>
                </div>

                <nav className="space-y-2">
                  <button className="w-full text-left px-4 py-3 rounded-lg bg-[#222] text-white">
                    <User className="w-4 h-4 inline mr-2" />
                    プロフィール
                  </button>
                  <button className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-100 text-gray-700">
                    <MapPin className="w-4 h-4 inline mr-2" />
                    郵送先
                  </button>
                  <button className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-100 text-gray-700">
                    <CreditCard className="w-4 h-4 inline mr-2" />
                    支払い方法
                  </button>
                  <button className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-100 text-gray-700">
                    <ShoppingBag className="w-4 h-4 inline mr-2" />
                    購入履歴
                  </button>
                </nav>
              </Card>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3 space-y-8">
              {/* Favorites Section */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl text-[#222]">お気に入りの作品</h2>
                  <Badge variant="secondary" className="text-sm">
                    {mockFavorites.length}件
                  </Badge>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {mockFavorites.map((artwork, index) => (
                    <motion.div
                      key={artwork.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card className="overflow-hidden hover:shadow-lg transition-shadow group cursor-pointer">
                        <div className="aspect-square relative">
                          <ImageWithFallback
                            src={artwork.image}
                            alt={artwork.title}
                            className="w-full h-full object-cover"
                          />
                          {/* Filled Heart Icon */}
                          <div className="absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center">
                            <Heart className="w-4 h-4 fill-red-500 text-red-500" />
                          </div>
                        </div>
                        <div className="p-3">
                          <p className="text-sm text-[#222] mb-1 truncate">{artwork.title}</p>
                          <p className="text-xs text-gray-600 mb-2 truncate">{artwork.artist}</p>
                          <p className="text-sm text-[#222]">{artwork.price}</p>
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Recommendations Section */}
              <div>
                <div className="mb-6">
                  <h2 className="text-2xl text-[#222] mb-2">あなたへのおすすめ</h2>
                  <p className="text-sm text-gray-600">AIがあなたの好みに合わせて厳選</p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {mockRecommendations.map((artwork, index) => (
                    <motion.div
                      key={artwork.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 + 0.3 }}
                    >
                      <Card className="overflow-hidden hover:shadow-lg transition-shadow group cursor-pointer">
                        <div className="aspect-square relative">
                          <ImageWithFallback
                            src={artwork.image}
                            alt={artwork.title}
                            className="w-full h-full object-cover"
                          />
                          {/* Empty Heart Icon for recommendations */}
                          <div className="absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <Heart className="w-4 h-4 text-gray-700" />
                          </div>
                        </div>
                        <div className="p-3">
                          <p className="text-sm text-[#222] mb-1 truncate">{artwork.title}</p>
                          <p className="text-xs text-gray-600 mb-2 truncate">{artwork.artist}</p>
                          <p className="text-sm text-[#222]">{artwork.price}</p>
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Flow Control */}
      <div className="fixed bottom-6 right-6">
        <Button
          onClick={resetFlow}
          variant="outline"
          className="bg-white shadow-lg"
        >
          フローをリセット
        </Button>
      </div>
    </div>
  );

  return (
    <>
      {currentStep === "artwork-detail" && <ArtworkDetailScreen />}
      {currentStep === "confirmation" && <ConfirmationScreen />}
      {currentStep === "my-page" && <MyPageScreen />}
      <SignupPopup />
    </>
  );
}