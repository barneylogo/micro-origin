import { useState } from "react";
import { motion } from "motion/react";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Slider } from "../components/ui/slider";
import { Badge } from "../components/ui/badge";
import { Card } from "../components/ui/card";
import { Separator } from "../components/ui/separator";
import { Search, ChevronDown, Heart, MapPin } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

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
  { id: "WRK-001", title: "静寂の朝", artist: "田中 美咲", size: "M", price: 85000, image: "https://images.unsplash.com/photo-1697257378991-b57497dddc69?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGFydCUyMGdhbGxlcnl8ZW58MXx8fHwxNzYzNDUzMDEzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", status: "available" },
  { id: "WRK-002", title: "都市の記憶", artist: "佐藤 健太", size: "L", price: 120000, image: "https://images.unsplash.com/photo-1706811833540-2a1054cddafb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcnQlMjBwYWludGluZ3xlbnwxfHx8fDE3NjM0NzE2OTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", status: "available" },
  { id: "WRK-003", title: "風の詩", artist: "山本 彩花", size: "S", price: 45000, image: "https://images.unsplash.com/photo-1683659635051-39336c5476b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwYXJ0fGVufDF8fHx8MTc2MzQ0OTkzNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", status: "rented" },
  { id: "WRK-004", title: "時の流れ", artist: "鈴木 隆", size: "XL", price: 180000, image: "https://images.unsplash.com/photo-1522878308970-972ec5eedc0d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjBhcnR8ZW58MXx8fHwxNzYzNDQ4MzgxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", status: "available" },
  { id: "WRK-005", title: "光と影", artist: "高橋 麻衣", size: "M", price: 95000, image: "https://images.unsplash.com/photo-1757332209950-03f3ccb4e4a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXBhbmVzZSUyMGFydCUyMG1vZGVybnxlbnwxfHx8fDE3NjM0NTMxNzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", status: "available" },
  { id: "WRK-006", title: "夏の思い出", artist: "伊藤 誠", size: "L", price: 135000, image: "https://images.unsplash.com/photo-1532540983331-3260f8487880?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGV4cHJlc3Npb25pc218ZW58MXx8fHwxNzYzNTA3MDk0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", status: "available" },
  { id: "WRK-007", title: "静かな午後", artist: "渡辺 優子", size: "S", price: 52000, image: "https://images.unsplash.com/photo-1580136607993-fd598cf5c4f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwcGFpbnRpbmd8ZW58MXx8fHwxNzYzMzk0OTA2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", status: "available" },
  { id: "WRK-008", title: "夜の街角", artist: "中村 大輔", size: "M", price: 78000, image: "https://images.unsplash.com/photo-1487452066049-a710f7296400?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMGFydHxlbnwxfHx8fDE3NjM1MDcwOTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", status: "rented" },
  { id: "WRK-009", title: "春の訪れ", artist: "小林 さくら", size: "L", price: 145000, image: "https://images.unsplash.com/photo-1653919811590-959d2cdc163a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmUlMjBhcnQlMjBhYnN0cmFjdHxlbnwxfHx8fDE3NjM1MDcwOTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", status: "available" },
  { id: "WRK-010", title: "無限の空間", artist: "加藤 翔太", size: "XL", price: 220000, image: "https://images.unsplash.com/photo-1704121113061-d174b9b9219b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnZW9tZXRyaWMlMjBhcnR8ZW58MXx8fHwxNzYzNDgyNjY0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", status: "available" },
  { id: "WRK-011", title: "月明かり", artist: "吉田 真理", size: "M", price: 88000, image: "https://images.unsplash.com/photo-1643756511497-b3e4701ea792?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjBwYWludGluZ3xlbnwxfHx8fDE3NjM1MDExMzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", status: "available" },
  { id: "WRK-012", title: "秋の調べ", artist: "松本 和也", size: "S", price: 48000, image: "https://images.unsplash.com/photo-1680456265112-e4115432ef23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGFydCUyMHdhcm18ZW58MXx8fHwxNzYzNTA3MDk2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", status: "available" },
];

const SORT_OPTIONS = [
  { id: "recommended", label: "おすすめ" },
  { id: "newest", label: "新着" },
  { id: "popular", label: "人気" },
  { id: "price_low", label: "価格（安い順）" },
  { id: "price_high", label: "価格（高い順）" },
];

