import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "motion/react";
import { 
  X, 
  Save, 
  Upload, 
  MapPin, 
  Building2, 
  Calendar, 
  Eye, 
  Package,
  ArrowRight,
  Image as ImageIcon
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useForm } from "react-hook-form@7.55.0";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { toast } from "sonner@2.0.3";

// モックデータ - 実際にはartworkIdに基づいてAPIから取得
const getMockArtwork = (id: string) => {
  // IDに応じて異なるステータスの作品を返す（デモ用）
  const artworks: Record<string, any> = {
    "1": {
      id: "1",
      title: "夏の思い出",
      status: "exhibited", // draft, published, exhibited, sold, returned
      exhibition: {
        location: "The Tokyo Hotel",
        venueName: "株式会社サンプル　本社ビル",
        venueAddress: "東京都渋谷区渋谷1-1-1",
        contactName: "山田 太郎",
        contactEmail: "yamada@sample-corp.jp",
        contactPhone: "03-1234-5678",
        startDate: "2024-12-01",
        qrScans: 23
      }
    },
    "3": {
      id: "3",
      title: "静寂",
      status: "published"
    },
    "5": {
      id: "5",
      title: "冬の詩",
      status: "sold"
    },
    "6": {
      id: "6",
      title: "記憶の断片",
      status: "returned"
    },
    "7": {
      id: "7",
      title: "春の訪れ",
      status: "draft"
    }
  };

  const artwork = artworks[id || "1"] || artworks["1"];
  
  return {
    ...artwork,
    price: 50000,
    technique: "油彩",
    year: 2024,
    width: 72.7,
    height: 53.0,
    depth: 2.0,
    weight: 3.5,
    theme: "summer-landscape",
    description: "夏の穏やかな風景を描いた作品です。光と影のコントラストを表現しました。",
    tags: ["風景", "モダン"],
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&h=600&fit=crop"
  };
};

type FormData = {
  title: string;
  price: number;
  technique: string;
  year: number;
  width: number;
  height: number;
  depth: number;
  weight: number;
  theme: string;
  description: string;
  tags: string;
};

