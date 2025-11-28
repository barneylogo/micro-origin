import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export function ScrollToTop() {
  const { pathname, hash, search, key } = useLocation();

  useEffect(() => {
    // ハッシュがある場合は該当要素にスクロール
    if (hash) {
      // 少し遅延させてDOMの準備を待つ
      setTimeout(() => {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 100);
    } else {
      // ハッシュがない場合は通常通りページトップへ
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [pathname, hash, search, key]);

  return null;
}