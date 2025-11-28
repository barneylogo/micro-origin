import { useState } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { useForm } from "react-hook-form@7.55.0";
import { Check, Upload, X } from "lucide-react";
import { toast } from "sonner@2.0.3";
import { InvisibleRecaptchaBadge } from "./InvisibleRecaptchaBadge";

type ContactFormData = {
  category: string;
  name: string;
  email: string;
  message: string;
  file?: FileList;
};

export function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>();

  const onSubmit = async (data: ContactFormData) => {
    // 実際の実装ではここでAPIリクエストを送信
    console.log("Form data:", data);
    console.log("Attached file:", selectedFile);

    // モック送信処理（2秒待機）
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsSubmitted(true);
    toast.success("お問い合わせを送信しました");
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // 画像ファイルのみ許可
      if (!file.type.startsWith("image/")) {
        toast.error("画像ファイルのみアップロード可能です");
        return;
      }
      // 5MB以下
      if (file.size > 5 * 1024 * 1024) {
        toast.error("ファイルサイズは5MB以下にしてください");
        return;
      }
      setSelectedFile(file);
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
  };

  const handleBackToForm = () => {
    setIsSubmitted(false);
    reset();
    setSelectedFile(null);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="pt-32 pb-24">
        <div className="max-w-[640px] mx-auto px-6">
          {!isSubmitted ? (
            <>
              {/* ヘッダー */}
              <div className="mb-12 text-center">
                <h1 className="text-3xl md:text-4xl mb-3 text-primary">お問い合わせ</h1>
                <p className="text-gray-500">
                  ご質問・ご相談など、お気軽にお問い合わせください。
                </p>
              </div>

              {/* フォーム */}
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                {/* お問い合わせ種別 */}
                <div>
                  <label htmlFor="category" className="block mb-2 text-gray-700">
                    お問い合わせ内容を選択してください
                    <span className="text-red-500 ml-1">*</span>
                  </label>
                  <select
                    id="category"
                    {...register("category", { required: "選択してください" })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-primary transition-colors bg-white"
                  >
                    <option value="">選択してください</option>
                    <option value="general">一般のお問い合わせ</option>
                    <option value="purchase">作品購入に関するお問い合わせ</option>
                    <option value="corporate">法人の方</option>
                    <option value="artist">アーティスト登録について</option>
                  </select>
                  {errors.category && (
                    <p className="mt-1 text-sm text-red-500">{errors.category.message}</p>
                  )}
                </div>

                {/* お名前 */}
                <div>
                  <label htmlFor="name" className="block mb-2 text-gray-700">
                    お名前
                    <span className="text-red-500 ml-1">*</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    {...register("name", { required: "必須項目です" })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-primary transition-colors"
                    placeholder="山田 太郎"
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>
                  )}
                </div>

                {/* メールアドレス */}
                <div>
                  <label htmlFor="email" className="block mb-2 text-gray-700">
                    メールアドレス
                    <span className="text-red-500 ml-1">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    {...register("email", {
                      required: "必須項目です",
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "正しい形式で入力してください",
                      },
                    })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-primary transition-colors"
                    placeholder="example@email.com"
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>
                  )}
                </div>

                {/* メッセージ */}
                <div>
                  <label htmlFor="message" className="block mb-2 text-gray-700">
                    お問い合わせ内容
                    <span className="text-red-500 ml-1">*</span>
                  </label>
                  <textarea
                    id="message"
                    rows={6}
                    {...register("message", { required: "必須項目です" })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-primary transition-colors resize-none"
                    placeholder="お問い合わせ内容をご記入ください"
                  />
                  {errors.message && (
                    <p className="mt-1 text-sm text-red-500">{errors.message.message}</p>
                  )}
                </div>

                {/* 添付ファイル */}
                <div>
                  <label className="block mb-2 text-gray-700">
                    添付ファイル（任意）
                  </label>
                  <div className="border-2 border-dashed border-gray-200 rounded-lg p-8 text-center hover:border-gray-300 transition-colors">
                    {selectedFile ? (
                      <div className="flex items-center justify-between bg-gray-50 px-4 py-3 rounded-lg">
                        <div className="flex items-center gap-3">
                          <Upload className="w-5 h-5 text-primary" />
                          <span className="text-sm text-gray-700">{selectedFile.name}</span>
                        </div>
                        <button
                          type="button"
                          onClick={removeFile}
                          className="text-gray-400 hover:text-red-500 transition-colors"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                    ) : (
                      <label htmlFor="file" className="cursor-pointer">
                        <Upload className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                        <p className="text-sm text-gray-500 mb-1">
                          クリックしてファイルを選択
                        </p>
                        <p className="text-xs text-gray-400">
                          画像ファイル（JPG, PNG）のみ / 最大5MB
                        </p>
                        <input
                          id="file"
                          type="file"
                          accept="image/*"
                          onChange={handleFileChange}
                          className="hidden"
                        />
                      </label>
                    )}
                  </div>
                </div>

                {/* 送信ボタン */}
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full md:w-auto px-12 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? "送信中..." : "送信する"}
                  </button>
                </div>
              </form>
              <InvisibleRecaptchaBadge />
            </>
          ) : (
            /* サンクス画面 */
            <div className="text-center py-16">
              <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="w-8 h-8 text-green-500" />
              </div>
              <h2 className="text-2xl md:text-3xl mb-4 text-primary">
                お問い合わせを受け付けました
              </h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                内容を確認の上、担当者よりご連絡いたします。
              </p>
              <button
                onClick={handleBackToForm}
                className="text-primary hover:text-primary/80 transition-colors"
              >
                ← トップページに戻る
              </button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}