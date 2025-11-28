import { useState } from "react";
import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Header } from "./Header";
import { Palette, Building2, ShoppingBag } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userType, setUserType] = useState<"artist" | "corporate" | "customer">("customer");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // ログイン処理のモック
    console.log("ログイン:", { email, password, userType });
    
    // AuthContextを使ってログイン
    login(userType, {
      name: email.split("@")[0], // メールアドレスの@前を名前として使用（仮）
      email: email
    });
    
    // ログイン成功後の遷移
    if (userType === "artist") {
      navigate("/dashboard");
    } else if (userType === "corporate") {
      navigate("/corporate-dashboard");
    } else {
      navigate("/");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl"></div>
      </div>
      
      <Header />
      
      <div className="container mx-auto px-6 py-24 flex items-center justify-center min-h-[calc(100vh-80px)] relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-6xl"
        >
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h1 className="text-4xl mb-4 tracking-tight">ログイン</h1>
              <p className="text-gray-600">アカウントにアクセスしてください</p>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* アーティストログイン */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              onClick={() => setUserType("artist")}
              className="cursor-pointer"
            >
              <Card 
                className={`relative overflow-hidden transition-all duration-300 border-2 h-full ${
                  userType === "artist" 
                    ? "border-primary shadow-2xl shadow-primary/10 scale-[1.02]" 
                    : "border-gray-200 hover:border-gray-300 shadow-sm hover:shadow-md"
                }`}
              >
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-primary/60 transition-opacity duration-300 ${
                  userType === "artist" ? "opacity-100" : "opacity-0"
                }`}></div>
                
                <CardHeader className="space-y-4 pb-6">
                  <div className="flex items-center justify-center">
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-colors duration-300 ${
                      userType === "artist" ? "bg-primary/10" : "bg-gray-100"
                    }`}>
                      <Palette className={`w-8 h-8 transition-colors duration-300 ${
                        userType === "artist" ? "text-primary" : "text-gray-400"
                      }`} />
                    </div>
                  </div>
                  <CardTitle className="text-center text-2xl">アーティストの方</CardTitle>
                  <CardDescription className="text-center leading-relaxed">
                    作品を展示・販売する<br />アーティストの方はこちら
                  </CardDescription>
                </CardHeader>

                {userType === "artist" && (
                  <motion.form
                    onSubmit={handleLogin}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <CardContent className="space-y-5 pt-4 border-t">
                      <div className="space-y-2">
                        <Label htmlFor="email-artist" className="text-sm">メールアドレス</Label>
                        <Input
                          id="email-artist"
                          type="email"
                          placeholder="example@email.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="h-11 bg-white border-gray-300 focus:border-primary"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="password-artist" className="text-sm">パスワード</Label>
                        <Input
                          id="password-artist"
                          type="password"
                          placeholder="••••••••"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="h-11 bg-white border-gray-300 focus:border-primary"
                          required
                        />
                      </div>
                      <div className="flex items-center justify-between pt-2">
                        <a href="/forgot-password" className="text-sm text-gray-600 hover:text-primary transition-colors">
                          パスワードをお忘れですか？
                        </a>
                      </div>
                      <Button 
                        type="submit" 
                        className="w-full h-11 bg-primary hover:bg-primary/90 transition-all duration-300"
                      >
                        ログイン
                      </Button>
                      <div className="text-center text-sm text-gray-600 pt-2 border-t">
                        アカウントをお持ちでない方は{" "}
                        <Link to="/signup/artist" className="text-primary hover:underline transition-colors">
                          新規登録
                        </Link>
                      </div>
                    </CardContent>
                  </motion.form>
                )}
              </Card>
            </motion.div>

            {/* 法人ログイン */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              onClick={() => setUserType("corporate")}
              className="cursor-pointer"
            >
              <Card 
                className={`relative overflow-hidden transition-all duration-300 border-2 h-full ${
                  userType === "corporate" 
                    ? "border-accent shadow-2xl shadow-accent/10 scale-[1.02]" 
                    : "border-gray-200 hover:border-gray-300 shadow-sm hover:shadow-md"
                }`}
              >
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent to-accent/60 transition-opacity duration-300 ${
                  userType === "corporate" ? "opacity-100" : "opacity-0"
                }`}></div>
                
                <CardHeader className="space-y-4 pb-6">
                  <div className="flex items-center justify-center">
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-colors duration-300 ${
                      userType === "corporate" ? "bg-accent/10" : "bg-gray-100"
                    }`}>
                      <Building2 className={`w-8 h-8 transition-colors duration-300 ${
                        userType === "corporate" ? "text-accent" : "text-gray-400"
                      }`} />
                    </div>
                  </div>
                  <CardTitle className="text-center text-2xl">法人</CardTitle>
                  <CardDescription className="text-center leading-relaxed">
                    展示・販売をご希望の<br />法人の方はこちら
                  </CardDescription>
                </CardHeader>

                {userType === "corporate" && (
                  <motion.form
                    onSubmit={handleLogin}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <CardContent className="space-y-5 pt-4 border-t">
                      <div className="space-y-2">
                        <Label htmlFor="email-corporate" className="text-sm">メールアドレス</Label>
                        <Input
                          id="email-corporate"
                          type="email"
                          placeholder="example@company.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="h-11 bg-white border-gray-300 focus:border-accent"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="password-corporate" className="text-sm">パスワード</Label>
                        <Input
                          id="password-corporate"
                          type="password"
                          placeholder="••••••••"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="h-11 bg-white border-gray-300 focus:border-accent"
                          required
                        />
                      </div>
                      <div className="flex items-center justify-between pt-2">
                        <a href="/forgot-password" className="text-sm text-gray-600 hover:text-accent transition-colors">
                          パスワードをお忘れですか？
                        </a>
                      </div>
                      <Button 
                        type="submit" 
                        className="w-full h-11 bg-accent hover:bg-accent/90 text-white transition-all duration-300"
                      >
                        ログイン
                      </Button>
                      <div className="text-center text-sm text-gray-600 pt-2 border-t">
                        アカウントをお持ちでない方は{" "}
                        <Link to="/signup/corporate" className="text-accent hover:underline transition-colors">
                          新規登録
                        </Link>
                      </div>
                    </CardContent>
                  </motion.form>
                )}
              </Card>
            </motion.div>

            {/* 顧客ログイン */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              onClick={() => setUserType("customer")}
              className="cursor-pointer"
            >
              <Card 
                className={`relative overflow-hidden transition-all duration-300 border-2 h-full ${
                  userType === "customer" 
                    ? "border-accent shadow-2xl shadow-accent/10 scale-[1.02]" 
                    : "border-gray-200 hover:border-gray-300 shadow-sm hover:shadow-md"
                }`}
              >
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent to-accent/60 transition-opacity duration-300 ${
                  userType === "customer" ? "opacity-100" : "opacity-0"
                }`}></div>
                
                <CardHeader className="space-y-4 pb-6">
                  <div className="flex items-center justify-center">
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-colors duration-300 ${
                      userType === "customer" ? "bg-accent/10" : "bg-gray-100"
                    }`}>
                      <ShoppingBag className={`w-8 h-8 transition-colors duration-300 ${
                        userType === "customer" ? "text-accent" : "text-gray-400"
                      }`} />
                    </div>
                  </div>
                  <CardTitle className="text-center text-2xl">ご購入の方</CardTitle>
                  <CardDescription className="text-center leading-relaxed">
                    作品を購入する<br />ご購入の方はこちら
                  </CardDescription>
                </CardHeader>

                {userType === "customer" && (
                  <motion.form
                    onSubmit={handleLogin}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <CardContent className="space-y-5 pt-4 border-t">
                      <div className="space-y-2">
                        <Label htmlFor="email-customer" className="text-sm">メールアドレス</Label>
                        <Input
                          id="email-customer"
                          type="email"
                          placeholder="example@customer.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="h-11 bg-white border-gray-300 focus:border-accent"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="password-customer" className="text-sm">パスワード</Label>
                        <Input
                          id="password-customer"
                          type="password"
                          placeholder="••••••••"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="h-11 bg-white border-gray-300 focus:border-accent"
                          required
                        />
                      </div>
                      <div className="flex items-center justify-between pt-2">
                        <a href="/forgot-password" className="text-sm text-gray-600 hover:text-accent transition-colors">
                          パスワードをお忘れですか？
                        </a>
                      </div>
                      <Button 
                        type="submit" 
                        className="w-full h-11 bg-accent hover:bg-accent/90 text-white transition-all duration-300"
                      >
                        ログイン
                      </Button>
                      <div className="text-center text-sm text-gray-600 pt-2 border-t">
                        アカウントをお持ちでない方は{" "}
                        <Link to="/signup/customer" className="text-accent hover:underline transition-colors">
                          新規登録
                        </Link>
                      </div>
                    </CardContent>
                  </motion.form>
                )}
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}