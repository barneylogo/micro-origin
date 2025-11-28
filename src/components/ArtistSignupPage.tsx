import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Progress } from "./ui/progress";
import { Checkbox } from "./ui/checkbox";
import { Heart, ArrowRight, User, Mail, Phone, Lock, CheckCircle, ArrowLeft, Shield, Sparkles, AlertCircle, Flag } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { RecaptchaBadge } from "./RecaptchaBadge";

const STEPS = [
  { id: 1, title: "基本情報", description: "アカウント情報の入力" }
];

export function ArtistSignupPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);

  // Step 1: 基本情報
  const [name, setName] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // 同意チェックボックス
  const [agreeCopyright, setAgreeCopyright] = useState(false);
  const [agreeAI, setAgreeAI] = useState(false);
  const [agreeCommercial, setAgreeCommercial] = useState(false);
  const [agreeReport, setAgreeReport] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentStep]);

  // デバッグ用：ボタンの有効化条件をログ出力
  const isButtonEnabled = agreeCopyright && agreeAI && agreeCommercial && agreeReport && name && email && password && password === confirmPassword;
  
  useEffect(() => {
    console.log("Button enabled:", isButtonEnabled);
    console.log("Agreements:", { agreeCopyright, agreeAI, agreeCommercial, agreeReport });
    console.log("Fields:", { name: !!name, email: !!email, password: !!password, passwordMatch: password === confirmPassword });
  }, [agreeCopyright, agreeAI, agreeCommercial, agreeReport, name, email, password, confirmPassword, isButtonEnabled]);

  const progress = (currentStep / STEPS.length) * 100;

  const handleNext = () => {
    if (currentStep < STEPS.length) {
      setCurrentStep(currentStep + 1);
    } else {
      handleSubmit();
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    // フォームデータを保存してからウェルカムページへ
    console.log("Artist registration data:", {
      name,
      birthDate,
      email,
      phone,
      password,
      agreements: {
        copyright: agreeCopyright,
        ai: agreeAI,
        commercial: agreeCommercial,
        report: agreeReport
      }
    });
    
    // AuthContextを使ってログイン
    login("artist", {
      name: name,
      email: email
    });
    
    navigate("/signup/artist/welcome");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-cream/30 via-white to-gray-50">
      <Header />

      <div className="pt-24 pb-20">
        <div className="container mx-auto px-6 max-w-4xl">
          {/* ウェルカムメッセージ */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-12 text-center"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-accent/20 to-primary/20 mb-6">
              <Heart className="w-8 h-8 text-accent" />
            </div>
            <h1 className="text-4xl md:text-5xl text-primary mb-4">
              ようこそ、マイクロギャラリーへ
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
              あなたの作品を待っている人がいます。<br />
              まずは、あなたのことを教えてください。
            </p>
          </motion.div>

          {/* プログレスバー */}
          <Card className="bg-white mb-8">
            <CardContent className="pt-6">
              <div className="mb-6">
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-gray-600">
                    ステップ {currentStep} / {STEPS.length}
                  </span>
                  <span className="text-sm text-accent">{Math.round(progress)}%</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                {STEPS.map((step) => (
                  <div
                    key={step.id}
                    className={`text-center transition-all ${
                      step.id === currentStep
                        ? "opacity-100"
                        : step.id < currentStep
                        ? "opacity-70"
                        : "opacity-40"
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2 transition-colors ${
                        step.id < currentStep
                          ? "bg-green-500 text-white"
                          : step.id === currentStep
                          ? "bg-accent text-white"
                          : "bg-gray-200 text-gray-500"
                      }`}
                    >
                      {step.id < currentStep ? (
                        <CheckCircle className="w-5 h-5" />
                      ) : (
                        <span>{step.id}</span>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm text-primary mb-1">{step.title}</p>
                    <p className="text-xs text-gray-500 hidden sm:block">{step.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* フォーム */}
          <AnimatePresence mode="wait">
            {currentStep === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <Card className="bg-white shadow-xl border-2">
                  <CardHeader className="border-b bg-gradient-to-r from-gray-50 to-white">
                    <CardTitle className="flex items-center gap-2">
                      <User className="w-6 h-6 text-accent" />
                      基本情報
                    </CardTitle>
                    <CardDescription className="text-base">
                      アカウント作成に必要な情報を入力してください
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="p-8 space-y-6">
                    {/* 名前 */}
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-base flex items-center gap-2">
                        <User className="w-4 h-4 text-accent" />
                        お名前
                      </Label>
                      <input
                        id="name"
                        type="text"
                        placeholder="山田 太郎"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="flex h-12 w-full rounded-md border border-input bg-white px-3 py-1 text-base transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                      />
                    </div>

                    {/* 生年月日 */}
                    <div className="space-y-2">
                      <Label htmlFor="birthDate" className="text-base">
                        生年月日
                      </Label>
                      <input
                        id="birthDate"
                        type="date"
                        value={birthDate}
                        onChange={(e) => setBirthDate(e.target.value)}
                        className="flex h-12 w-full rounded-md border border-input bg-white px-3 py-1 text-base transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                      />
                    </div>

                    {/* メールアドレス */}
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-base flex items-center gap-2">
                        <Mail className="w-4 h-4 text-accent" />
                        メールアドレス
                      </Label>
                      <input
                        id="email"
                        type="email"
                        placeholder="example@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="flex h-12 w-full rounded-md border border-input bg-white px-3 py-1 text-base transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                      />
                      <p className="text-xs text-gray-500">※ サイト上では非公開です</p>
                    </div>

                    {/* 電話番号 */}
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-base flex items-center gap-2">
                        <Phone className="w-4 h-4 text-accent" />
                        電話番号
                      </Label>
                      <input
                        id="phone"
                        type="tel"
                        placeholder="090-1234-5678"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="flex h-12 w-full rounded-md border border-input bg-white px-3 py-1 text-base transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                      />
                      <p className="text-xs text-gray-500">※ サイト上では非公開です</p>
                    </div>

                    {/* パスワード */}
                    <div className="space-y-2">
                      <Label htmlFor="password" className="text-base flex items-center gap-2">
                        <Lock className="w-4 h-4 text-accent" />
                        パスワード
                      </Label>
                      <input
                        id="password"
                        type="password"
                        placeholder="8文字以上"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="flex h-12 w-full rounded-md border border-input bg-white px-3 py-1 text-base transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                      />
                    </div>

                    {/* パスワード確認 */}
                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword" className="text-base flex items-center gap-2">
                        <Lock className="w-4 h-4 text-accent" />
                        パスワード（確認）
                      </Label>
                      <input
                        id="confirmPassword"
                        type="password"
                        placeholder="パスワードを再入力"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="flex h-12 w-full rounded-md border border-input bg-white px-3 py-1 text-base transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                      />
                      {confirmPassword && password !== confirmPassword && (
                        <p className="text-sm text-red-500">パスワードが一致しません</p>
                      )}
                    </div>

                    {/* 利用規約への同意 */}
                    <div className="pt-6 border-t space-y-6">
                      <h3 className="text-lg text-primary flex items-center gap-2">
                        <Shield className="w-5 h-5" />
                        利用規約への同意（必須）
                      </h3>
                      <p className="text-sm text-gray-600">
                        以下の項目について、内容を確認の上、同意いただく必要があります。
                      </p>

                      {/* 著作権保証 */}
                      <div 
                        className="flex items-start gap-3 p-4 bg-blue-50/50 rounded-lg border border-blue-200 cursor-pointer hover:bg-blue-100/50 transition-colors"
                        onClick={() => setAgreeCopyright(!agreeCopyright)}
                      >
                        <Checkbox
                          id="agreeCopyright"
                          checked={agreeCopyright}
                          onCheckedChange={(checked) => setAgreeCopyright(checked as boolean)}
                          className="mt-1 pointer-events-none"
                        />
                        <div className="flex-1">
                          <Label htmlFor="agreeCopyright" className="cursor-pointer text-base flex items-center gap-2 pointer-events-none">
                            <Shield className="w-4 h-4 text-blue-600" />
                            著作権保証
                          </Label>
                          <p className="text-sm text-gray-600 mt-1">
                            登録する作品が自己のオリジナル作品であり、第三者の著作権・知的財産権を侵害していないことを保証します。
                          </p>
                        </div>
                      </div>

                      {/* AI生成物の明示義務 */}
                      <div 
                        className="flex items-start gap-3 p-4 bg-purple-50/50 rounded-lg border border-purple-200 cursor-pointer hover:bg-purple-100/50 transition-colors"
                        onClick={() => setAgreeAI(!agreeAI)}
                      >
                        <Checkbox
                          id="agreeAI"
                          checked={agreeAI}
                          onCheckedChange={(checked) => setAgreeAI(checked as boolean)}
                          className="mt-1 pointer-events-none"
                        />
                        <div className="flex-1">
                          <Label htmlFor="agreeAI" className="cursor-pointer text-base flex items-center gap-2 pointer-events-none">
                            <Sparkles className="w-4 h-4 text-purple-600" />
                            AI生成物の明示義務
                          </Label>
                          <p className="text-sm text-gray-600 mt-1">
                            AI技術を使用して生成・加工した作品を投稿する場合、必ず「AI生成作品」フラグをONにすることに同意します。
                          </p>
                        </div>
                      </div>

                      {/* 商用利用許可 */}
                      <div 
                        className="flex items-start gap-3 p-4 bg-green-50/50 rounded-lg border border-green-200 cursor-pointer hover:bg-green-100/50 transition-colors"
                        onClick={() => setAgreeCommercial(!agreeCommercial)}
                      >
                        <Checkbox
                          id="agreeCommercial"
                          checked={agreeCommercial}
                          onCheckedChange={(checked) => setAgreeCommercial(checked as boolean)}
                          className="mt-1 pointer-events-none"
                        />
                        <div className="flex-1">
                          <Label htmlFor="agreeCommercial" className="cursor-pointer text-base flex items-center gap-2 pointer-events-none">
                            <AlertCircle className="w-4 h-4 text-green-600" />
                            商用利用許可
                          </Label>
                          <p className="text-sm text-gray-600 mt-1">
                            作品の販売・展示・リースを許可し、マイクロギャラリープラットフォーム上での作品画像掲載に同意します。
                          </p>
                        </div>
                      </div>

                      {/* 通報・削除ポリシー */}
                      <div 
                        className="flex items-start gap-3 p-4 bg-orange-50/50 rounded-lg border border-orange-200 cursor-pointer hover:bg-orange-100/50 transition-colors"
                        onClick={() => setAgreeReport(!agreeReport)}
                      >
                        <Checkbox
                          id="agreeReport"
                          checked={agreeReport}
                          onCheckedChange={(checked) => setAgreeReport(checked as boolean)}
                          className="mt-1 pointer-events-none"
                        />
                        <div className="flex-1">
                          <Label htmlFor="agreeReport" className="cursor-pointer text-base flex items-center gap-2 pointer-events-none">
                            <Flag className="w-4 h-4 text-orange-600" />
                            通報・削除ポリシー
                          </Label>
                          <p className="text-sm text-gray-600 mt-1">
                            利用規約違反の作品は通報・削除される可能性があること、およびMicro Galleryの通報・削除ポリシーに同意します。
                          </p>
                        </div>
                      </div>

                      {/* 全体同意の確認 */}
                      {!agreeCopyright || !agreeAI || !agreeCommercial || !agreeReport ? (
                        <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded">
                          <p className="text-sm text-red-700">
                            全ての項目に同意いただく必要があります。
                          </p>
                        </div>
                      ) : null}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ナビゲーションボタン */}
          <Card className="bg-white mt-6">
            <CardContent className="pt-6">
              {/* デバッグ情報（開発時のみ表示） */}
              <div className="mb-4 p-3 bg-gray-100 rounded text-xs font-mono">
                <div className="mb-2"><strong>同意状況:</strong></div>
                <div>著作権: {agreeCopyright ? '✓' : '✗'} / AI: {agreeAI ? '✓' : '✗'} / 商用: {agreeCommercial ? '✓' : '✗'} / 通報: {agreeReport ? '✓' : '✗'}</div>
                
                <div className="mt-3 mb-2"><strong>入力値（実際の値）:</strong></div>
                <div>名前: "{name}" ({name ? '✓' : '✗'})</div>
                <div>メール: "{email}" ({email ? '✓' : '✗'})</div>
                <div>パスワード: "{password}" ({password ? '✓' : '✗'})</div>
                <div>パスワード確認: "{confirmPassword}" ({confirmPassword ? '✓' : '✗'})</div>
                <div>パスワード一致: {password === confirmPassword ? '✓' : '✗'}</div>
                
                <div className="mt-3 p-2 bg-white rounded">
                  <strong>ボタン状態: {isButtonEnabled ? '✓ 有効' : '✗ 無効'}</strong>
                </div>
                
                {/* テスト用ボタン */}
                <div className="mt-3 p-2 bg-yellow-50 rounded border border-yellow-300">
                  <div className="mb-2 text-xs"><strong>テスト用:</strong></div>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setName("テスト太郎");
                      setEmail("test@example.com");
                      setPassword("testpass123");
                      setConfirmPassword("testpass123");
                    }}
                    className="text-xs h-7"
                  >
                    全フィールドを自動入力
                  </Button>
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <Button
                  variant="outline"
                  onClick={handleBack}
                  disabled={currentStep === 1}
                  className="px-6"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  戻る
                </Button>

                <Button
                  onClick={handleNext}
                  className="bg-primary hover:bg-primary/90 px-8 flex items-center justify-center gap-2"
                  disabled={!isButtonEnabled}
                >
                  <span>登録を完了する</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>

              {/* reCAPTCHA v3 バッジ */}
              <div className="mt-6 pt-6 border-t border-gray-100">
                <RecaptchaBadge />
              </div>
            </CardContent>
          </Card>

          {/* サポートメッセージ */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-12 text-center"
          >
            <Card className="bg-gradient-to-r from-cream/30 to-transparent border-0 shadow-none">
              <CardContent className="p-8">
                <p className="text-gray-600 leading-relaxed">
                  ご不明な点やご質問がございましたら、お気軽にお問い合わせください。<br />
                  <a href="mailto:support@microgalleryjapan.com" className="text-primary hover:underline">
                    support@microgalleryjapan.com
                  </a>
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
}