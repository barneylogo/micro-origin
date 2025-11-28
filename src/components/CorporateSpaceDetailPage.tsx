import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { useAuth } from "../contexts/AuthContext";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "./ui/alert-dialog";
import { ArtworkAreaSelectionDialog } from "./ArtworkAreaSelectionDialog";
import { toast } from "sonner@2.0.3";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts";
import {
  Building2,
  TrendingUp,
  Eye,
  ShoppingCart,
  MapPin,
  Calendar,
  Sparkles,
  ChevronRight,
  Edit,
  RefreshCw,
  Package,
  AlertCircle,
  Bell,
  Users,
  Home,
  Image as ImageIcon,
  ArrowLeft,
  ExternalLink,
  CheckCircle,
  BarChart3,
  Clock,
  Wallet,
  Plus,
  LifeBuoy,
  Trash2,
  Settings,
  ChevronLeft,
  Image,
  Frame,
  Heart,
  X
} from "lucide-react";
import { Link, useNavigate, useParams, useLocation } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "./ui/breadcrumb";

// モックデータ
const MOCK_SPACES_DATA: Record<string, any> = {
  "1": {
    id: "1",
    name: "1階エントランス",
    location: "東京本社 1F",
    address: "東京都渋谷区〇〇 1-2-3",
    registeredDate: "2024年7月15日",
    lastUpdated: "2024年12月20日",
    artworksCount: 1,
    wallSize: "3m × 2m",
    lighting: "自然光＋LED照明",
    type: "ロビー",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200",
    images: ["https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200"],
    totalRevenue: 95000,
    totalSales: 6
  },
  "2": {
    id: "2",
    name: "会議室A",
    location: "東京本社 3F",
    address: "東京都渋谷区〇〇 1-2-3",
    registeredDate: "2024年9月1日",
    lastUpdated: "2024年12月20日",
    artworksCount: 0,
    wallSize: "2m × 1.5m",
    lighting: "LED照明",
    type: "会議室",
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200",
    images: ["https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200"],
    totalRevenue: 0,
    totalSales: 0
  }
};

const MOCK_CURRENT_ARTWORKS: Record<string, any> = {
  "1": {
    id: 1,
    title: "青の記憶",
    artist: "山田 花子",
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400",
    price: "¥42,000",
    startDate: "2024年10月1日",
    days: 82,
    views: 124,
    ctr: 28.2,
    conversion: 4.8,
    status: "展示中"
  }
  // スペース2には作品がない
};

const revenueData = [
  { month: "7月", revenue: 15000, sales: 1 },
  { month: "8月", revenue: 22000, sales: 2 },
  { month: "9月", revenue: 12000, sales: 1 },
  { month: "10月", revenue: 28000, sales: 2 },
  { month: "11月", revenue: 38000, sales: 3 },
  { month: "12月", revenue: 45000, sales: 4 }
];

const trendData = [
  { week: "W1", views: 28, clicks: 8, sales: 1 },
  { week: "W2", views: 42, clicks: 12, sales: 1 },
  { week: "W3", views: 58, clicks: 16, sales: 2 },
  { week: "W4", views: 72, clicks: 20, sales: 3 }
];

const recommendedArtworks = [
  {
    id: 101,
    title: "静寂の湖畔",
    artist: "田中 一郎",
    image: "https://images.unsplash.com/photo-1533158326339-7f3cf2404354?w=400",
    price: "¥45,000",
    reason: "エントランスの明るい雰囲気に合う自然風景画です",
    tags: ["風景画", "落ち着いた"]
  },
  {
    id: 102,
    title: "抽象の調和",
    artist: "高橋 由美",
    image: "https://images.unsplash.com/photo-1549887534-1541e9326642?w=400",
    price: "¥52,000",
    reason: "モダンな空間を引き立てる抽象アート",
    tags: ["抽象画", "モダン"]
  },
  {
    id: 103,
    title: "朝の光",
    artist: "中村 健",
    image: "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=400",
    price: "¥48,000",
    reason: "来訪者に爽やかな印象を与えます",
    tags: ["明るい", "風景画"]
  }
];

