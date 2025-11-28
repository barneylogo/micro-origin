import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { Heart, X, Filter, ChevronDown, Search, Grid3x3, List, SlidersHorizontal } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Separator } from "./ui/separator";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { SignupPromptDialog } from "./SignupPromptDialog";
import { getFavoritesKey } from "../lib/storageKeys";
import { Header } from "./Header";
import { Footer } from "./Footer";

// MGJ's 15 dominant colors
const MGJ_COLORS = [
  { name: "ブラック", hex: "#2C2C2C" },
  { name: "ホワイト", hex: "#FFFFFF" },
  { name: "グレー", hex: "#9CA3AF" },
  { name: "ベージュ", hex: "#D4B896" },
  { name: "テラコッタ", hex: "#C86F56" },
  { name: "ネイビー", hex: "#1E3A5F" },
  { name: "ブラウン", hex: "#8B6F47" },
  { name: "グリーン", hex: "#6B8E6F" },
  { name: "ブルー", hex: "#7BA8C0" },
  { name: "イエロー", hex: "#E8C468" },
  { name: "ピンク", hex: "#D4A5A5" },
  { name: "レッド", hex: "#B85C5C" },
  { name: "パープル", hex: "#8B7BA8" },
  { name: "オレンジ", hex: "#D89165" },
  { name: "ゴールド", hex: "#C9A961" },
];

// Sample artwork data
const SAMPLE_ARTWORKS = [
  { id: "WRK-001", title: "静寂の朝", artist: "田中 美咲", size: "M", dimensions: { width: 60, height: 45 }, price: 85000, technique: "油彩", dominantColor: "#7BA8C0", image: "https://images.unsplash.com/photo-1697257378991-b57497dddc69?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGFydCUyMGdhbGxlcnl8ZW58MXx8fHwxNzYzNDUzMDEzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", status: "available", createdAt: "2024-03-15", popularity: 85 },
  { id: "WRK-002", title: "都市の記憶", artist: "佐藤 健太", size: "L", dimensions: { width: 90, height: 65 }, price: 120000, technique: "アクリル", dominantColor: "#2C2C2C", image: "https://images.unsplash.com/photo-1706811833540-2a1054cddafb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcnQlMjBwYWludGluZ3xlbnwxfHx8fDE3NjM0NzE2OTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", status: "available", createdAt: "2024-03-18", popularity: 92 },
  { id: "WRK-003", title: "風の詩", artist: "山本 彩花", size: "S", dimensions: { width: 30, height: 40 }, price: 45000, technique: "インク", dominantColor: "#D4B896", image: "https://images.unsplash.com/photo-1683659635051-39336c5476b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwYXJ0fGVufDF8fHx8MTc2MzQ0OTkzNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", status: "rented", createdAt: "2024-03-10", popularity: 78 },
  { id: "WRK-004", title: "時の流れ", artist: "鈴木 隆", size: "XL", dimensions: { width: 130, height: 97 }, price: 180000, technique: "油彩", dominantColor: "#C86F56", image: "https://images.unsplash.com/photo-1522878308970-972ec5eedc0d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjBhcnR8ZW58MXx8fHwxNzYzNDQ4MzgxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", status: "available", createdAt: "2024-03-20", popularity: 95 },
  { id: "WRK-005", title: "光と影", artist: "高橋 麻衣", size: "M", dimensions: { width: 53, height: 53 }, price: 95000, technique: "アクリル", dominantColor: "#E8C468", image: "https://images.unsplash.com/photo-1757332209950-03f3ccb4e4a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXBhbmVzZSUyMGFydCUyMG1vZGVybnxlbnwxfHx8fDE3NjM0NTMxNzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", status: "available", createdAt: "2024-03-12", popularity: 88 },
  { id: "WRK-006", title: "夏の思い出", artist: "伊藤 誠", size: "L", dimensions: { width: 80, height: 60 }, price: 135000, technique: "スプレー", dominantColor: "#D89165", image: "https://images.unsplash.com/photo-1532540983331-3260f8487880?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGV4cHJlc3Npb25pc218ZW58MXx8fHwxNzYzNTA3MDk0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", status: "available", createdAt: "2024-03-08", popularity: 82 },
  { id: "WRK-007", title: "静かな午後", artist: "渡辺 優子", size: "S", dimensions: { width: 38, height: 27 }, price: 52000, technique: "油彩", dominantColor: "#FFFFFF", image: "https://images.unsplash.com/photo-1580136607993-fd598cf5c4f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwcGFpbnRpbmd8ZW58MXx8fHwxNzYzMzk0OTA2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", status: "available", createdAt: "2024-03-16", popularity: 75 },
  { id: "WRK-008", title: "夜の街角", artist: "中村 大輔", size: "M", dimensions: { width: 65, height: 50 }, price: 78000, technique: "コラージュ", dominantColor: "#1E3A5F", image: "https://images.unsplash.com/photo-1487452066049-a710f7296400?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMGFydHxlbnwxfHx8fDE3NjM1MDcwOTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", status: "rented", createdAt: "2024-03-14", popularity: 80 },
  { id: "WRK-009", title: "春の訪れ", artist: "小林 さくら", size: "L", dimensions: { width: 72, height: 91 }, price: 145000, technique: "アクリル", dominantColor: "#6B8E6F", image: "https://images.unsplash.com/photo-1653919811590-959d2cdc163a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmUlMjBhcnQlMjBhYnN0cmFjdHxlbnwxfHx8fDE3NjM1MDcwOTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", status: "available", createdAt: "2024-03-19", popularity: 90 },
  { id: "WRK-010", title: "無限の空間", artist: "加藤 翔太", size: "XL", dimensions: { width: 162, height: 112 }, price: 220000, technique: "油彩", dominantColor: "#9CA3AF", image: "https://images.unsplash.com/photo-1704121113061-d174b9b9219b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnZW9tZXRyaWMlMjBhcnR8ZW58MXx8fHwxNzYzNDgyNjY0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", status: "available", createdAt: "2024-03-22", popularity: 98 },
  { id: "WRK-011", title: "月明かり", artist: "吉田 真理", size: "M", dimensions: { width: 45, height: 60 }, price: 88000, technique: "インク", dominantColor: "#8B7BA8", image: "https://images.unsplash.com/photo-1643756511497-b3e4701ea792?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjBwYWludGluZ3xlbnwxfHx8fDE3NjM1MDExMzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", status: "available", createdAt: "2024-03-11", popularity: 86 },
  { id: "WRK-012", title: "秋の調べ", artist: "松本 和也", size: "S", dimensions: { width: 33, height: 24 }, price: 48000, technique: "アクリル", dominantColor: "#D4A5A5", image: "https://images.unsplash.com/photo-1680456265112-e4115432ef23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGFydCUyMHdhcm18ZW58MXx8fHwxNzYzNTA3MDk2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", status: "available", createdAt: "2024-03-13", popularity: 77 },
];

