import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Brain, Sparkles, Zap, Heart, X, ArrowLeft } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Slider } from "./ui/slider";
import { Textarea } from "./ui/textarea";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { AIRecommendationReason } from "./AIRecommendationReason";

interface Artwork {
  id: number;
  title: string;
  artist: string;
  image: string;
  price: string;
  reason: string;
  tags: string[];
}

// グローバルな作品マスターデータ（作品一覧ページと同じデータ）
const SAMPLE_ARTWORKS = [
  { id: "WRK-001", title: "静寂の朝", artist: "田中 美咲", price: "¥85,000", image: "https://images.unsplash.com/photo-1697257378991-b57497dddc69?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGFydCUyMGdhbGxlcnl8ZW58MXx8fHwxNzYzNDUzMDEzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" },
  { id: "WRK-002", title: "都市の記憶", artist: "佐藤 健太", price: "¥120,000", image: "https://images.unsplash.com/photo-1706811833540-2a1054cddafb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcnQlMjBwYWludGluZ3xlbnwxfHx8fDE3NjM0NzE2OTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" },
  { id: "WRK-003", title: "風の詩", artist: "山本 彩花", price: "¥45,000", image: "https://images.unsplash.com/photo-1683659635051-39336c5476b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwYXJ0fGVufDF8fHx8MTc2MzQ0OTkzNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" },
  { id: "WRK-004", title: "時の流れ", artist: "鈴木 隆", price: "¥180,000", image: "https://images.unsplash.com/photo-1522878308970-972ec5eedc0d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjBhcnR8ZW58MXx8fHwxNzYzNDQ4MzgxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" },
  { id: "WRK-005", title: "光と影", artist: "高橋 麻衣", price: "¥95,000", image: "https://images.unsplash.com/photo-1757332209950-03f3ccb4e4a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXBhbmVzZSUyMGFydCUyMG1vZGVybnxlbnwxfHx8fDE3NjM0NTMxNzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" },
  { id: "WRK-006", title: "夏の思い出", artist: "伊藤 誠", price: "¥135,000", image: "https://images.unsplash.com/photo-1532540983331-3260f8487880?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGV4cHJlc3Npb25pc218ZW58MXx8fHwxNzYzNTA3MDk0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" },
  { id: "WRK-007", title: "静かな午後", artist: "渡辺 優子", price: "¥52,000", image: "https://images.unsplash.com/photo-1580136607993-fd598cf5c4f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwcGFpbnRpbmd8ZW58MXx8fHwxNzYzMzk0OTA2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" },
  { id: "WRK-008", title: "夜の街角", artist: "中村 大輔", price: "¥78,000", image: "https://images.unsplash.com/photo-1487452066049-a710f7296400?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMGFydHxlbnwxfHx8fDE3NjM1MDcwOTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" },
  { id: "WRK-009", title: "春の訪れ", artist: "小林 さくら", price: "¥145,000", image: "https://images.unsplash.com/photo-1653919811590-959d2cdc163a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmUlMjBhcnQlMjBhYnN0cmFjdHxlbnwxfHx8fDE3NjM1MDcwOTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" },
  { id: "WRK-010", title: "無限の空間", artist: "加藤 翔太", price: "¥220,000", image: "https://images.unsplash.com/photo-1704121113061-d174b9b9219b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnZW9tZXRyaWMlMjBhcnR8ZW58MXx8fHwxNzYzNDgyNjY0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" },
  { id: "WRK-011", title: "月明かり", artist: "吉田 真理", price: "¥88,000", image: "https://images.unsplash.com/photo-1643756511497-b3e4701ea792?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjBwYWludGluZ3xlbnwxfHx8fDE3NjM1MDExMzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" },
  { id: "WRK-012", title: "秋の調べ", artist: "松本 和也", price: "¥48,000", image: "https://images.unsplash.com/photo-1680456265112-e4115432ef23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGFydCUyMHdhcm18ZW58MXx8fHwxNzYzNTA3MDk2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" },
];