const SIZE_OPTIONS = ["S", "M", "L", "XL"];

const STYLE_OPTIONS = [
  "抽象画",
  "具象画",
  "和風",
  "ミニマル",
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

export function ArtworksPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSort, setSelectedSort] = useState("recommended");
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState([0, 300000]);
  const [selectedStyles, setSelectedStyles] = useState<string[]>([]);
  const [selectedStatus, setSelectedStatus] = useState<string[]>([]);

  const toggleSize = (size: string) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const toggleStyle = (style: string) => {
    setSelectedStyles((prev) =>
      prev.includes(style) ? prev.filter((s) => s !== style) : [...prev, style]
    );
  };

  const toggleStatus = (status: string) => {
    setSelectedStatus((prev) =>
      prev.includes(status) ? prev.filter((s) => s !== status) : [...prev, status]
    );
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
            <p className="text-gray-600 text-lg">全1,247点の作品からお選びいただけます</p>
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
            className="mb-8"
          >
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

          {/* Color Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-12"
          >
            <div className="flex items-center gap-4 mb-4">
              <h3 className="text-sm text-gray-600">色で絞り込む</h3>
              {selectedColor && (
                <button
                  onClick={() => setSelectedColor(null)}
                  className="text-sm text-primary hover:underline"
                >
                  クリア
                </button>
              )}
            </div>
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              {MGJ_COLORS.map((color) => (
                <button
                  key={color.hex}
                  onClick={() => setSelectedColor(color.hex === selectedColor ? null : color.hex)}
                  className={`flex-shrink-0 w-10 h-10 rounded-full border-2 transition-all ${
                    selectedColor === color.hex
                      ? "border-primary ring-4 ring-primary/20 scale-110"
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
              <div className="sticky top-28 space-y-10">
                {/* Size Filter */}
                <div>
                  <h3 className="text-base text-primary mb-4">サイズ</h3>
                  <div className="grid grid-cols-4 gap-2">
                    {SIZE_OPTIONS.map((size) => (
                      <button
                        key={size}
                        onClick={() => toggleSize(size)}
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

                {/* Price Range */}
                <div>
                  <h3 className="text-base text-primary mb-4">価格帯</h3>
                  <div className="px-2">
                    <Slider
                      value={priceRange}
                      onValueChange={setPriceRange}
                      min={0}
                      max={300000}
                      step={10000}
                      className="mb-4"
                    />
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <span>¥{priceRange[0].toLocaleString()}</span>
                      <span>〜</span>
                      <span>¥{priceRange[1].toLocaleString()}</span>
                    </div>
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

                {/* Status Filter */}
                <div>
                  <h3 className="text-base text-primary mb-4">在庫状態</h3>
                  <div className="space-y-2">
                    {STATUS_OPTIONS.map((status) => (
                      <button
                        key={status.id}
                        onClick={() => toggleStatus(status.id)}
                        className={`w-full px-4 py-3 text-left text-sm rounded-lg border transition-all ${
                          selectedStatus.includes(status.id)
                            ? "bg-primary/5 text-primary border-primary"
                            : "bg-white text-gray-700 border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        {status.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Clear All Filters */}
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => {
                    setSelectedSizes([]);
                    setPriceRange([0, 300000]);
                    setSelectedStyles([]);
                    setSelectedStatus([]);
                    setSelectedColor(null);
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
                {SAMPLE_ARTWORKS.map((artwork, index) => (
                  <motion.div
                    key={artwork.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 + index * 0.05 }}
                  >
                    <ArtworkCard artwork={artwork} />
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
    price: number;
    image: string;
    status: string;
  };
}

function ArtworkCard({ artwork }: ArtworkCardProps) {
  const [isLiked, setIsLiked] = useState(false);

  return (
    <Card className="group overflow-hidden border-0 shadow-none hover:shadow-xl transition-all duration-300">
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
          onClick={() => setIsLiked(!isLiked)}
          className="absolute bottom-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Heart
            className={`w-5 h-5 ${isLiked ? "fill-red-500 text-red-500" : "text-gray-600"}`}
          />
        </button>
      </div>

      {/* Card Content */}
      <div className="p-6 space-y-3">
        <h3 className="text-lg text-primary line-clamp-1">{artwork.title}</h3>
        
        <p className="text-sm text-gray-600">{artwork.artist}</p>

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
  );
}