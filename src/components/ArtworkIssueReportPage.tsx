import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "motion/react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Checkbox } from "./ui/checkbox";
import { toast } from "sonner@2.0.3";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ArrowLeft, AlertCircle, Camera, Upload, X, CheckCircle2, Phone, Mail } from "lucide-react";

// モックデータ
const MOCK_ARTWORK = {
  id: "art-001",
  title: "青の記憶",
  artist: "山田太郎",
  image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&h=600&fit=crop",
  displayStartDate: "2024年10月1日",
  location: "1階エントランス"
};

export function ArtworkIssueReportPage() {
  const navigate = useNavigate();
  const { spaceId } = useParams();
  const [issueType, setIssueType] = useState("");
  const [issueDescription, setIssueDescription] = useState("");
  const [discoveryDate, setDiscoveryDate] = useState("");
  const [images, setImages] = useState<File[]>([]);
  const [agreedToReport, setAgreedToReport] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (images.length + files.length > 5) {
      toast.error("画像は最大5枚までアップロードできます");
      return;
    }
    setImages([...images, ...files]);
  };

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!issueType) {
      toast.error("不具合の種類を選択してください");
      return;
    }
    
    if (!issueDescription.trim()) {
      toast.error("詳細な状況を記入してください");
      return;
    }

    if (!discoveryDate) {
      toast.error("発見日時を入力してください");
      return;
    }
    
    if (!agreedToReport) {
      toast.error("報告内容の確認に同意してください");
      return;
    }

    setIsSubmitting(true);
    
    // TODO: API呼び出し
    setTimeout(() => {
      setIsSubmitting(false);
      // 確認ページに遷移
      navigate(`/artwork-issue-report-confirmation/${spaceId}`, {
        state: {
          artwork: MOCK_ARTWORK,
          issueType,
          issueDescription,
          discoveryDate
        }
      });
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-4xl mx-auto px-4 py-12">
        {/* ヘッダー */}
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={() => navigate(`/corporate-space/${spaceId}`)}
            className="mb-4 gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            スペース詳細に戻る
          </Button>
          
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
              <AlertCircle className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <h1 className="text-3xl text-[#3A3A3A] mb-2">破損・不具合の報告</h1>
              <p className="text-gray-600">
                作品の破損や不具合を発見した場合は、速やかにご報告ください
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* 対象作品 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>報告対象の作品</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-6">
                  <div className="w-40 h-40 rounded-lg overflow-hidden flex-shrink-0">
                    <ImageWithFallback
                      src={MOCK_ARTWORK.image}
                      alt={MOCK_ARTWORK.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-grow space-y-2">
                    <div>
                      <h3 className="text-lg text-[#3A3A3A] mb-1">{MOCK_ARTWORK.title}</h3>
                      <p className="text-gray-600">{MOCK_ARTWORK.artist}</p>
                    </div>
                    <div className="text-sm text-gray-600">
                      <p>展示場所：{MOCK_ARTWORK.location}</p>
                      <p>展示開始：{MOCK_ARTWORK.displayStartDate}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* 不具合の種類 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>不具合の種類</CardTitle>
                <CardDescription>該当する種類を選択してください</CardDescription>
              </CardHeader>
              <CardContent>
                <RadioGroup value={issueType} onValueChange={setIssueType}>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 p-3 rounded-lg border hover:bg-gray-50 transition-colors">
                      <RadioGroupItem value="damage" id="damage" />
                      <Label htmlFor="damage" className="flex-grow cursor-pointer">
                        作品の破損（キズ、ひび割れ等）
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3 p-3 rounded-lg border hover:bg-gray-50 transition-colors">
                      <RadioGroupItem value="stain" id="stain" />
                      <Label htmlFor="stain" className="flex-grow cursor-pointer">
                        汚れ・変色
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3 p-3 rounded-lg border hover:bg-gray-50 transition-colors">
                      <RadioGroupItem value="frame" id="frame" />
                      <Label htmlFor="frame" className="flex-grow cursor-pointer">
                        額装・フレームの問題
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3 p-3 rounded-lg border hover:bg-gray-50 transition-colors">
                      <RadioGroupItem value="delivery" id="delivery" />
                      <Label htmlFor="delivery" className="flex-grow cursor-pointer">
                        配送時の破損
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3 p-3 rounded-lg border hover:bg-gray-50 transition-colors">
                      <RadioGroupItem value="other" id="other" />
                      <Label htmlFor="other" className="flex-grow cursor-pointer">
                        その他
                      </Label>
                    </div>
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>
          </motion.div>

          {/* 発見日時 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>不具合を発見した日時</CardTitle>
              </CardHeader>
              <CardContent>
                <input
                  type="datetime-local"
                  value={discoveryDate}
                  onChange={(e) => setDiscoveryDate(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </CardContent>
            </Card>
          </motion.div>

          {/* 詳細な状況 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>詳細な状況</CardTitle>
                <CardDescription>できるだけ具体的にご記入ください</CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea
                  value={issueDescription}
                  onChange={(e) => setIssueDescription(e.target.value)}
                  placeholder="例：作品の左下に約3cmのひび割れを発見しました。昨日の時点では確認できなかったため、本日発生したものと思われます。"
                  className="min-h-[150px] resize-none"
                />
              </CardContent>
            </Card>
          </motion.div>

          {/* 写真のアップロード */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Camera className="w-5 h-5 text-accent" />
                  写真のアップロード
                </CardTitle>
                <CardDescription>
                  不具合の状況がわかる写真を添付してください（最大5枚）
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* アップロードされた画像のプレビュー */}
                {images.length > 0 && (
                  <div className="grid grid-cols-3 gap-4">
                    {images.map((image, index) => (
                      <div key={index} className="relative aspect-square rounded-lg overflow-hidden bg-gray-100">
                        <img
                          src={URL.createObjectURL(image)}
                          alt={`Upload ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => removeImage(index)}
                          className="absolute top-2 right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* アップロードボタン */}
                {images.length < 5 && (
                  <label className="block">
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-accent hover:bg-accent/5 transition-colors cursor-pointer">
                      <Upload className="w-8 h-8 text-gray-400 mx-auto mb-3" />
                      <p className="text-sm text-gray-600 mb-1">
                        クリックして写真を選択
                      </p>
                      <p className="text-xs text-gray-500">
                        PNG, JPG, JPEG（最大5枚）
                      </p>
                    </div>
                  </label>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* 重要事項 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <Card className="border-red-200 bg-red-50/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-red-700">
                  <AlertCircle className="w-5 h-5" />
                  重要事項
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3 text-sm text-gray-700">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 mt-0.5 text-red-600 flex-shrink-0" />
                    <p>報告後、担当者が<strong>24時間以内</strong>にご連絡いたします</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 mt-0.5 text-red-600 flex-shrink-0" />
                    <p>状況確認のため、追加の情報提供をお願いする場合があります</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 mt-0.5 text-red-600 flex-shrink-0" />
                    <p>破損の程度によっては、作品の返却・交換を行います</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 mt-0.5 text-red-600 flex-shrink-0" />
                    <p>緊急の場合は、下記の連絡先に直接お電話ください</p>
                  </div>
                </div>

                <div className="pt-3 border-t border-red-200">
                  <p className="text-sm text-gray-700 mb-3">緊急連絡先</p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <Phone className="w-4 h-4 text-red-600" />
                      <span className="text-red-700">03-1234-5678</span>
                      <span className="text-gray-600">（平日 9:00-18:00）</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Mail className="w-4 h-4 text-red-600" />
                      <span className="text-red-700">emergency@mgj.example.com</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-red-200">
                  <div className="flex items-start gap-3">
                    <Checkbox
                      id="report"
                      checked={agreedToReport}
                      onCheckedChange={(checked) => setAgreedToReport(checked as boolean)}
                    />
                    <Label htmlFor="report" className="cursor-pointer leading-relaxed">
                      上記の内容を確認し、報告内容に間違いがないことを確認しました
                    </Label>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* アクションボタン */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex gap-4 justify-end"
          >
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate(`/corporate-space/${spaceId}`)}
              disabled={isSubmitting}
            >
              キャンセル
            </Button>
            <Button
              type="submit"
              disabled={!issueType || !issueDescription.trim() || !discoveryDate || !agreedToReport || isSubmitting}
              className="bg-red-600 hover:bg-red-700 text-white min-w-[160px]"
            >
              {isSubmitting ? "送信中..." : "報告を送信"}
            </Button>
          </motion.div>
        </form>
      </main>

      <Footer />
    </div>
  );
}
