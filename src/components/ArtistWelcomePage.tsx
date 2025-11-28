import { motion } from "motion/react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { User, ArrowRight, CheckCircle, Info } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function ArtistWelcomePage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-cream/30 via-white to-gray-50">
      <Header />

      <div className="pt-24 pb-20">
        <div className="container mx-auto px-6 max-w-3xl">
          {/* ウェルカムメッセージ */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-16 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-green-500 to-green-600 mb-6"
            >
              <CheckCircle className="w-12 h-12 text-white" />
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-4xl md:text-5xl text-primary mb-6"
            >
              ようこそ、Micro Gallery Japanへ
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl text-gray-600 leading-relaxed"
            >
              登録が完了しました！次のステップで、あなたをもっと知ってもらいましょう
            </motion.p>
          </motion.div>

          {/* 重要なお知らせ */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mb-12"
          >
            <Card className="border-2 border-primary/20 bg-gradient-to-br from-blue-50/50 to-purple-50/50">
              <CardContent className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <Info className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl text-primary mb-3">
                      ご利用前に知っておいていただきたいこと
                    </h3>
                  </div>
                </div>
                
                <div className="space-y-4 ml-16">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-primary mb-1">審査なし、登録は自由です</p>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        作品やアーティストの審査はありません。ただし、公共の場所に展示されるため、過度に性的・暴力的な表現を含む作品はご遠慮ください。
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-primary mb-1">展示場所は法人が選びます</p>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        展示する作品は各法人が選定します。アーティスト側から展示場所の指定はできませんが、魅力的なプロフィールと作品登録で、展示のチャンスを広げましょう。
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-primary mb-1">作品は保管せず、直接お送りいただきます</p>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        MGJでは作品を預かりません。展示リクエストが届いた際に、展示先へ直接発送していただきます。梱包用の専用ボックスはMGJが無償でご提供します。
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-primary mb-1">展示は公共性のあるスペースに限ります</p>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        MGJは作品を販売することが目的のサービスです。展示場所は不特定多数の方が訪れる公共性のあるスペース（オフィス、ホテル、カフェなど）に限定され、個人宅や人目につかない場所への展示は行っておりません。
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* 次のアクション */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="space-y-4 mb-12"
          >
            {/* プロフィールを充実させる - 強調 */}
            <Card className="border-2 border-accent bg-gradient-to-r from-accent/5 to-transparent hover:shadow-xl transition-all">
              <CardContent className="p-8">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
                      <User className="w-8 h-8 text-accent" />
                    </div>
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-2xl text-primary mb-2">
                      プロフィールを充実させる
                    </h3>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      写真や経歴を追加することで、法人があなたの作品を選びやすくなります。<br />
                      魅力的なプロフィールは、展示のチャンスを広げます。
                    </p>
                    <Button
                      size="lg"
                      onClick={() => navigate("/signup/artist/profile")}
                      className="bg-accent hover:bg-accent/90 text-white"
                    >
                      今すぐプロフィールを編集
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* 後でも大丈夫メッセージ */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="text-center"
          >
            <Button
              variant="outline"
              size="lg"
              onClick={() => navigate("/dashboard")}
              className="mb-3"
            >
              後でプロフィールを編集する
            </Button>
            <p className="text-sm text-gray-500">
              いつでもダッシュボードから編集できます
            </p>
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
