import { Shield } from "lucide-react";

export function InvisibleRecaptchaBadge() {
  return (
    <>
      {/* 送信ボタン下のインラインテキスト */}
      <div className="mt-6 text-center">
        <p className="text-xs text-gray-400">
          このフォームは reCAPTCHA によって保護されています。
        </p>
        <p className="text-xs text-gray-400 mt-1">
          <a 
            href="https://policies.google.com/privacy" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-gray-500 hover:underline"
          >
            プライバシーポリシー
          </a>
          {" "}と{" "}
          <a 
            href="https://policies.google.com/terms" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-gray-500 hover:underline"
          >
            利用規約
          </a>
          {" "}が適用されます。
        </p>
      </div>

      {/* 右下フローティングバッジ */}
      <div className="fixed bottom-4 right-4 z-50">
        <div className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded shadow-md hover:shadow-lg transition-shadow">
          <Shield className="w-4 h-4 text-blue-600" />
          <div className="flex flex-col leading-tight">
            <span className="text-[10px] text-gray-700">protected by</span>
            <span className="text-xs text-gray-900">reCAPTCHA</span>
          </div>
        </div>
      </div>
    </>
  );
}
