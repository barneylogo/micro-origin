import { useState, useEffect } from "react";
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
import { ArrowLeft, AlertCircle, Flag, Shield, ExternalLink } from "lucide-react";

// モックデータ - 通報対象の作品
const MOCK_ARTWORK = {
  id: "1",
  title: "夏の思い出",
  artist: "山田 美咲",
  image: "https://images.unsplash.com/photo-1681235014294-588fea095706?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMHBhaW50aW5nJTIwYXJ0fGVufDF8fHx8MTc2MTE3NzAwOHww&ixlib=rb-4.1.0&q=80&w=1080",
};

const REPORT_REASONS = [
  {
    value: "copyright",
    label: "著作権侵害",
    description: "この作品は他者の著作物を無断で使用している可能性があります"
  },
  {
    value: "ai_undisclosed",
    label: "AI生成物の未明示",
    description: "AI技術を使用して生成された作品であるにも関わらず、明示されていません"
  },
  {
    value: "inappropriate",
    label: "不適切な内容",
    description: "過度に暴力的・性的な表現など、公的空間への展示に不適切な内容が含まれます"
  },
  {
    value: "offensive",
    label: "差別的・攻撃的な表現",
    description: "特定の人種、性別、宗教などに対する差別的・攻撃的な表現が含まれます"
  },
  {
    value: "fake",
    label: "虚偽情報",
    description: "作品の説明や制作者情報に虚偽が含まれている可能性があります"
  },
  {
    value: "other",
    label: "その他",
    description: "上記に当てはまらない理由"
  }
];

