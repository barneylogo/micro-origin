import { useState, useEffect } from "react";
import { X } from "lucide-react";

export function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // クッキー同意済みかチェック
    const cookieConsent = localStorage.getItem("mgj-cookie-consent");
    if (!cookieConsent) {
      // 少し遅延させて表示（UX向上のため）
      setTimeout(() => setIsVisible(true), 1000);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("mgj-cookie-consent", "accepted");
    setIsVisible(false);
  };

  const handleClose = () => {
    // 閉じるだけで同意はしない（次回も表示される）
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-4 md:pb-6 pointer-events-none">
      <div className="max-w-[1280px] mx-auto pointer-events-auto">
        <div className="bg-white rounded-2xl shadow-[0_-4px_24px_rgba(0,0,0,0.08)] p-5 md:p-6 lg:p-8 relative">
          {/* 閉じるボタン（モバイル用） */}
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors md:hidden"
            aria-label="閉じる"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 md:gap-6">
            {/* テキスト部分 */}
            <div className="flex-1 pr-6 md:pr-0">
              <p className="text-[13px] md:text-[14px] leading-[1.6] text-gray-700">
                当サイトでは、ユーザー体験の向上、分析、パーソナライズされたレコメンド、および広告配信のためにクッキーを使用します。<br className="hidden md:inline" />
                「同意する」をクリックすると、クッキーポリシーに記載された全てのクッキーの利用に同意したものとみなします。
              </p>
            </div>

            {/* アクション部分 */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 md:gap-4 md:flex-shrink-0">
              {/* プライマリボタン */}
              <button
                onClick={handleAccept}
                className="px-6 py-2.5 bg-primary text-white rounded-full hover:bg-primary/90 transition-colors whitespace-nowrap"
              >
                同意する
              </button>

              {/* リンク */}
              <a
                href="#/cookie-policy"
                className="text-primary hover:text-primary/80 text-[13px] md:text-[14px] transition-colors text-center sm:text-left whitespace-nowrap"
              >
                クッキーポリシーを見る
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