// AIが提案する作品セット（初期提案）
const initialMockRecommendations: Artwork[] = [
  {
    id: 1,
    title: "静寂の湖畔",
    artist: "田中 一郎",
    image: "https://images.unsplash.com/photo-1533158326339-7f3cf2404354?w=400",
    price: "¥45,000",
    reason: "エントランスの明るい雰囲気に合う自然風景画です",
    tags: ["風景画", "落ち着いた"]
  },
  {
    id: 2,
    title: "抽象の調和",
    artist: "高橋 由美",
    image: "https://images.unsplash.com/photo-1549887534-1541e9326642?w=400",
    price: "¥52,000",
    reason: "モダンな空間を引き立てる抽象アート",
    tags: ["抽象画", "モダン"]
  },
  {
    id: 3,
    title: "朝の光",
    artist: "中村 健",
    image: "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=400",
    price: "¥48,000",
    reason: "来訪者に爽やかな印象を与えます",
    tags: ["明るい", "風景画"]
  },
  {
    id: 4,
    title: "都市の響き",
    artist: "佐藤 美咲",
    image: "https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?w=400",
    price: "¥58,000",
    reason: "現代的なオフィス空間にマッチします",
    tags: ["都市", "現代的"]
  },
  {
    id: 5,
    title: "夕暮れの詩",
    artist: "山本 太郎",
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=400",
    price: "¥42,000",
    reason: "温かみのある色彩が心地よい空間を作ります",
    tags: ["温かい", "自然"]
  },
  {
    id: 6,
    title: "静かな対話",
    artist: "伊藤 花子",
    image: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=400",
    price: "¥44,000",
    reason: "落ち着いた会議室に最適な作品です",
    tags: ["ミニマル", "静寂"]
  }
];

// AIが再提案する代替作品セット
const alternativeMockRecommendations: Artwork[] = [
  {
    id: 7,
    title: "森の記憶",
    artist: "鈴木 隆志",
    image: "https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=400",
    price: "¥49,000",
    reason: "自然の静けさを感じられる作品です",
    tags: ["自然", "癒し"]
  },
  {
    id: 8,
    title: "幾何学の美",
    artist: "加藤 恵子",
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400",
    price: "¥55,000",
    reason: "シャープなデザインが空間を引き締めます",
    tags: ["幾何学", "クール"]
  },
  {
    id: 9,
    title: "色彩の交響曲",
    artist: "渡辺 翔太",
    image: "https://images.unsplash.com/photo-1555296534-e724e9ed9b15?w=400",
    price: "¥62,000",
    reason: "鮮やかな色彩が空間を活性化します",
    tags: ["カラフル", "エネルギッシュ"]
  },
  {
    id: 10,
    title: "水面の反射",
    artist: "小林 由美",
    image: "https://images.unsplash.com/photo-1533158628620-7e35717d36e8?w=400",
    price: "¥47,000",
    reason: "透明感のある作品が清潔な印象を与えます",
    tags: ["水", "透明感"]
  },
  {
    id: 11,
    title: "夜想曲",
    artist: "吉田 健",
    image: "https://images.unsplash.com/photo-1578926078-d3f2a17c8052?w=400",
    price: "¥51,000",
    reason: "深みのある色調が落ち着いた雰囲気を作ります",
    tags: ["深い", "落ち着き"]
  },
  {
    id: 12,
    title: "光の戯れ",
    artist: "松本 彩",
    image: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=400",
    price: "¥46,000",
    reason: "柔らかな光の表現が温かな空間を演出します",
    tags: ["光", "優しい"]
  }
];

