import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { LogOut, Check } from "lucide-react";
import { Button } from "./ui/button";
import { Header } from "./Header";
import { Footer } from "./Footer";

export function LogoutConfirmationPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <div className="container mx-auto px-6 pt-32 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-md mx-auto text-center"
        >
          {/* Icon */}
          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-50 to-emerald-50 flex items-center justify-center">
              <Check className="w-10 h-10 text-green-500" />
            </div>
          </div>

          {/* Title */}
          <h1 className="text-3xl text-[#222] mb-4">ログアウトしました</h1>
          <p className="text-gray-600 mb-12">
            ご利用ありがとうございました。<br />
            またのご利用をお待ちしております。
          </p>

          {/* Buttons */}
          <div className="space-y-4">
            <Link to="/" className="block">
              <Button className="w-full h-12 bg-[#222] hover:bg-[#333] text-white">
                トップページに戻る
              </Button>
            </Link>
            
            <Link to="/login-selection" className="block">
              <Button variant="outline" className="w-full h-12 border-gray-300 hover:bg-gray-50">
                再ログイン
              </Button>
            </Link>
          </div>

          {/* Additional Links */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <p className="text-sm text-gray-600 mb-4">ログインはこちらから</p>
            <div className="flex flex-col gap-3">
              <Link 
                to="/login/customer" 
                className="text-sm text-[#8B7355] hover:underline"
              >
                購入者としてログイン
              </Link>
              <Link 
                to="/login/artist" 
                className="text-sm text-[#8B7355] hover:underline"
              >
                アーティストとしてログイン
              </Link>
              <Link 
                to="/login/corporate" 
                className="text-sm text-[#8B7355] hover:underline"
              >
                法人としてログイン
              </Link>
            </div>
          </div>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
}