const SORT_OPTIONS = [
  { id: "recommended", label: "おすすめ" },
  { id: "newest", label: "新着" },
  { id: "popular", label: "人気" },
  { id: "price_low", label: "価格（安い順）" },
  { id: "price_high", label: "価格（高い順）" },
];

const SIZE_OPTIONS = ["S", "M", "L", "XL"];

const PRICE_RANGES = [
  { id: "1-5", label: "1-5万円", min: 10000, max: 50000 },
  { id: "5-10", label: "5-10万円", min: 50000, max: 100000 },
  { id: "10-20", label: "10-20万円", min: 100000, max: 200000 },
  { id: "20+", label: "20万円以上", min: 200000, max: Infinity },
];

const TECHNIQUE_OPTIONS = [
  { id: "all", label: "すべての技法" },
  { id: "acrylic", label: "アクリル" },
  { id: "oil", label: "油彩" },
  { id: "spray", label: "スプレー" },
  { id: "collage", label: "コラージュ" },
  { id: "ink", label: "インク" },
];

const STYLE_OPTIONS = [
  "抽象画",
  "具象画",
  "和風",
  "ミニル",
  "北欧",
  "モダン",
  "ポップアート",
  "風景画",
];

const STATUS_OPTIONS = [
  { id: "available", label: "即発送可能" },
  { id: "displayed", label: "展示中" },
  { id: "rented", label: "貸出中" },
];