export function ArtworkReportPage() {
  const navigate = useNavigate();
  const { artworkId } = useParams();
  const [reportReason, setReportReason] = useState("");
  const [reportDetails, setReportDetails] = useState("");
  const [agreedToPolicy, setAgreedToPolicy] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ページ遷移時に一番上にスクロール
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!reportReason) {
      toast.error("通報理由を選択してください");
      return;
    }

    if (!reportDetails.trim()) {
      toast.error("詳細説明を入力してください");
      return;
    }

    if (!agreedToPolicy) {
      toast.error("通報ポリシーに同意してください");
      return;
    }

    setIsSubmitting(true);

    // モック送信処理
    setTimeout(() => {
      console.log("通報送信:", {
        artworkId,
        reason: reportReason,
        details: reportDetails,
        timestamp: new Date().toISOString()
      });

      toast.success("通報を受け付けました");
      setIsSubmitting(false);

      // 完了ページへ遷移
      navigate("/report-complete", { 
        state: { 
          artworkTitle: MOCK_ARTWORK.title,
          reportReason: REPORT_REASONS.find(r => r.value === reportReason)?.label 
        } 
      });
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-cream/30 via-white to-gray-50">
      <Header />

      <div className="pt-24 pb-20">
        <div className="container mx-auto px-6 max-w-4xl">
          {/* 戻るボタン */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <Button
              variant="ghost"
              onClick={() => navigate(-1)}
              className="gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              作品ページに戻る
            </Button>
          </motion.div>

          {/* ヘッダー */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-12"
          >
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-red-100 to-orange-100 mb-6">
                <Flag className="w-8 h-8 text-red-600" />
              </div>
              <h1 className="text-4xl md:text-5xl text-primary mb-4">
                作品の通報
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
                不適切な作品を発見された場合は、こちらからご報告ください。<br />
                いただいた通報は、MGJ運営チームが確認し、適切に対応いたします。
              </p>
            </div>

            {/* 通報対象の作品情報 */}
            <Card className="border-2 border-gray-200">
              <CardHeader className="bg-gray-50">
                <CardTitle className="text-lg">通報対象の作品</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="flex gap-6 items-start">
                  <div className="relative w-32 h-32 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
                    <ImageWithFallback
                      src={MOCK_ARTWORK.image}
                      alt={MOCK_ARTWORK.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-xl text-primary mb-2">{MOCK_ARTWORK.title}</h3>
                    <p className="text-gray-600">アーティスト：{MOCK_ARTWORK.artist}</p>
                    <p className="text-sm text-gray-500 mt-2">ID: {MOCK_ARTWORK.id}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* 通報フォーム */}
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            onSubmit={handleSubmit}
            className="space-y-8"
          >
            <Card className="shadow-xl border-2">
              <CardHeader className="border-b bg-gradient-to-r from-gray-50 to-white">
                <CardTitle className="text-2xl">通報内容</CardTitle>
                <CardDescription className="text-base">
                  通報理由と詳細をご記入ください
                </CardDescription>
              </CardHeader>

              <CardContent className="p-8 space-y-8">
                {/* 重要な注意事項 */}
                <Card className="border-2 border-orange-200 bg-gradient-to-r from-orange-50/50 to-transparent">
                  <CardContent className="p-6">
                    <div className="flex gap-4">
                      <AlertCircle className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
                      <div className="space-y-3 text-sm text-gray-700 leading-relaxed">
                        <p>
                          <strong className="text-orange-700">通報前にご確認ください：</strong>
                        </p>
                        <ul className="list-disc list-inside space-y-2 ml-4">
                          <li>虚偽の通報や悪意のある通報は禁止されています</li>
                          <li>通報内容は慎重に審査されます</li>
                          <li>通報者の情報は適切に保護されます</li>
                          <li>詳しくは<a href="/report-policy" target="_blank" className="text-primary hover:underline">通報・削除ポリシー</a>をご確認ください</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* 通報理由の選択 */}
                <div className="space-y-4">
                  <div className="border-l-4 border-l-red-500 pl-4">
                    <h3 className="text-xl text-primary mb-1">
                      通報理由 <span className="text-red-500">*</span>
                    </h3>
                    <p className="text-sm text-gray-600">該当する理由を1つ選択してください</p>
                  </div>

                  <RadioGroup value={reportReason} onValueChange={setReportReason}>
                    <div className="space-y-3">
                      {REPORT_REASONS.map((reason) => (
                        <div
                          key={reason.value}
                          className={`flex items-start space-x-3 p-4 rounded-lg border-2 transition-all ${
                            reportReason === reason.value
                              ? "border-red-500 bg-red-50"
                              : "border-gray-200 bg-white hover:border-red-200"
                          }`}
                        >
                          <RadioGroupItem value={reason.value} id={reason.value} className="mt-1" />
                          <Label
                            htmlFor={reason.value}
                            className="flex-grow cursor-pointer"
                          >
                            <div>
                              <p className="mb-1">{reason.label}</p>
                              <p className="text-sm text-gray-600">{reason.description}</p>
                            </div>
                          </Label>
                        </div>
                      ))}
                    </div>
                  </RadioGroup>
                </div>

                {/* 詳細説明 */}
                <div className="space-y-4">
                  <div className="border-l-4 border-l-primary pl-4">
                    <h3 className="text-xl text-primary mb-1">
                      詳細説明 <span className="text-red-500">*</span>
                    </h3>
                    <p className="text-sm text-gray-600">具体的な問題点や根拠をご記入ください</p>
                  </div>

                  <Textarea
                    placeholder="例：この作品は〇〇というアーティストの作品「××」と酷似しており、著作権を侵害している可能性があります。&#10;&#10;できるだけ具体的にご記入いただくと、より迅速な対応が可能です。"
                    value={reportDetails}
                    onChange={(e) => setReportDetails(e.target.value)}
                    className="min-h-[200px] bg-white resize-y"
                  />
                  <p className="text-xs text-gray-500">
                    ※ 可能な限り、具体的な証拠や情報源を含めてください
                  </p>
                </div>

                {/* 通報ポリシーへの同意 */}
                <div className="space-y-4">
                  <Card className="border-2 border-gray-200 bg-gray-50">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <Checkbox
                          id="agree-policy"
                          checked={agreedToPolicy}
                          onCheckedChange={(checked) => setAgreedToPolicy(checked as boolean)}
                          className="mt-1"
                        />
                        <label
                          htmlFor="agree-policy"
                          className="flex-grow text-gray-700 leading-relaxed cursor-pointer"
                        >
                          <a 
                            href="/report-policy" 
                            target="_blank"
                            className="text-primary hover:underline inline-flex items-center gap-1"
                          >
                            通報・削除ポリシー
                            <ExternalLink className="w-3 h-3" />
                          </a>
                          を確認し、虚偽の通報や悪意のある通報を行わないことに同意します
                        </label>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>

            {/* 送信ボタン */}
            <div className="flex flex-col items-center gap-6">
              <Card className="w-full border-2 border-blue-200 bg-gradient-to-r from-blue-50 to-transparent">
                <CardContent className="p-8">
                  <div className="flex gap-4">
                    <Shield className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                    <div className="space-y-3 text-sm text-gray-700 leading-relaxed">
                      <p><strong className="text-blue-700">通報後の流れ：</strong></p>
                      <ol className="list-decimal list-inside space-y-2 ml-4">
                        <li>MGJ運営チームが通報内容を確認します（通常1〜3営業日）</li>
                        <li>必要に応じて追加の調査を行います</li>
                        <li>規約違反が確認された場合、作品の削除やアカウント停止などの措置を取ります</li>
                        <li>通報者への結果の通知は、プライバシー保護のため行っておりません</li>
                      </ol>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Button
                type="submit"
                size="lg"
                disabled={!reportReason || !reportDetails.trim() || !agreedToPolicy || isSubmitting}
                className={`w-full md:w-auto md:min-w-[300px] h-14 text-lg ${
                  reportReason && reportDetails.trim() && agreedToPolicy && !isSubmitting
                    ? "bg-red-600 hover:bg-red-700"
                    : "bg-gray-300 cursor-not-allowed"
                }`}
              >
                {isSubmitting ? (
                  "送信中..."
                ) : (
                  <>
                    <Flag className="mr-2 w-5 h-5" />
                    通報を送信する
                  </>
                )}
              </Button>

              <p className="text-sm text-gray-500 text-center">
                お困りの際は
                <a href="mailto:support@microgalleryjapan.com" className="text-primary hover:underline mx-1">
                  support@microgalleryjapan.com
                </a>
                までお問い合わせください
              </p>
            </div>
          </motion.form>
        </div>
      </div>

      <Footer />
    </div>
  );
}