export function ArtworkEditPage() {
  const navigate = useNavigate();
  const { artworkId } = useParams();
  const mockArtwork = getMockArtwork(artworkId || "1");
  const [imagePreview, setImagePreview] = useState(mockArtwork.image);
  
  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<FormData>({
    defaultValues: {
      title: mockArtwork.title,
      price: mockArtwork.price,
      technique: mockArtwork.technique,
      year: mockArtwork.year,
      width: mockArtwork.width,
      height: mockArtwork.height,
      depth: mockArtwork.depth,
      weight: mockArtwork.weight,
      theme: mockArtwork.theme,
      description: mockArtwork.description,
      tags: mockArtwork.tags.join(", ")
    }
  });

  const formData = watch();
  const status = mockArtwork.status;
  const isExhibited = status === "exhibited";
  const isDraft = status === "draft";
  const isPublished = status === "published";
  const isReturned = status === "returned";
  const isSold = status === "sold";

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = (data: FormData) => {
    console.log("Saving artwork:", data);
    toast.success("作品情報を更新しました");
    // 実際にはAPIを呼び出して保存
  };

  // オンライン公開する
  const handlePublishOnline = () => {
    toast.success("作品をオンライン公開しました");
    // 実際にはAPIを呼び出してステータスを変更
    setTimeout(() => {
      navigate("/dashboard");
    }, 1000);
  };

  // オンライン公開を停止する（未公開にする）
  const handleUnpublish = () => {
    toast.success("作品を未公開にしました");
    // 実際にはAPIを呼び出してステータスを変更
    setTimeout(() => {
      navigate("/dashboard");
    }, 1000);
  };

  // 作品を回収する
  const handleRecall = () => {
    navigate(`/artwork-recall/${artworkId}`);
  };

  const handleClose = () => {
    navigate("/dashboard");
  };

  // 展示期間を計算
  const calculateExhibitionDays = () => {
    if (!isExhibited || !mockArtwork.exhibition) return 0;
    const startDate = new Date(mockArtwork.exhibition.startDate);
    const today = new Date();
    const diffTime = Math.abs(today.getTime() - startDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const exhibitionDays = calculateExhibitionDays();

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
            <h1 className="text-base text-gray-900 tracking-wide">作品の編集</h1>
          </div>

          <Button
            variant="ghost"
            size="icon"
            onClick={handleClose}
            className="rounded-full hover:bg-gray-100"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>
      </motion.div>

      {/* メインコンテンツ */}
      <div className="pt-24 pb-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* 左側：作品プレビュー */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="text-base text-primary mb-4">作品プレビュー</h3>
                      <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden mb-4">
                        <ImageWithFallback
                          src={imagePreview}
                          alt="作品プレビュー"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="space-y-2">
                        <h4 className="text-lg text-primary">{formData.title || "作品タイトル"}</h4>
                        <p className="text-xl text-accent">¥{(formData.price || 0).toLocaleString()}</p>
                        <div className="text-sm text-gray-600 space-y-1">
                          <p>{formData.technique} / {formData.year}年</p>
                          <p>
                            {formData.width} × {formData.height} × {formData.depth} cm
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* 展示情報 */}
                {isExhibited && mockArtwork.exhibition && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                  >
                    <Card className="border-accent/30 bg-accent/5">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-2 mb-4">
                          <Building2 className="w-5 h-5 text-accent" />
                          <h3 className="text-base text-primary">展示先情報</h3>
                          <Badge className="bg-accent text-white ml-auto">展示中</Badge>
                        </div>
                        
                        <div className="space-y-3">
                          <div>
                            <p className="text-xs text-gray-500 mb-1">展示場所</p>
                            <p className="text-sm text-gray-900">{mockArtwork.exhibition.location}</p>
                            <p className="text-sm text-gray-900">{mockArtwork.exhibition.venueName}</p>
                          </div>

                          <Separator />

                          <div>
                            <p className="text-xs text-gray-500 mb-1">住所</p>
                            <p className="text-sm text-gray-900">{mockArtwork.exhibition.venueAddress}</p>
                          </div>

                          <Separator />

                          <div>
                            <p className="text-xs text-gray-500 mb-1">担当者</p>
                            <p className="text-sm text-gray-900">{mockArtwork.exhibition.contactName}</p>
                            <p className="text-xs text-gray-500 mt-1">{mockArtwork.exhibition.contactEmail}</p>
                            <p className="text-xs text-gray-500">{mockArtwork.exhibition.contactPhone}</p>
                          </div>

                          <Separator />

                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <p className="text-xs text-gray-500 mb-1">展示開始日</p>
                              <p className="text-sm text-gray-900">{mockArtwork.exhibition.startDate}</p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500 mb-1">展示期間</p>
                              <p className="text-sm text-gray-900">{exhibitionDays}日</p>
                            </div>
                          </div>

                          <Separator />

                          <div>
                            <p className="text-xs text-gray-500 mb-1">QRスキャン回数</p>
                            <div className="flex items-center gap-2">
                              <Eye className="w-4 h-4 text-accent" />
                              <p className="text-lg text-primary">{mockArtwork.exhibition.qrScans}回</p>
                            </div>
                          </div>
                        </div>

                        <Button
                          variant="outline"
                          className="w-full mt-4 border-red-300 text-red-600 hover:bg-red-50 hover:text-red-700"
                          onClick={handleRecall}
                        >
                          <Package className="w-4 h-4 mr-2" />
                          作品を回収する
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                )}

                {/* 未公開の場合 */}
                {isDraft && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                  >
                    <Card className="border-gray-300 bg-gray-50">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-2 mb-3">
                          <Badge className="bg-gray-500 text-white">未公開</Badge>
                        </div>
                        <p className="text-sm text-gray-700 mb-4">
                          この作品はまだオンライン公開されていません。法人ギャラリーに掲載して、より多くの人に見てもらいましょう。
                        </p>
                        <Button
                          className="w-full bg-primary hover:bg-primary/90"
                          onClick={handlePublishOnline}
                        >
                          <Eye className="w-4 h-4 mr-2" />
                          オンライン公開する
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                )}

                {/* オンライン公開中の場合 */}
                {isPublished && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                  >
                    <Card className="border-green-300 bg-green-50">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-2 mb-3">
                          <Badge className="bg-green-500 text-white">オンライン公開中</Badge>
                        </div>
                        <p className="text-sm text-gray-700 mb-4">
                          この作品は法人ギャラリーに公開されています。法人がこの作品を選んで展示することができます。
                        </p>
                        <Button
                          variant="outline"
                          className="w-full border-gray-300"
                          onClick={handleUnpublish}
                        >
                          <Eye className="w-4 h-4 mr-2" />
                          未公開する
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                )}

                {/* 回収済みの場合 */}
                {isReturned && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                  >
                    <Card className="border-gray-300 bg-gray-50">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-2 mb-3">
                          <Badge className="bg-gray-500 text-white">回収済み</Badge>
                        </div>
                        <p className="text-sm text-gray-700 mb-4">
                          この作品は展示先から回収されています。再度オンライン公開することができます。
                        </p>
                        <Button
                          className="w-full bg-primary hover:bg-primary/90"
                          onClick={handlePublishOnline}
                        >
                          <Eye className="w-4 h-4 mr-2" />
                          オンライン公開する
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                )}

                {/* 売却済みの場合 */}
                {isSold && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                  >
                    <Card className="border-blue-300 bg-blue-50">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-2 mb-3">
                          <Badge className="bg-blue-500 text-white">売却済み</Badge>
                        </div>
                        <p className="text-sm text-gray-700 mb-2">
                          この作品は売却済みです。おめでとうございます！
                        </p>
                        <p className="text-xs text-gray-600">
                          売却済みの作品は編集や回収ができません。
                        </p>
                      </CardContent>
                    </Card>
                  </motion.div>
                )}
              </div>
            </div>

            {/* 右側：編集フォーム */}
            <div className="lg:col-span-2">
              {/* 売却済みの場合はフォームを表示しない */}
              {!isSold ? (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* 作品画像 */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <ImageIcon className="w-5 h-5 text-accent" />
                        作品画像
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="image">画像をアップロード</Label>
                          <div className="mt-2">
                            <Input
                              id="image"
                              type="file"
                              accept="image/*"
                              onChange={handleImageChange}
                              className="cursor-pointer"
                            />
                          </div>
                          <p className="text-xs text-gray-500 mt-2">
                            推奨サイズ: 1000 × 1000 px以上、JPEG または PNG形式
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* 基本情報 */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                >
                  <Card>
                    <CardHeader>
                      <CardTitle>基本情報</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <Label htmlFor="title">作品タイトル *</Label>
                        <Input
                          id="title"
                          {...register("title", { required: true })}
                          className="mt-2"
                          placeholder="例: 夏の思い出"
                        />
                        {errors.title && (
                          <p className="text-sm text-red-500 mt-1">タイトルを入力してください</p>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="price">販売価格（円） *</Label>
                          <Input
                            id="price"
                            type="number"
                            {...register("price", { required: true, min: 0 })}
                            className="mt-2"
                            placeholder="50000"
                          />
                          {errors.price && (
                            <p className="text-sm text-red-500 mt-1">価格を入力してください</p>
                          )}
                        </div>

                        <div>
                          <Label htmlFor="year">制作年 *</Label>
                          <Input
                            id="year"
                            type="number"
                            {...register("year", { required: true, min: 1900, max: 2100 })}
                            className="mt-2"
                            placeholder="2024"
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="technique">技法 *</Label>
                        <Select
                          value={formData.technique}
                          onValueChange={(value) => setValue("technique", value)}
                        >
                          <SelectTrigger className="mt-2">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="oil">油彩</SelectItem>
                            <SelectItem value="acrylic">アクリル</SelectItem>
                            <SelectItem value="watercolor">水彩</SelectItem>
                            <SelectItem value="mixed-media">ミクストメディア</SelectItem>
                            <SelectItem value="digital">デジタル</SelectItem>
                            <SelectItem value="other">その他</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="description">作品の説明</Label>
                        <Textarea
                          id="description"
                          {...register("description")}
                          className="mt-2"
                          rows={4}
                          placeholder="作品のコンセプトや制作背景などを記入してください"
                        />
                      </div>

                      <div>
                        <Label htmlFor="tags">タグ（カンマ区切り）</Label>
                        <Input
                          id="tags"
                          {...register("tags")}
                          className="mt-2"
                          placeholder="例: 風景, モダン, 夏"
                        />
                        <p className="text-xs text-gray-500 mt-1">
                          複数のタグをカンマで区切って入力してください
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* サイズ */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  <Card>
                    <CardHeader>
                      <CardTitle>サイズ</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor="width">幅（cm） *</Label>
                          <Input
                            id="width"
                            type="number"
                            step="0.1"
                            {...register("width", { required: true, min: 0 })}
                            className="mt-2"
                            placeholder="72.7"
                          />
                        </div>
                        <div>
                          <Label htmlFor="height">高さ（cm） *</Label>
                          <Input
                            id="height"
                            type="number"
                            step="0.1"
                            {...register("height", { required: true, min: 0 })}
                            className="mt-2"
                            placeholder="53.0"
                          />
                        </div>
                        <div>
                          <Label htmlFor="depth">奥行き（cm） *</Label>
                          <Input
                            id="depth"
                            type="number"
                            step="0.1"
                            {...register("depth", { required: true, min: 0 })}
                            className="mt-2"
                            placeholder="2.0"
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* テーマ */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                >
                  <Card>
                    <CardHeader>
                      <CardTitle>テーマ</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Label htmlFor="theme">作品のテーマを選択してください *</Label>
                      <Select
                        value={formData.theme}
                        onValueChange={(value) => setValue("theme", value)}
                      >
                        <SelectTrigger className="mt-2">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="summer-landscape">夏の風景</SelectItem>
                          <SelectItem value="urban">都市</SelectItem>
                          <SelectItem value="nature">自然</SelectItem>
                          <SelectItem value="abstract">抽象</SelectItem>
                          <SelectItem value="portrait">人物</SelectItem>
                          <SelectItem value="still-life">静物</SelectItem>
                          <SelectItem value="other">その他</SelectItem>
                        </SelectContent>
                      </Select>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* 保存ボタン */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  className="flex gap-4"
                >
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    onClick={handleClose}
                    className="flex-1"
                  >
                    キャンセル
                  </Button>
                  <Button
                    type="submit"
                    size="lg"
                    className="flex-1 bg-primary hover:bg-primary/90"
                  >
                    <Save className="w-5 h-5 mr-2" />
                    変更を保存
                  </Button>
                </motion.div>
              </form>
              ) : (
                /* 売却済みの場合は読み取り専用の情報表示 */
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        作品情報
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-gray-500 mb-1">作品名</p>
                          <p className="text-base text-gray-900">{mockArtwork.title}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500 mb-1">価格</p>
                          <p className="text-base text-gray-900">¥{mockArtwork.price.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500 mb-1">技法</p>
                          <p className="text-base text-gray-900">{mockArtwork.technique}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500 mb-1">制作年</p>
                          <p className="text-base text-gray-900">{mockArtwork.year}年</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500 mb-1">サイズ</p>
                          <p className="text-base text-gray-900">
                            {mockArtwork.width} × {mockArtwork.height} × {mockArtwork.depth} cm
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500 mb-1">重量</p>
                          <p className="text-base text-gray-900">{mockArtwork.weight} kg</p>
                        </div>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 mb-1">説明</p>
                        <p className="text-base text-gray-900">{mockArtwork.description}</p>
                      </div>
                      <div className="pt-4">
                        <Button
                          variant="outline"
                          size="lg"
                          onClick={handleClose}
                          className="w-full"
                        >
                          閉じる
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}