export function ArtworkListPage() {
  const navigate = useNavigate();
  const { isAuthenticated, userType } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSort, setSelectedSort] = useState("recommended");
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedPriceRanges, setSelectedPriceRanges] = useState<string[]>([]);
  const [selectedTechniques, setSelectedTechniques] = useState<string[]>([]);
  const [selectedStyles, setSelectedStyles] = useState<string[]>([]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const toggleColor = (hex: string) => {
    setSelectedColors((prev) =>
      prev.includes(hex) ? prev.filter((c) => c !== hex) : [...prev, hex]
    );
  };

  const toggleSize = (size: string) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const togglePriceRange = (rangeId: string) => {
    setSelectedPriceRanges((prev) =>
      prev.includes(rangeId) ? prev.filter((r) => r !== rangeId) : [...prev, rangeId]
    );
  };

  const toggleTechnique = (techniqueId: string) => {
    if (techniqueId === "all") {
      setSelectedTechniques([]);
    } else {
      setSelectedTechniques((prev) =>
        prev.includes(techniqueId) ? prev.filter((t) => t !== techniqueId) : [...prev, techniqueId]
      );
    }
  };

  const toggleStyle = (style: string) => {
    setSelectedStyles((prev) =>
      prev.includes(style) ? prev.filter((s) => s !== style) : [...prev, style]
    );
  };

  // Filter artworks
  const filteredArtworks = SAMPLE_ARTWORKS.filter((artwork) => {
    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchesSearch = 
        artwork.title.toLowerCase().includes(query) ||
        artwork.artist.toLowerCase().includes(query);
      if (!matchesSearch) return false;
    }

    // Color filter
    if (selectedColors.length > 0 && !selectedColors.includes(artwork.dominantColor)) {
      return false;
    }

    // Size filter
    if (selectedSizes.length > 0 && !selectedSizes.includes(artwork.size)) {
      return false;
    }

    // Price range filter
    if (selectedPriceRanges.length > 0) {
      const matchesPrice = selectedPriceRanges.some((rangeId) => {
        const range = PRICE_RANGES.find((r) => r.id === rangeId);
        if (!range) return false;
        return artwork.price >= range.min && artwork.price < range.max;
      });
      if (!matchesPrice) return false;
    }

    // Technique filter
    if (selectedTechniques.length > 0) {
      const techniqueMap: Record<string, string> = {
        acrylic: "アクリル",
        oil: "油彩",
        spray: "スプレー",
        collage: "コラージュ",
        ink: "インク",
      };
      const matchesTechnique = selectedTechniques.some((techId) => {
        return artwork.technique === techniqueMap[techId];
      });
      if (!matchesTechnique) return false;
    }

    return true;
  });

  // Sort artworks
  const sortedArtworks = [...filteredArtworks].sort((a, b) => {
    switch (selectedSort) {
      case "newest":
        // Sort by date (newest first)
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      
      case "popular":
        // Sort by popularity (highest first)
        return b.popularity - a.popularity;
      
      case "price_low":
        // Sort by price (lowest first)
        return a.price - b.price;
      
      case "price_high":
        // Sort by price (highest first)
        return b.price - a.price;
      
      case "recommended":
      default:
        // Default recommended sort (by popularity)
        return b.popularity - a.popularity;
    }
  });

  const handleArtworkClick = (artworkId: string) => {
    navigate(`/artwork/${artworkId}?source=site`);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="pt-24 pb-20">
        <div className="container mx-auto px-6 max-w-[1600px]">
          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h1 className="text-5xl text-primary mb-3">掲載作品</h1>
            <p className="text-gray-600 text-lg">Micro Galleryで展示されている作品をご覧いただけます</p>
          </motion.div>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-8"
          >
            <div className="relative">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="作品名・作家名・タグで検索"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-16 pl-14 pr-6 text-lg bg-gray-50 border-gray-200 focus:bg-white"
              />
            </div>
          </motion.div>

          {/* Sorting Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-12"
          >
            <h3 className="text-sm text-gray-600 mb-4">並べ替え</h3>
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              {SORT_OPTIONS.map((option) => (
                <button
                  key={option.id}
                  onClick={() => setSelectedSort(option.id)}
                  className={`px-6 py-3 rounded-full whitespace-nowrap transition-all ${
                    selectedSort === option.id
                      ? "bg-primary text-white shadow-md"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </motion.div>

          <Separator className="mb-12" />

          {/* Main Content: Filter Sidebar + Artwork Grid */}
          <div className="flex gap-12">
            {/* Left Filter Panel */}
            <motion.aside
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="w-72 flex-shrink-0"
            >
              <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pr-2 space-y-10">
                {/* Color Filter - 5x3 Grid */}
                <div>
                  <h3 className="text-base text-primary mb-4">色</h3>
                  <div className="grid grid-cols-5 gap-3">
                    {MGJ_COLORS.map((color) => (
                      <button
                        key={color.hex}
                        onClick={() => toggleColor(color.hex)}
                        className={`w-9 h-9 rounded-full border-2 transition-all mx-auto ${
                          selectedColors.includes(color.hex)
                            ? "border-primary ring-2 ring-primary/20 scale-110"
                            : "border-gray-300 hover:border-gray-400"
                        }`}
                        style={{
                          backgroundColor: color.hex,
                          boxShadow: color.hex === "#FFFFFF" ? "inset 0 0 0 1px #E5E7EB" : "none",
                        }}
                        title={color.name}
                      />
                    ))}
                  </div>
                </div>

                {/* Size Filter */}
                <div>
                  <h3 className="text-base text-primary mb-4">サイズ</h3>
                  <div className="grid grid-cols-4 gap-2">
                    {SIZE_OPTIONS.map((size) => (
                      <button
                        key={size}
                        onClick={(e) => {
                          e.preventDefault();
                          toggleSize(size);
                        }}
                        type="button"
                        className={`py-3 text-center rounded-lg border transition-all ${
                          selectedSizes.includes(size)
                            ? "bg-primary text-white border-primary"
                            : "bg-white text-gray-700 border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-gray-500 mt-3">
                    S: 〜40cm / M: 41-70cm / L: 71-100cm / XL: 101cm〜
                  </p>
                </div>

                {/* Price Range - Compact Grid */}
                <div>
                  <h3 className="text-base text-primary mb-4">価格帯</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {PRICE_RANGES.map((range) => (
                      <button
                        key={range.id}
                        onClick={(e) => {
                          e.preventDefault();
                          togglePriceRange(range.id);
                        }}
                        type="button"
                        className={`px-3 py-2.5 text-center text-sm rounded-lg border transition-all ${
                          selectedPriceRanges.includes(range.id)
                            ? "bg-primary text-white border-primary"
                            : "bg-white text-gray-700 border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        {range.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Technique Filter - Compact Grid */}
                <div>
                  <h3 className="text-base text-primary mb-4">技法</h3>
                  <div className="flex flex-wrap gap-2">
                    {TECHNIQUE_OPTIONS.map((technique) => (
                      <button
                        key={technique.id}
                        onClick={(e) => {
                          e.preventDefault();
                          toggleTechnique(technique.id);
                        }}
                        type="button"
                        className={`px-3 py-2 text-sm rounded-full border transition-all ${
                          (technique.id === "all" && selectedTechniques.length === 0) ||
                          selectedTechniques.includes(technique.id)
                            ? "bg-primary text-white border-primary"
                            : "bg-white text-gray-700 border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        {technique.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Style Filter */}
                <div>
                  <h3 className="text-base text-primary mb-4">スタイル</h3>
                  <div className="flex flex-wrap gap-2">
                    {STYLE_OPTIONS.map((style) => (
                      <button
                        key={style}
                        onClick={() => toggleStyle(style)}
                        className={`px-4 py-2 text-sm rounded-full border transition-all ${
                          selectedStyles.includes(style)
                            ? "bg-primary text-white border-primary"
                            : "bg-white text-gray-700 border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        {style}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Artist Name Search */}
                <div>
                  <h3 className="text-base text-primary mb-4">作家名</h3>
                  <Input
                    type="text"
                    placeholder="作家名を入力"
                    className="bg-gray-50 border-gray-200"
                  />
                </div>

                {/* Clear All Filters */}
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => {
                    setSelectedColors([]);
                    setSelectedSizes([]);
                    setSelectedPriceRanges([]);
                    setSelectedTechniques([]);
                    setSelectedStyles([]);
                  }}
                >
                  フィルターをクリア
                </Button>
              </div>
            </motion.aside>

            {/* Artwork Grid */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex-1"
            >
              <div className="grid grid-cols-3 gap-8 mb-16">
                {sortedArtworks.map((artwork, index) => (
                  <motion.div
                    key={artwork.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 + index * 0.05 }}
                  >
                    <ArtworkCard artwork={artwork} onClick={() => handleArtworkClick(artwork.id)} />
                  </motion.div>
                ))}
              </div>

              {/* Pagination */}
              <div className="flex justify-center items-center gap-2">
                <Button variant="outline" size="sm" disabled>
                  前へ
                </Button>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((page) => (
                    <Button
                      key={page}
                      variant={page === 1 ? "default" : "outline"}
                      size="sm"
                      className="w-10"
                    >
                      {page}
                    </Button>
                  ))}
                </div>
                <Button variant="outline" size="sm">
                  次へ
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

// Artwork Card Component
interface ArtworkCardProps {
  artwork: {
    id: string;
    title: string;
    artist: string;
    size: string;
    dimensions: { width: number; height: number };
    price: number;
    technique: string;
    dominantColor: string;
    image: string;
    status: string;
  };
  onClick: () => void;
}

function ArtworkCard({ artwork, onClick }: ArtworkCardProps) {
  const { isAuthenticated, userType } = useAuth();
  const [isLiked, setIsLiked] = useState(false);
  const [showSignupPrompt, setShowSignupPrompt] = useState(false);

  // お気に入り状態を確認（userTypeに応じて保存先を分離）
  useEffect(() => {
    if (isAuthenticated) {
      const storageKey = getFavoritesKey(userType);
      const favorites = JSON.parse(localStorage.getItem(storageKey) || "[]");
      setIsLiked(favorites.includes(artwork.id));
    }
  }, [isAuthenticated, userType, artwork.id]);

  return (
    <>
      <Card className="group overflow-hidden border-0 shadow-none hover:shadow-xl transition-all duration-300 cursor-pointer" onClick={onClick}>
        {/* Thumbnail - Square 1:1 */}
        <div className="relative aspect-square bg-gray-100 overflow-hidden">
          <img
            src={artwork.image}
            alt={artwork.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          
          {/* Status Badge */}
          {artwork.status === "rented" && (
            <div className="absolute top-4 left-4">
              <Badge className="bg-orange-500 text-white">貸出中</Badge>
            </div>
          )}
          {artwork.status === "displayed" && (
            <div className="absolute top-4 left-4">
              <Badge className="bg-blue-500 text-white">展示中</Badge>
            </div>
          )}

          {/* Size Badge */}
          <div className="absolute top-4 right-4">
            <Badge variant="secondary" className="bg-white/90 backdrop-blur-sm">
              {artwork.size}
            </Badge>
          </div>

          {/* Like Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              
              if (!isAuthenticated) {
                console.log("User not authenticated, showing signup prompt");
                setShowSignupPrompt(true);
              } else {
                console.log("User authenticated, toggling favorite");
                const newIsLiked = !isLiked;
                setIsLiked(newIsLiked);
                
                // LocalStorageにお気に入りを保存
                const storageKey = getFavoritesKey(userType);
                const favorites = JSON.parse(localStorage.getItem(storageKey) || "[]");
                console.log("🔴 ArtworkListPage: お気に入り変更前", { storageKey, favorites, artworkId: artwork.id, newIsLiked });
                if (newIsLiked) {
                  // 追加
                  if (!favorites.includes(artwork.id)) {
                    favorites.push(artwork.id);
                    localStorage.setItem(storageKey, JSON.stringify(favorites));
                    console.log("✅ お気に入り追加完了", { storageKey, favorites });
                  }
                } else {
                  // 削除
                  const index = favorites.indexOf(artwork.id);
                  if (index > -1) {
                    favorites.splice(index, 1);
                    localStorage.setItem(storageKey, JSON.stringify(favorites));
                    console.log("❌ お気に入り削除完了", { storageKey, favorites });
                  }
                }
                
                // ヘッダーの数字を更新するため、カスタムイベントを発火
                console.log("📢 favoritesUpdatedイベント発火");
                window.dispatchEvent(new Event("favoritesUpdated"));
              }
            }}
            className="absolute bottom-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-all z-10"
          >
            <Heart
              className={`w-5 h-5 transition-colors ${isLiked ? "fill-red-500 text-red-500" : "text-gray-600 hover:text-red-500"}`}
            />
          </button>
        </div>

        {/* Card Content */}
        <div className="p-6 space-y-3">
          <h3 className="text-lg text-primary line-clamp-1">{artwork.title}</h3>
          
          <p className="text-sm text-gray-600">{artwork.artist}</p>

          <p className="text-xs text-gray-500">
            {artwork.dimensions.width} × {artwork.dimensions.height} cm
          </p>

          <div className="flex items-center justify-between pt-2">
            <div>
              <p className="text-xs text-gray-500 mb-1">販売価格</p>
              <p className="text-xl text-primary">
                ¥{artwork.price.toLocaleString()}
              </p>
            </div>
            
            <Button
              variant="outline"
              size="sm"
              className="opacity-0 group-hover:opacity-100 transition-opacity"
            >
              詳細を見る
            </Button>
          </div>
        </div>
      </Card>

      {/* Signup Prompt Dialog */}
      <SignupPromptDialog
        isOpen={showSignupPrompt}
        onClose={() => setShowSignupPrompt(false)}
        artworkId={artwork.id}
        artworkTitle={artwork.title}
      />
    </>
  );
}