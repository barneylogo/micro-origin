import { useState } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { useForm } from "react-hook-form@7.55.0";
import { Mail, ArrowLeft, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner@2.0.3";

type ForgotPasswordFormData = {
  email: string;
};

export function ForgotPasswordPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormData>();

  const onSubmit = async (data: ForgotPasswordFormData) => {
    // 実際の実装ではここでAPIリクエストを送信
    console.log("Password reset requested for:", data.email);

    // モック送信処理（1.5秒待機）
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setSubmittedEmail(data.email);
    setIsSubmitted(true);
    toast.success("パスワードリセットのメールを送信しました");
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="pt-32 pb-24">
        <div className="max-w-[480px] mx-auto px-6">
          {!isSubmitted ? (
            <>
              {/* 戻るリンク */}
              <Link
                to="/login"
                className="inline-flex items-center gap-2 text-gray-600 hover:text-primary transition-colors mb-8"
              >
                <ArrowLeft className="w-4 h-4" />
                ログインに戻る
              </Link>

              {/* ヘッダー */}
              <div className="mb-10 text-center">
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Mail className="w-8 h-8 text-primary" />
                </div>
                <h1 className="text-3xl mb-3 text-primary">パスワードをお忘れですか？</h1>
                <p className="text-gray-600 leading-relaxed">
                  ご登録のメールアドレスを入力してください。<br />
                  パスワード再設定用のリンクをお送りします。
                </p>
              </div>

              {/* フォーム */}
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* メールアドレス */}
                <div>
                  <label htmlFor="email" className="block mb-2 text-gray-700">
                    メールアドレス
                  </label>
                  <input
                    id="email"
                    type="email"
                    {...register("email", {
                      required: "メールアドレスを入力してください",
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "正しい形式で入力してください",
                      },
                    })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-primary transition-colors"
                    placeholder="example@email.com"
                  />
                  {errors.email && (
                    <p className="mt-2 text-sm text-red-500">{errors.email.message}</p>
                  )}
                </div>

                {/* 送信ボタン */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "送信中..." : "リセットリンクを送信"}
                </button>
              </form>

              {/* 補足情報 */}
              <div className="mt-8 p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 leading-relaxed">
                  <span className="block mb-2">📧 メールが届かない場合</span>
                  迷惑メールフォルダをご確認ください。数分経ってもメールが届かない場合は、
                  <Link to="/contact" className="text-primary hover:text-primary/80 transition-colors">
                    お問い合わせ
                  </Link>
                  ください。
                </p>
              </div>
            </>
          ) : (
            /* 送信完了画面 */
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="w-8 h-8 text-green-500" />
              </div>
              <h2 className="text-2xl md:text-3xl mb-4 text-primary">
                メールを送信しました
              </h2>
              <p className="text-gray-600 mb-2 leading-relaxed">
                <span className="text-primary">{submittedEmail}</span> 宛に<br />
                パスワードリセット用のリンクを送信しました。
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                メール内のリンクをクリックして、<br />
                新しいパスワードを設定してください。
              </p>

              {/* 補足情報 */}
              <div className="p-4 bg-gray-50 rounded-lg text-left mb-6">
                <p className="text-sm text-gray-600 leading-relaxed">
                  <span className="block mb-2">⏱️ リンクの有効期限</span>
                  セキュリティのため、リンクは24時間で無効になります。
                </p>
              </div>

              <div className="space-y-3">
                <Link
                  to="/login"
                  className="inline-block text-primary hover:text-primary/80 transition-colors"
                >
                  ログインページに戻る
                </Link>
                <p className="text-sm text-gray-500">
                  メールが届かない場合は、
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="text-primary hover:text-primary/80 transition-colors ml-1"
                  >
                    もう一度送信
                  </button>
                </p>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