export function AIArtworkPreviewPage() {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  // URLパラメータから情報を取得（HashRouter対応）
  const [params, setParams] = useState({
    spaceName: "このスペース",
    spaceImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800",
    areaX: 30,
    areaY: 20,
    areaWidth: 25,
    areaHeight: 40,
    spaceId: ""
  });

  const [aiLoading, setAiLoading] = useState(true);
  const [aiProgress, setAiProgress] = useState(0);
  const [aiStep, setAiStep] = useState(0);
  const [selectedArtworkIndex, setSelectedArtworkIndex] = useState(0);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [activeTab, setActiveTab] = useState("proposals");
  const [mockRecommendations, setMockRecommendations] = useState<Artwork[]>(initialMockRecommendations);
  const [isReproposing, setIsReproposing] = useState(false);
  const [selectedFavoriteArtwork, setSelectedFavoriteArtwork] = useState<Artwork | null>(null); // お気に入りタブで選択された作品

  // テイスト調整用のstate
  const [modernLevel, setModernLevel] = useState([50]);
  const [colorLevel, setColorLevel] = useState([50]);
  const [abstractLevel, setAbstractLevel] = useState([50]);
  const [preferenceText, setPreferenceText] = useState("");

  const aiSteps = [
    { icon: Brain, text: "スペースの雰囲気を分析中...", color: "text-blue-600" },
    { icon: Zap, text: "最適な作品をマッチング中...", color: "text-purple-600" },
    { icon: Sparkles, text: "プレビューを生成中...", color: "text-accent" },
  ];

  useEffect(() => {
    // URLパラメータを読み込む
    const hash = window.location.hash;
    const queryString = hash.split('?')[1] || '';
    const urlParams = new URLSearchParams(queryString);
    
    console.log('🔍 Debug: hash =', hash);
    console.log('🔍 Debug: queryString =', queryString);
    console.log('🔍 Debug: urlParams =', Object.fromEntries(urlParams));
    
    const newParams = {
      spaceName: urlParams.get("spaceName") || "このスペース",
      spaceImage: urlParams.get("spaceImage") || "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800",
      areaX: parseFloat(urlParams.get("areaX") || "30"),
      areaY: parseFloat(urlParams.get("areaY") || "20"),
      areaWidth: parseFloat(urlParams.get("areaWidth") || "25"),
      areaHeight: parseFloat(urlParams.get("areaHeight") || "40"),
      spaceId: urlParams.get("spaceId") || ""
    };
    
    console.log('🔍 Debug: newParams =', newParams);
    setParams(newParams);
    
    // タブパラメータがあればそのタブを開く
    const tabParam = urlParams.get("tab");
    if (tabParam === "favorites") {
      setActiveTab("favorites");
      // お気に入りから来た場合はAIローディングをスキップ
      setAiLoading(false);
    }
    
    // localStorageからお気に入りを復元（法人全体のお気に入りから）
    const savedFavorites = localStorage.getItem('mgj_corporate_favorites');
    if (savedFavorites) {
      try {
        const favoriteIds = JSON.parse(savedFavorites);
        // WRK-001 形式のIDを数字に変換
        const numericIds = favoriteIds.map((id: string) => {
          if (typeof id === 'string' && id.startsWith('WRK-')) {
            return parseInt(id.replace('WRK-', '')) || 0;
          }
          return id;
        });
        setFavorites(numericIds);
      } catch (e) {
        console.error('Failed to load favorites:', e);
      }
    }
  }, []);

  // ページ読み込み時にローディング開始
  useEffect(() => {
    // 既にローディングが完了している場合はスキップ
    if (!aiLoading) {
      return;
    }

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
        // sessionStorageに完了を記録
        if (params.spaceId) {
          const loadingCompleteKey = `ai-loading-complete-${params.spaceId}`;
          sessionStorage.setItem(loadingCompleteKey, 'true');
        }
      }, 3000),
    ];

    return () => {
      clearInterval(progressInterval);
      stepTimeouts.forEach(timeout => clearTimeout(timeout));
    };
  }, [aiLoading, params.spaceId]);

  const toggleFavorite = (id: number, e?: React.MouseEvent) => {
    e?.stopPropagation();
    
    // 法人全体のお気に入り（corporate_favorites）に統一
    const storageKey = 'mgj_corporate_favorites';
    const savedFavorites = localStorage.getItem(storageKey);
    let favoriteIds: string[] = savedFavorites ? JSON.parse(savedFavorites) : [];
    
    // 数値IDをWRK形式のIDに変換
    const artworkId = `WRK-${String(id).padStart(3, '0')}`;
    
    const isCurrentlyFavorited = favoriteIds.includes(artworkId);
    
    if (isCurrentlyFavorited) {
      // お気に入りから削除
      favoriteIds = favoriteIds.filter(fav => fav !== artworkId);
      setFavorites(prev => prev.filter(fav => fav !== id));
    } else {
      // お気に入りに追加
      favoriteIds.push(artworkId);
      setFavorites(prev => [...prev, id]);
    }
    
    // localStorageに保存
    localStorage.setItem(storageKey, JSON.stringify(favoriteIds));
    
    // ヘッダーのお気に入りカウントを更新
    window.dispatchEvent(new Event("favoritesUpdated"));
  };

  const handleArtworkSelect = (artwork: Artwork) => {
    // 選択した作品の詳細ページに遷移
    navigate(`/artwork/${artwork.id}`, {
      state: {
        artwork: artwork,
        spaceId: params.spaceId,
        fromAI: true
      }
    });
  };

  const handleClose = () => {
    if (params.spaceId) {
      navigate(`/corporate-space/${params.spaceId}`);
    } else {
      navigate(-1); // 前のページに戻る
    }
  };

  const handleRepropose = () => {
    setIsReproposing(true);
    setAiLoading(true);
    setAiProgress(0);
    setAiStep(0);

    // プログレスバーのアニメーション
    const progressInterval = setInterval(() => {
      setAiProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 3;
      });
    }, 30);

    // ステップの切り替え
    const stepTimeouts = [
      setTimeout(() => setAiStep(1), 800),
      setTimeout(() => setAiStep(2), 1600),
      setTimeout(() => {
        setAiLoading(false);
        setIsReproposing(false);
        
        // テイストに基づいて作品セットを切り替え（実際にはランダムでミックス）
        const useAlternative = Math.random() > 0.5;
        const newRecommendations = useAlternative 
          ? alternativeMockRecommendations 
          : [...initialMockRecommendations].sort(() => Math.random() - 0.5);
        
        setMockRecommendations(newRecommendations);
        setSelectedArtworkIndex(0);
        
        // お気に入りは維持（リセットしない）
        // 既存のお気に入りは保持される
        
        // sessionStorageに完了を記録（再提案後も記録）
        if (params.spaceId) {
          const loadingCompleteKey = `ai-loading-complete-${params.spaceId}`;
          sessionStorage.setItem(loadingCompleteKey, 'true');
        }
        
        // ページトップにスクロール
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 2400),
    ];

    return () => {
      clearInterval(progressInterval);
      stepTimeouts.forEach(timeout => clearTimeout(timeout));
    };
  };

  const selectedArtwork = mockRecommendations[selectedArtworkIndex];
  
  // 現在表示すべき作品を決定（お気に入りタブでは selectedFavoriteArtwork を優先）
  const displayArtwork = activeTab === "favorites" && selectedFavoriteArtwork 
    ? selectedFavoriteArtwork 
    : selectedArtwork;
  
  // お気に入り作品をlocalStorageから直接取得（corporate_favoritesのみに統一）
  const getFavoriteArtworks = () => {
    const allFavorites: Artwork[] = [];
    const addedIds = new Set<number | string>(); // 重複チェック用
    
    // 法人全体のお気に入り（corporate_favorites）から取得
    const globalFavoritesKey = 'mgj_corporate_favorites';
    const globalFavorites = localStorage.getItem(globalFavoritesKey);
    
    if (globalFavorites) {
      try {
        const favoriteIds = JSON.parse(globalFavorites);
        
        // favoriteIds is an array of artwork IDs (strings like "WRK-001")
        if (favoriteIds.length > 0 && typeof favoriteIds[0] === 'string') {
          // IDのみの場合、SAMPLE_ARTWORKSから該当する作品を探す
          favoriteIds.forEach((id: string) => {
            const sampleArtwork = SAMPLE_ARTWORKS.find(a => a.id === id);
            if (sampleArtwork && !addedIds.has(id)) {
              // Convert SAMPLE_ARTWORKS format to Artwork format
              const artwork: Artwork = {
                id: parseInt(id.replace('WRK-', '')) || Date.now(), // Convert WRK-001 to 1
                title: sampleArtwork.title,
                artist: sampleArtwork.artist,
                image: sampleArtwork.image,
                price: sampleArtwork.price,
                reason: `${sampleArtwork.title}は素晴らしい作品です`,
                tags: ["おすすめ", "人気"]
              };
              allFavorites.push(artwork);
              addedIds.add(id);
            }
          });
        } else if (favoriteIds.length > 0 && typeof favoriteIds[0] === 'object' && favoriteIds[0].id) {
          // オブジェクトとして保存されている場合は直接追加
          favoriteIds.forEach((fav: Artwork) => {
            if (!addedIds.has(fav.id)) {
              allFavorites.push(fav);
              addedIds.add(fav.id);
            }
          });
        }
      } catch (e) {
        console.error('Failed to load global favorites:', e);
      }
    }
    
    return allFavorites;
  };
  
  const favoriteArtworks = getFavoriteArtworks();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 戻るボタン（固定） */}
      <div className="fixed top-4 left-4 z-50">
        <Button
          onClick={handleClose}
          variant="outline"
          className="bg-white/95 backdrop-blur-sm shadow-lg hover:shadow-xl gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          スペース詳細に戻る
        </Button>
      </div>

      {/* 閉じるボタン（画面右上） */}
      <div className="fixed top-4 right-4 z-50">
        <button
          onClick={handleClose}
          className="w-10 h-10 rounded-full bg-white/95 backdrop-blur-sm shadow-lg hover:shadow-xl flex items-center justify-center transition-all hover:bg-gray-50"
          aria-label="閉じる"
        >
          <X className="w-5 h-5 text-gray-700" />
        </button>
      </div>

      {/* メインコンテンツ */}
      <div className="container mx-auto px-6 py-6">
        {aiLoading ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="py-32 space-y-6"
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
                className="w-32 h-32 rounded-full bg-gradient-to-br from-accent to-purple-500 flex items-center justify-center shadow-2xl"
              >
                {(() => {
                  const IconComponent = aiSteps[aiStep].icon;
                  return <IconComponent className="w-16 h-16 text-white" />;
                })()}
              </motion.div>

              <div className="text-center space-y-2">
                <motion.p
                  key={aiStep}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`text-2xl ${aiSteps[aiStep].color}`}
                >
                  {aiSteps[aiStep].text}
                </motion.p>
                <p className="text-base text-gray-500">
                  {params.spaceName}に最適な作品をプレビュー生成しています
                </p>
              </div>

              {/* プログレスバー */}
              <div className="w-full max-w-lg space-y-2">
                <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-accent via-purple-500 to-pink-500"
                    initial={{ width: "0%" }}
                    animate={{ width: `${aiProgress}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
                <p className="text-sm text-center text-gray-500">
                  {aiProgress}% 完了
                </p>
              </div>

              {/* パーティクルエフェクト */}
              <div className="flex gap-3">
                {[0, 1, 2, 3, 4].map((i) => (
                  <motion.div
                    key={i}
                    className="w-3 h-3 rounded-full bg-accent"
                    animate={{
                      y: [0, -16, 0],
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
            className="space-y-4"
          >
            {/* タブ切り替え */}
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-4 h-10">
                <TabsTrigger value="proposals" className="text-sm">
                  <Sparkles className="w-4 h-4 mr-1.5" />
                  AIによる提案 ({mockRecommendations.length})
                </TabsTrigger>
                <TabsTrigger value="favorites" className="relative text-sm">
                  <Heart className="w-4 h-4 mr-1.5" />
                  お気に入り ({favorites.length})
                  {favorites.length > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-pink-500 text-white text-xs rounded-full flex items-center justify-center">
                      {favorites.length}
                    </span>
                  )}
                </TabsTrigger>
              </TabsList>

              <TabsContent value="proposals" className="mt-0">
                {/* 新レイアウト：左にスペース、右に作品一覧 */}
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                  {/* 左側：スペースプレビュー（大きく & 固定） */}
                  <div className="lg:col-span-3 lg:sticky lg:top-4 lg:self-start lg:max-h-[calc(100vh-2rem)] lg:overflow-y-auto space-y-4">
                    {/* プレビュー */}
                    <div className="p-4 bg-white border rounded-xl shadow-sm">
                      <h3 className="text-sm text-gray-700 mb-3">スペースプレビュー</h3>
                      <div className="relative aspect-video overflow-hidden rounded-lg bg-gray-100 shadow-lg">
                        {/* スペース背景画像 */}
                        <ImageWithFallback
                          src={params.spaceImage}
                          alt={params.spaceName}
                          className="w-full h-full object-cover"
                        />

                        {/* 作品オーバーレイ（ドラッグ可能） */}
                        <motion.div
                          key={selectedArtworkIndex}
                          drag
                          dragMomentum={false}
                          dragElastic={0.1}
                          initial={{ 
                            opacity: 0, 
                            scale: 0.9,
                            x: 0,
                            y: 0
                          }}
                          animate={{ 
                            opacity: 1, 
                            scale: 1
                          }}
                          transition={{ duration: 0.3 }}
                          className="absolute shadow-xl rounded-md overflow-hidden cursor-move hover:shadow-2xl group"
                          style={{
                            left: `${params.areaX}%`,
                            top: `${params.areaY}%`,
                            width: `${params.areaWidth}%`,
                            height: `${params.areaHeight}%`,
                          }}
                        >
                          <ImageWithFallback
                            src={selectedArtwork.image}
                            alt={selectedArtwork.title}
                            className="w-full h-full object-cover pointer-events-none"
                          />
                          
                          {/* ドラッグヒント */}
                          <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 bg-black/60 text-white text-xs px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                            ドラッグで移動
                          </div>
                        </motion.div>

                        {/* AIバッジ */}
                        <div className="absolute top-2 left-2 z-10">
                          <Badge className="bg-gradient-to-r from-accent to-purple-500 text-white border-0 shadow-md text-xs py-0.5 px-2">
                            <Sparkles className="w-3 h-3 mr-1" />
                            AI推薦
                          </Badge>
                        </div>
                      </div>
                    </div>

                    {/* この作品をおすすめする理由 */}
                    <AIRecommendationReason
                      artworkTitle={selectedArtwork.title}
                      artistName={selectedArtwork.artist}
                      spaceName={params.spaceName}
                    />

                    {/* テイスト調整 */}
                    <div className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border border-purple-200 space-y-3">
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-purple-600" />
                        <h4 className="text-sm text-purple-900">テイストで再提案</h4>
                      </div>

                      <div className="space-y-3">
                        <div>
                          <div className="flex justify-between text-xs text-gray-700 mb-1.5">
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
                          <div className="flex justify-between text-xs text-gray-700 mb-1.5">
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
                          <div className="flex justify-between text-xs text-gray-700 mb-1.5">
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

                        <div>
                          <label className="text-xs text-gray-700 mb-1.5 block">
                            その他のご希望
                          </label>
                          <Textarea
                            value={preferenceText}
                            onChange={(e) => setPreferenceText(e.target.value)}
                            placeholder="例：明るい雰囲気、和の要素、青系など"
                            className="w-full min-h-[60px] text-xs resize-none"
                          />
                        </div>
                      </div>

                      <Button
                        className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white h-9 shadow-md hover:shadow-lg transition-all"
                        onClick={handleRepropose}
                        disabled={isReproposing}
                      >
                        <Sparkles className="w-4 h-4 mr-1.5" />
                        <span className="text-sm">再提案</span>
                      </Button>
                    </div>
                  </div>

                  {/* 右側：作品候補一覧 */}
                  <div className="lg:col-span-2">
                    <h3 className="text-sm text-gray-700 mb-3">提案作品（クリックして選択）</h3>
                    <div className="grid grid-cols-2 gap-3">
                      {mockRecommendations.map((artwork, index) => (
                        <motion.div
                          key={artwork.id}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.05 }}
                          onClick={() => setSelectedArtworkIndex(index)}
                          className={`border rounded-lg overflow-hidden hover:shadow-lg transition-all group cursor-pointer relative ${
                            selectedArtworkIndex === index
                              ? 'border-accent border-2 shadow-md'
                              : 'border-gray-200'
                          }`}
                        >
                          {/* 選択中バッジ */}
                          {selectedArtworkIndex === index && (
                            <div className="absolute top-1.5 left-1.5 z-10">
                              <Badge className="bg-accent text-white border-0 shadow-md text-[10px] py-0 px-1.5">
                                プレビュー中
                              </Badge>
                            </div>
                          )}

                          {/* お気に入りボタン */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleFavorite(artwork.id, e);
                            }}
                            className="absolute top-1.5 right-1.5 z-10 w-6 h-6 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors shadow-md"
                          >
                            <Heart
                              className={`w-3 h-3 ${favorites.includes(artwork.id)
                                ? "fill-pink-500 text-pink-500"
                                : "text-gray-600"
                                }`}
                            />
                          </button>

                          <div className="aspect-square bg-gray-100 overflow-hidden relative">
                            <ImageWithFallback
                              src={artwork.image}
                              alt={artwork.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          </div>

                          <div className="p-2 space-y-1.5 bg-white">
                            <div>
                              <h4 className="text-xs text-primary mb-0 leading-tight">{artwork.title}</h4>
                              <p className="text-[10px] text-gray-600">{artwork.artist}</p>
                            </div>

                            <p className="text-xs text-accent">{artwork.price}</p>

                            <div className="flex flex-wrap gap-0.5">
                              {artwork.tags.map(tag => (
                                <Badge key={tag} variant="secondary" className="text-[9px] py-0 px-1 h-4">
                                  {tag}
                                </Badge>
                              ))}
                            </div>

                            <Button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleArtworkSelect(artwork);
                              }}
                              size="sm"
                              className="w-full bg-gradient-to-r from-accent to-purple-500 hover:from-accent/90 hover:to-purple-600 text-white h-7 text-[10px]"
                            >
                              この作品を展示する
                            </Button>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="favorites" className="mt-0">
                {favorites.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="py-24 text-center"
                  >
                    <Heart className="w-20 h-20 text-gray-300 mx-auto mb-6" />
                    <p className="text-xl text-gray-500 mb-3">お気に入りの作品がありません</p>
                    <p className="text-base text-gray-400">
                      ハートアイコンをクリックして作品を保存しましょう
                    </p>
                  </motion.div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                    {/* 左側：スペースプレビュー（提案タブと同じ） */}
                    <div className="lg:col-span-3 lg:sticky lg:top-4 lg:self-start lg:max-h-[calc(100vh-2rem)] lg:overflow-y-auto">
                      <div className="p-4 bg-white border rounded-xl shadow-sm">
                        <h3 className="text-sm text-gray-700 mb-3">スペースプレビュー</h3>
                        <div className="relative aspect-video overflow-hidden rounded-lg bg-gray-100 shadow-lg">
                          {/* スペース背景画像 */}
                          <ImageWithFallback
                            src={params.spaceImage}
                            alt={params.spaceName}
                            className="w-full h-full object-cover"
                          />

                          {/* 選択中お気に入り作品をオーバーレイ */}
                          {(() => {
                            // 表示する作品を決定
                            const artworkToDisplay = selectedFavoriteArtwork || favoriteArtworks[0];
                            
                            if (!artworkToDisplay) return null;
                            
                            return (
                              <motion.div
                                key={artworkToDisplay.id}
                                drag
                                dragMomentum={false}
                                dragElastic={0.1}
                                initial={{ 
                                  opacity: 0, 
                                  scale: 0.9,
                                  x: 0,
                                  y: 0
                                }}
                                animate={{ 
                                  opacity: 1, 
                                  scale: 1
                                }}
                                transition={{ duration: 0.3 }}
                                className="absolute shadow-xl rounded-md overflow-hidden cursor-move hover:shadow-2xl group"
                                style={{
                                  left: `${params.areaX}%`,
                                  top: `${params.areaY}%`,
                                  width: `${params.areaWidth}%`,
                                  height: `${params.areaHeight}%`,
                                }}
                              >
                                <ImageWithFallback
                                  src={artworkToDisplay.image}
                                  alt={artworkToDisplay.title}
                                  className="w-full h-full object-cover pointer-events-none"
                                />
                                
                                {/* ドラッグヒント */}
                                <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 bg-black/60 text-white text-xs px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                                  ドラッグで移動
                                </div>
                              </motion.div>
                            );
                          })()}

                          {/* お気に入りバッジ */}
                          <div className="absolute top-2 left-2 z-10">
                            <Badge className="bg-gradient-to-r from-pink-500 to-rose-500 text-white border-0 shadow-md text-xs py-0.5 px-2">
                              <Heart className="w-3 h-3 mr-1 fill-white" />
                              お気に入り
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* 右側：お気に入り作品一覧 */}
                    <div className="lg:col-span-2">
                      <h3 className="text-sm text-gray-700 mb-3">お気に入り作品（クリックして選択）</h3>
                      <div className="grid grid-cols-2 gap-3">
                        {favoriteArtworks.map((artwork: Artwork, index: number) => (
                          <motion.div
                            key={`favorite-${artwork.id}-${index}`}
                            initial={{ opacity: 0, scale: 0.8, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.05 }}
                            onClick={() => {
                              // お気に入り作品を選択
                              setSelectedFavoriteArtwork(artwork);
                              
                              // もし提案にも同じ作品があれば、そのインデックスも更新
                              const foundIndex = mockRecommendations.findIndex(a => a.id === artwork.id);
                              if (foundIndex >= 0) {
                                setSelectedArtworkIndex(foundIndex);
                              }
                            }}
                            className={`border rounded-lg overflow-hidden hover:shadow-lg transition-all group cursor-pointer relative border-pink-200 bg-gradient-to-br from-pink-50 to-white ${
                              (selectedFavoriteArtwork?.id === artwork.id) || (selectedArtwork.id === artwork.id)
                                ? 'border-pink-500 border-2 shadow-md'
                                : ''
                            }`}
                          >
                            {/* 選択中バッジ */}
                            {((selectedFavoriteArtwork?.id === artwork.id) || (selectedArtwork.id === artwork.id)) && (
                              <div className="absolute top-1.5 left-1.5 z-10">
                                <Badge className="bg-pink-500 text-white border-0 shadow-md text-[10px] py-0 px-1.5">
                                  プレビュー中
                                </Badge>
                              </div>
                            )}

                            {/* お気に入り解除ボタン */}
                            <button
                              onClick={(e) => toggleFavorite(artwork.id, e)}
                              className="absolute top-1.5 right-1.5 z-10 w-6 h-6 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors shadow-lg"
                            >
                              <Heart className="w-3 h-3 fill-pink-500 text-pink-500" />
                            </button>

                            <div className="aspect-square bg-gray-100 overflow-hidden relative">
                              <ImageWithFallback
                                src={artwork.image}
                                alt={artwork.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                            </div>

                            <div className="p-2 space-y-1.5 bg-white">
                              <div>
                                <h4 className="text-xs text-primary mb-0 leading-tight">{artwork.title}</h4>
                                <p className="text-[10px] text-gray-600">{artwork.artist}</p>
                              </div>

                              <p className="text-xs text-accent">{artwork.price}</p>

                              <div className="flex flex-wrap gap-0.5">
                                {artwork.tags.map((tag: string) => (
                                  <Badge key={tag} variant="secondary" className="text-[9px] py-0 px-1 h-4">
                                    {tag}
                                  </Badge>
                                ))}
                              </div>

                              <Button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleArtworkSelect(artwork);
                                }}
                                size="sm"
                                className="w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white h-7 text-[10px]"
                              >
                                この作品を展示する
                              </Button>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </motion.div>
        )}
      </div>
    </div>
  );
}