const exhibitionHistory = [
  {
    id: 1,
    title: "春の庭",
    artist: "佐々木 翔",
    image: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=400",
    period: "2024年4月1日 - 2024年6月30日",
    sold: true,
    revenue: 28000
  },
  {
    id: 2,
    title: "赤い景",
    artist: "小林 麗子",
    image: "https://images.unsplash.com/photo-1533158628620-7e35717d36e8?w=400",
    period: "2024年1月10日 - 2024年3月31日",
    sold: false,
    revenue: 0
  }
];

const notifications = [
  {
    id: 1,
    type: "sale",
    message: "「都市の夕暮れ」（鈴木 美咲）が販売されました",
    time: "2時間前",
    icon: "🎉"
  },
  {
    id: 2,
    type: "reminder",
    message: "「青の記憶」の展示から90日が経過しました。次の作品を選びましょう",
    time: "1日前",
    icon: "🕓"
  },
  {
    id: 3,
    type: "recommendation",
    message: "AIが新しいおすすめを4点追加しました",
    time: "2日前",
    icon: "🖼️"
  }
];

export function CorporateSpaceDetailPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { spaceId } = useParams();
  const { currentUser } = useAuth(); // 追加
  const [timePeriod, setTimePeriod] = useState("month");
  const historyRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  // スペースデータのstate - 初期値を設定
  const [spaceData, setSpaceData] = useState<any>(MOCK_SPACES_DATA["1"]);
  const [currentArtwork, setCurrentArtwork] = useState<any>(MOCK_CURRENT_ARTWORKS["1"]);
  
  // スペース編集用のstate
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editedSpace, setEditedSpace] = useState<any>(MOCK_SPACES_DATA["1"]);
  
  // スペース削除用のstate
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  
  // 画像ギャラリー用のstate
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  
  // 作品配置エリアのstate
  const [artworkPlacementArea, setArtworkPlacementArea] = useState<{
    x: number;
    y: number;
    width: number;
    height: number;
  } | null>(null);
  const [areaSelectionDialogOpen, setAreaSelectionDialogOpen] = useState(false);
  
  // エリア指定直後かどうかのstate（導線強化用）
  const [isAreaJustSaved, setIsAreaJustSaved] = useState(false);

  // spaceIdに基づいてスペースデータを読み込む
  useEffect(() => {
    let space = null;
    let artwork = null;
    
    // まずlocation.stateから取得（CorporateSpacesPageから遷移した場合）
    if (location.state?.space) {
      const stateSpace = location.state.space;
      space = {
        id: stateSpace.id,
        name: stateSpace.name,
        location: stateSpace.location,
        address: stateSpace.location,
        registeredDate: stateSpace.registeredAt ? new Date(stateSpace.registeredAt).toLocaleDateString('ja-JP') : "",
        lastUpdated: new Date().toLocaleDateString('ja-JP'),
        artworksCount: stateSpace.currentArtwork ? 1 : 0,
        wallSize: "未設定",
        lighting: "未設定",
        type: stateSpace.subType || stateSpace.facilityType || "未設定",
        image: stateSpace.image || stateSpace.images?.[0] || "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200",
        images: stateSpace.images || (stateSpace.image ? [stateSpace.image] : ["https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200"]),
        totalRevenue: typeof stateSpace.totalRevenue === 'string' 
          ? parseInt(stateSpace.totalRevenue.replace(/[^0-9]/g, '')) 
          : (stateSpace.totalRevenue || 0),
        totalSales: stateSpace.totalSales || 0
      };
      
      if (stateSpace.currentArtwork) {
        artwork = {
          id: stateSpace.currentArtwork.id,
          title: stateSpace.currentArtwork.title,
          artist: stateSpace.currentArtwork.artist,
          image: stateSpace.currentArtwork.image,
          price: stateSpace.currentArtwork.price,
          startDate: stateSpace.currentArtwork.displayedSince,
          days: Math.floor((new Date().getTime() - new Date(stateSpace.currentArtwork.displayedSince).getTime()) / (1000 * 60 * 60 * 24)),
          views: stateSpace.currentArtwork.views || 0,
          ctr: 0,
          conversion: 0,
          status: "展示中"
        };
      }
    }
    
    // location.stateにない場合、モックデータから検索
    if (!space) {
      space = MOCK_SPACES_DATA[spaceId || "1"];
      artwork = MOCK_CURRENT_ARTWORKS[spaceId || "1"] || null;
    }
    
    // モックデータにない場合、localStorageから検索
    if (!space) {
      const savedSpaces = JSON.parse(localStorage.getItem("mgj_registered_spaces") || "[]");
      const foundSpace = savedSpaces.find((s: any) => s.id === spaceId);
      
      if (foundSpace) {
        space = {
          id: foundSpace.id,
          name: foundSpace.name || "未設定",
          location: foundSpace.location || "未設定",
          address: foundSpace.address || "",
          registeredDate: foundSpace.registeredAt ? new Date(foundSpace.registeredAt).toLocaleDateString('ja-JP') : "",
          lastUpdated: new Date().toLocaleDateString('ja-JP'),
          artworksCount: 0,
          wallSize: foundSpace.wallSize || "未設定",
          lighting: foundSpace.lighting || "未設定",
          type: foundSpace.subType || foundSpace.facilityType || "未設定",
          image: foundSpace.image || foundSpace.images?.[0] || "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200",
          images: foundSpace.images || (foundSpace.image ? [foundSpace.image] : ["https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200"]),
          totalRevenue: 0,
          totalSales: 0
        };
      }
    }
    
    // データが見つからない場合の処理
    if (!space) {
      // デフォルトのスペースデータを使用
      space = MOCK_SPACES_DATA["1"];
      artwork = MOCK_CURRENT_ARTWORKS["1"] || null;
    }
    
    setSpaceData(space);
    setCurrentArtwork(artwork);
    setEditedSpace(space);
  }, [spaceId, currentUser]);

  const scrollToHistory = () => {
    historyRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleAIProposal = () => {
    // エリアが指定されているかチェック
    if (!artworkPlacementArea) {
      toast.error("作品を飾る位置を指定してください");
      setAreaSelectionDialogOpen(true);
      return;
    }

    // React Routerでページ遷移（同じタブ内）
    const params = new URLSearchParams({
      spaceName: spaceData.name,
      spaceImage: spaceData.images?.[selectedImageIndex] || spaceData.image || '',
      areaX: artworkPlacementArea.x.toString(),
      areaY: artworkPlacementArea.y.toString(),
      areaWidth: artworkPlacementArea.width.toString(),
      areaHeight: artworkPlacementArea.height.toString(),
      spaceId: spaceData.id
    });
    
    // 同じタブで遷移（戻るボタンで戻れる）
    navigate(`/ai-artwork-preview?${params.toString()}`);
  };

  const handleAreaSave = (area: { x: number; y: number; width: number; height: number }) => {
    setArtworkPlacementArea(area);
    toast.success("作品配置エリアを設定しました", {
      description: "次はAIに作品を提案させましょう！",
      duration: 5000,
    });
    setIsAreaJustSaved(true);
    
    // 5秒後にハイライトを解除
    setTimeout(() => {
      setIsAreaJustSaved(false);
    }, 8000);
  };

  const handleEditSpace = () => {
    setEditedSpace(spaceData);
    setEditDialogOpen(true);
  };

  const handleSaveEdit = () => {
    // TODO: APIにスペース情報を保存
    console.log("Saving space data:", editedSpace);
    setSpaceData(editedSpace);
    toast.success("スペース情報を更新しました");
    setEditDialogOpen(false);
  };

  const handleDeleteSpace = () => {
    // TODO: APIでスペースを削除
    console.log("Deleting space:", spaceId);
    toast.success("スペースを削除しました");
    setDeleteDialogOpen(false);
    // ダッシュボードに戻る
    navigate("/corporate-dashboard");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* カスタムヘッダー */}
      <div className="bg-white border-b pt-16">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between py-2">
            {/* ロゴ */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Building2 className="w-4 h-4 text-white" />
              </div>
              <div>
                <h1 className="text-sm text-primary">スペース管理</h1>
              </div>
            </div>

            {/* プロフィール */}
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100 transition-colors">
                <div className="text-right hidden sm:block">
                  <p className="text-sm">株式会社サンプル</p>
                  <p className="text-xs text-gray-500">オフィス・施設管理</p>
                </div>
                <Avatar>
                  <AvatarFallback className="bg-primary text-white">株</AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>アカウント</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => navigate("/corporate-dashboard")}>
                  ダッシュボードに戻る
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* パンくずリスト */}
          <div className="pb-2">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link to="/corporate-dashboard">ダッシュボード</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link to="/corporate-dashboard">スペース管理</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>{spaceData.name}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </div>
      </div>

      {/* メインコンテンツ */}
      <div className="container mx-auto px-6 py-4">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* メインエリア */}
          <div className="lg:col-span-3 space-y-6">
            {/* セクション①：スペース情報（登録した写真） */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Card>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Home className="w-6 h-6 text-primary" />
                        {spaceData.name}
                      </CardTitle>
                      <CardDescription>{spaceData.type} • {spaceData.location}</CardDescription>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleEditSpace}
                        className="gap-2"
                      >
                        <Edit className="w-4 h-4" />
                        編集
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setDeleteDialogOpen(true)}
                        className="gap-2 text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                        削除
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* スペース写真ギャラリー */}
                  {spaceData.images && spaceData.images.length > 1 ? (
                    <div className="space-y-3">
                      {/* メイン画像 */}
                      <div className="relative aspect-video overflow-hidden rounded-xl bg-gray-100 group">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={selectedImageIndex}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="w-full h-full"
                          >
                            <ImageWithFallback
                              src={spaceData.images[selectedImageIndex]}
                              alt={`${spaceData.name} - ${selectedImageIndex + 1}`}
                              className="w-full h-full object-cover"
                            />
                          </motion.div>
                        </AnimatePresence>
                        
                        {/* 作品配置エリアの表示 */}
                        {artworkPlacementArea && (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="absolute border-4 border-accent border-dashed bg-accent/10 backdrop-blur-sm"
                            style={{
                              left: `${artworkPlacementArea.x}%`,
                              top: `${artworkPlacementArea.y}%`,
                              width: `${artworkPlacementArea.width}%`,
                              height: `${artworkPlacementArea.height}%`,
                            }}
                          >
                            <div className="absolute -top-8 left-0 bg-accent text-white px-3 py-1 rounded-md text-xs shadow-lg whitespace-nowrap">
                              <Frame className="w-3 h-3 inline mr-1" />
                              作品配置エリア
                            </div>
                          </motion.div>
                        )}
                        
                        {/* 画カウンター */}
                        <div className="absolute bottom-4 right-4 bg-black/70 text-white px-3 py-1.5 rounded-full text-sm backdrop-blur-sm flex items-center gap-1.5">
                          <Image className="w-3.5 h-3.5" />
                          {selectedImageIndex + 1} / {spaceData.images.length}
                        </div>

                        {/* 作品エリア指定ボタン */}
                        <Button
                          onClick={() => setAreaSelectionDialogOpen(true)}
                          className="absolute bottom-4 left-4 bg-white/90 hover:bg-white text-gray-800 backdrop-blur-sm shadow-lg gap-2"
                          size="sm"
                        >
                          <Frame className="w-4 h-4" />
                          {artworkPlacementArea ? "配置エリアを変更" : "作品を展示するエリアを指定"}
                        </Button>
                        
                        {/* ナビゲーションボタン */}
                        {spaceData.images.length > 1 && (
                          <>
                            {selectedImageIndex > 0 && (
                              <button
                                onClick={() => setSelectedImageIndex(selectedImageIndex - 1)}
                                className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-2 rounded-full shadow-lg transition-all opacity-0 group-hover:opacity-100"
                              >
                                <ChevronLeft className="w-5 h-5" />
                              </button>
                            )}
                            {selectedImageIndex < spaceData.images.length - 1 && (
                              <button
                                onClick={() => setSelectedImageIndex(selectedImageIndex + 1)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-2 rounded-full shadow-lg transition-all opacity-0 group-hover:opacity-100"
                              >
                                <ChevronRight className="w-5 h-5" />
                              </button>
                            )}
                          </>
                        )}
                      </div>
                      
                      {/* サムネイルギャラリー */}
                      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
                        {spaceData.images.map((img: string, index: number) => (
                          <motion.button
                            key={index}
                            onClick={() => setSelectedImageIndex(index)}
                            className={`relative flex-shrink-0 w-24 h-16 overflow-hidden rounded-lg transition-all ${
                              selectedImageIndex === index
                                ? 'ring-3 ring-primary ring-offset-2 scale-105'
                                : 'ring-2 ring-gray-200 hover:ring-primary/50 opacity-70 hover:opacity-100'
                            }`}
                            whileHover={{ scale: selectedImageIndex === index ? 1.05 : 1.02 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            <ImageWithFallback
                              src={img}
                              alt={`${spaceData.name} サムネイル ${index + 1}`}
                              className="w-full h-full object-cover"
                            />
                            {selectedImageIndex === index && (
                              <motion.div
                                layoutId="selected-indicator"
                                className="absolute inset-0 border-2 border-primary rounded-lg"
                                initial={false}
                                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                              />
                            )}
                          </motion.button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="relative aspect-video overflow-hidden rounded-xl bg-gray-100 group">
                      <ImageWithFallback
                        src={spaceData.image}
                        alt={spaceData.name}
                        className="w-full h-full object-cover"
                      />
                      
                      {/* 作品配置エリアの表示 */}
                      {artworkPlacementArea && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="absolute border-4 border-accent border-dashed bg-accent/10 backdrop-blur-sm"
                          style={{
                            left: `${artworkPlacementArea.x}%`,
                            top: `${artworkPlacementArea.y}%`,
                            width: `${artworkPlacementArea.width}%`,
                            height: `${artworkPlacementArea.height}%`,
                          }}
                        >
                          <div className="absolute -top-8 left-0 bg-accent text-white px-3 py-1 rounded-md text-xs shadow-lg whitespace-nowrap">
                            <Frame className="w-3 h-3 inline mr-1" />
                            作品配置エリア
                          </div>
                        </motion.div>
                      )}
                      
                      {/* 作品エリア指定ボタン */}
                      <Button
                        onClick={() => setAreaSelectionDialogOpen(true)}
                        className="absolute bottom-4 left-4 bg-white/90 hover:bg-white text-gray-800 backdrop-blur-sm shadow-lg gap-2"
                        size="sm"
                      >
                        <Frame className="w-4 h-4" />
                        {artworkPlacementArea ? "配置エリアを変更" : "作品を展示するエリアを指定"}
                      </Button>
                    </div>
                  )}
                  
                  {/* スペース詳細情報 */}
                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <p className="text-xs text-gray-500 mb-1">登録日</p>
                      <p className="text-sm text-gray-700">{spaceData.registeredDate}</p>
                    </div>
                    <div className="p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                      <p className="text-xs text-gray-500 mb-1">累計売上</p>
                      <p className="text-base text-green-700">¥{spaceData.totalRevenue.toLocaleString()}</p>
                    </div>
                  </div>

                  {/* AIに作品を提案させるボタン（上部に配置） */}
                  <div className="pt-4 relative">
                    {/* 次のステップバッジ（エリア指定直後に表示） */}
                    <AnimatePresence>
                      {isAreaJustSaved && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="absolute -top-2 left-1/2 -translate-x-1/2 z-10"
                        >
                          <Badge className="bg-accent text-white border-0 shadow-lg px-3 py-1 animate-bounce">
                            👇 次のステップ
                          </Badge>
                        </motion.div>
                      )}
                    </AnimatePresence>
                    
                    <motion.div
                      animate={isAreaJustSaved ? {
                        scale: [1, 1.05, 1],
                        boxShadow: [
                          "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                          "0 20px 25px -5px rgba(217, 119, 6, 0.3)",
                          "0 10px 15px -3px rgba(0, 0, 0, 0.1)"
                        ]
                      } : {}}
                      transition={{
                        duration: 2,
                        repeat: isAreaJustSaved ? Infinity : 0,
                        repeatType: "loop"
                      }}
                    >
                      <Button 
                        className={`w-full bg-gradient-to-r from-accent to-purple-500 hover:from-accent/90 hover:to-purple-600 text-white h-12 shadow-lg hover:shadow-xl transition-all ${
                          isAreaJustSaved ? 'ring-4 ring-accent/50 ring-offset-2' : ''
                        }`}
                        onClick={handleAIProposal}
                      >
                        <Sparkles className="w-5 h-5 mr-2" />
                        AIに作品を提案させる
                      </Button>
                    </motion.div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* セクション②：現在展示中の作品 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>展示中の作品</CardTitle>
                      <CardDescription>品のパフォーマンスデータ</CardDescription>
                    </div>
                    <Button variant="outline" size="sm" onClick={scrollToHistory}>
                      展示履歴を見る
                      <ExternalLink className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {currentArtwork ? (
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                      className="flex gap-4 p-4 rounded-lg border hover:shadow-lg transition-all"
                    >
                      <div className="w-32 h-32 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100">
                        <ImageWithFallback
                          src={currentArtwork.image}
                          alt={currentArtwork.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-grow">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="text-lg text-primary mb-1">{currentArtwork.title}</h3>
                            <p className="text-sm text-gray-600 flex items-center gap-2 mb-1">
                              <Users className="w-3 h-3" />
                              {currentArtwork.artist}
                            </p>
                            <p className="text-xs text-gray-500">
                              展示開始：{currentArtwork.startDate} （{currentArtwork.days}日経過）
                            </p>
                            <p className="text-sm text-accent mt-1">{currentArtwork.price}</p>
                          </div>
                          <Badge className="bg-green-100 text-green-700 border-green-200">
                            {currentArtwork.status}
                          </Badge>
                        </div>
                        <div className="flex justify-center">
                          <div className="text-center p-3 bg-blue-50 rounded-lg min-w-[120px]">
                            <div className="flex items-center justify-center gap-1 text-blue-600 mb-1">
                              <Eye className="w-4 h-4" />
                              <span className="text-xs">QR閲覧数</span>
                            </div>
                            <p className="text-2xl text-blue-700">{currentArtwork.views}</p>
                          </div>
                        </div>
                        <div className="mt-3">
                          <Button 
                            size="sm" 
                            className="w-full bg-gradient-to-r from-accent to-purple-500 hover:from-accent/90 hover:to-purple-600 text-white"
                            onClick={handleAIProposal}
                          >
                            <Sparkles className="w-4 h-4 mr-2" />
                            AIに別の作品を提案させる
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <div className="p-8 text-center border-2 border-dashed rounded-lg bg-gray-50">
                      <ImageIcon className="w-12 h-12 mx-auto text-gray-400 mb-3" />
                      <p className="text-gray-600 mb-4">現在展示中の作品はありません</p>
                      <Button 
                        className="bg-gradient-to-r from-accent to-purple-500 hover:from-accent/90 hover:to-purple-600 text-white"
                        onClick={handleAIProposal}
                      >
                        <Sparkles className="w-4 h-4 mr-2" />
                        AIに作品を提案させる
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* セクション③：閲覧データとトレンド分析 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>閲覧データとトレンド分析</CardTitle>
                      <CardDescription>スペース単位のパフォーマンス</CardDescription>
                    </div>
                    <Select value={timePeriod} onValueChange={setTimePeriod}>
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="week">週次</SelectItem>
                        <SelectItem value="month">月次</SelectItem>
                        <SelectItem value="quarter">四半期</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={trendData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="week" stroke="#888" />
                      <YAxis stroke="#888" />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'white', 
                          border: '1px solid #e5e7eb',
                          borderRadius: '8px'
                        }}
                      />
                      <Legend />
                      <Line 
                        type="monotone" 
                        dataKey="views" 
                        stroke="#3b82f6" 
                        strokeWidth={3}
                        name="QR閲覧数"
                        dot={{ r: 5 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>

                  <div className="mt-6 p-4 bg-accent/5 border border-accent/20 rounded-lg">
                    <div className="flex items-start gap-2">
                      <Sparkles className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-gray-700">
                        <span className="text-accent">AIによる分析：</span> この1ヶ月で閲覧数が最も伸びたのは「青の記憶」です。エントランスの明るさが作品の色彩を引き立てています。
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* セクション④：展示履歴 */}
            <motion.div
              ref={historyRef}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>展示履歴</CardTitle>
                  <CardDescription>過去の展示・販売データ</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {exhibitionHistory.map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 1.0 + index * 0.1 }}
                      className="flex items-center gap-4 p-4 border rounded-lg hover:shadow-md transition-all"
                    >
                      <div className="w-20 h-20 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                        <ImageWithFallback
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-grow">
                        <h3 className="text-lg text-primary mb-1">{item.title}</h3>
                        <p className="text-sm text-gray-600 mb-1">{item.artist}</p>
                        <p className="text-xs text-gray-500">{item.period}</p>
                      </div>
                      <div className="text-right">
                        {item.sold ? (
                          <>
                            <Badge className="bg-blue-100 text-blue-700 border-blue-200 mb-2">
                              買売済
                            </Badge>
                            <p className="text-sm text-accent">¥{item.revenue.toLocaleString()}</p>
                          </>
                        ) : (
                          <>
                            <Badge variant="outline" className="mb-2">展示のみ</Badge>
                            <Button variant="ghost" size="sm" className="block ml-auto">
                              <RefreshCw className="w-4 h-4 mr-2" />
                              再展示する
                            </Button>
                          </>
                        )}
                      </div>
                    </motion.div>
                  ))}
                  <Button variant="outline" className="w-full">
                    すべての履歴を表示
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            {/* セクション⑤：管理アクションエリア */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>管理アクション</CardTitle>
                  <CardDescription>スペースに関する操作</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Button 
                      variant="outline" 
                      className="h-auto py-4 flex-col gap-2"
                      onClick={() => navigate(`/artwork-return-request/${spaceId}`)}
                    >
                      <RefreshCw className="w-6 h-6" />
                      <span className="text-sm">作品の返却を申請</span>
                    </Button>
                    <Button 
                      variant="outline" 
                      className="h-auto py-4 flex-col gap-2"
                      onClick={() => navigate(`/delivery-status/${spaceId}`)}
                    >
                      <Package className="w-6 h-6" />
                      <span className="text-sm">配送状況を確認</span>
                    </Button>
                    <Button 
                      variant="outline" 
                      className="h-auto py-4 flex-col gap-2"
                      onClick={() => navigate(`/artwork-issue-report/${spaceId}`)}
                    >
                      <AlertCircle className="w-6 h-6" />
                      <span className="text-sm">破損・不具合を報告</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* サイドバー */}
          <div className="space-y-6">
            {/* セクション⑥：通知＆リマインダー */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Bell className="w-5 h-5 text-accent" />
                    通知
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {notifications.map((notification, index) => (
                    <motion.div
                      key={notification.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.6 + index * 0.1 }}
                      className="p-3 bg-gray-50 rounded-lg border hover:shadow-md transition-all cursor-pointer"
                    >
                      <div className="flex items-start gap-2">
                        <span className="text-lg flex-shrink-0">{notification.icon}</span>
                        <div className="flex-grow">
                          <p className="text-sm text-gray-700 leading-relaxed mb-1">
                            {notification.message}
                          </p>
                          <p className="text-xs text-gray-500">{notification.time}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                  <Button variant="ghost" className="w-full text-sm" size="sm">
                    すべて表示
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            {/* クイックリンク */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">クイックリンク</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Link to="/corporate-profile?tab=payment">
                    <Button variant="ghost" className="w-full justify-start" size="sm">
                      <Wallet className="w-4 h-4 mr-2" />
                      報酬受取設定
                      <ExternalLink className="w-3 h-3 ml-auto" />
                    </Button>
                  </Link>
                  <Link to="/corporate-sales-history">
                    <Button variant="ghost" className="w-full justify-start" size="sm">
                      <BarChart3 className="w-4 h-4 mr-2" />
                      売上履歴
                      <ExternalLink className="w-3 h-3 ml-auto" />
                    </Button>
                  </Link>
                  <Button 
                    variant="ghost" 
                    className="w-full justify-start" 
                    size="sm"
                    onClick={() => navigate("/corporate-dashboard?tab=support")}
                  >
                    <LifeBuoy className="w-4 h-4 mr-2" />
                    問い合わせ
                    <ExternalLink className="w-3 h-3 ml-auto" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>

        {/* 戻るボタン */}
        <div className="mt-8">
          <Button 
            variant="outline" 
            onClick={() => navigate("/corporate-dashboard")}
            className="gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            ダッシュボードに戻る
          </Button>
        </div>
      </div>

      <Footer />

      {/* スペース編集ダイアログ */}
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Settings className="w-5 h-5 text-primary" />
              スペース情報の編集
            </DialogTitle>
            <DialogDescription>
              スペースの詳細情報を編集できます
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6 py-4">
            {/* スペース名 */}
            <div className="space-y-2">
              <Label htmlFor="space-name">スペース名 *</Label>
              <Input
                id="space-name"
                value={editedSpace.name}
                onChange={(e) => setEditedSpace({ ...editedSpace, name: e.target.value })}
                placeholder="例：1階エントランス"
              />
            </div>

            {/* スペースタイプ */}
            <div className="space-y-2">
              <Label htmlFor="space-type">スペースタイプ *</Label>
              <Input
                id="space-type"
                value={editedSpace.type}
                onChange={(e) => setEditedSpace({ ...editedSpace, type: e.target.value })}
                placeholder="例：ロビー、会議室、オフィス"
              />
            </div>

            {/* ロケーション */}
            <div className="space-y-2">
              <Label htmlFor="location">ロケーション *</Label>
              <Input
                id="location"
                value={editedSpace.location}
                onChange={(e) => setEditedSpace({ ...editedSpace, location: e.target.value })}
                placeholder="例：東京本社 1F"
              />
            </div>

            {/* 住所 */}
            <div className="space-y-2">
              <Label htmlFor="address">住所</Label>
              <Input
                id="address"
                value={editedSpace.address}
                onChange={(e) => setEditedSpace({ ...editedSpace, address: e.target.value })}
                placeholder="例：東京都渋谷区〇〇 1-2-3"
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setEditDialogOpen(false)}
            >
              キャンセル
            </Button>
            <Button
              onClick={handleSaveEdit}
              className="bg-gradient-to-r from-primary to-accent hover:opacity-90"
            >
              保存
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* スペース削除確認ダイアログ */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2 text-red-600">
              <AlertCircle className="w-5 h-5" />
              スペースを削除しますか？
            </AlertDialogTitle>
            <AlertDialogDescription asChild>
              <div className="space-y-3">
                <p>
                  「{spaceData.name}」を削除すると、このスペースに関連するすべてのデータが削除されます。
                </p>
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-sm text-red-800">
                    <strong>注意：</strong> この操作は取り消せません。削除されたデータは復元できません。
                  </p>
                </div>
                {currentArtwork && (
                  <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
                    <p className="text-sm text-amber-800">
                      <strong>展示中の作品：</strong> 現在「{currentArtwork.title}」が展示されています。削除する前に作品の返却手続きを完了してください。
                    </p>
                  </div>
                )}
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>キャンセル</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteSpace}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              削除する
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* 作品配置エリア選択ダイアログ */}
      <ArtworkAreaSelectionDialog
        open={areaSelectionDialogOpen}
        onOpenChange={setAreaSelectionDialogOpen}
        spaceImage={spaceData.images?.[selectedImageIndex] || spaceData.image}
        spaceName={spaceData.name}
        currentArea={artworkPlacementArea || undefined}
        onSave={handleAreaSave}
      />
    </div>
  );
}