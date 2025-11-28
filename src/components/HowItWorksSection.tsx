import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Palette, Building2, ShoppingCart, ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "./ui/button";
import { Link } from "react-router-dom";

export function HowItWorksSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="how" className="py-32 bg-gradient-to-b from-white to-gray-50" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        {/* タイトルと導入文 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-6 tracking-tight text-primary" style={{ fontWeight: 300 }}>
            マイクロギャラリーがつなぐ、アートの新しい循環
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            アーティストが作品を登録し、法人が展示。<br />
            その作品を見た<span className="text-primary">第三者の購入者</span>が買うことで、すべての人に価値が還元されます。
          </p>
        </motion.div>

        {/* 中央のフローチャート図 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-20"
        >
          <div className="relative max-w-5xl mx-auto">
            {/* フロー図のコンテナ */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4 items-center">
              
              {/* アーティスト */}
              <div className="relative">
                <div className="flex flex-col items-center text-center">
                  <div className="w-32 h-32 rounded-full bg-blue-900 flex items-center justify-center mb-4 shadow-lg">
                    <Palette className="w-16 h-16 text-white" strokeWidth={1.5} />
                  </div>
                  <div className="bg-white rounded-lg p-6 shadow-lg border border-gray-200 w-full min-h-[280px] flex flex-col">
                    <h3 className="text-xl mb-2 text-primary">アーティスト</h3>
                    <p className="text-sm text-gray-700 mb-4">
                      作品を"飾るだけ"でチャンスが生まれる
                    </p>
                    <ul className="space-y-2 text-left">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
                        <span className="text-xs text-gray-600">展示候補として登録</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
                        <span className="text-xs text-gray-600">自分で価格設定可能</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
                        <span className="text-xs text-gray-600">販売時に50％を受け取り</span>
                      </li>
                    </ul>
                  </div>
                </div>
                {/* 矢印（PC表示） */}
                <div className="hidden md:block absolute top-12 -right-8 w-16">
                  <ArrowRight className="w-12 h-12 text-gray-400" strokeWidth={2} />
                  <p className="text-xs text-gray-500 mt-1 whitespace-nowrap">作品登録</p>
                </div>
                {/* 矢印（モバイル表示） */}
                <div className="md:hidden flex justify-center my-4">
                  <div className="flex flex-col items-center">
                    <ArrowRight className="w-10 h-10 text-gray-400 rotate-90" strokeWidth={2} />
                    <p className="text-xs text-gray-500 mt-1">作品登録</p>
                  </div>
                </div>
              </div>

              {/* 法人（マイクロギャラリー） */}
              <div className="relative">
                <div className="flex flex-col items-center text-center">
                  <div className="w-32 h-32 rounded-full bg-accent flex items-center justify-center mb-4 shadow-lg">
                    <Building2 className="w-16 h-16 text-white" strokeWidth={1.5} />
                  </div>
                  <div className="bg-white rounded-lg p-6 shadow-lg border border-gray-200 w-full min-h-[280px] flex flex-col">
                    <h3 className="text-xl mb-2 text-primary">マイクロギャラリー<br /><span className="text-sm">(法人)</span></h3>
                    <p className="text-sm text-gray-700 mb-4">
                      空間を"ギャラリー"に。初期費用ゼロ。
                    </p>
                    <ul className="space-y-2 text-left">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
                        <span className="text-xs text-gray-600">展示費無料</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
                        <span className="text-xs text-gray-600">販売成立時に10％の報酬</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
                        <span className="text-xs text-gray-600">空間価値と話題性が上がる</span>
                      </li>
                    </ul>
                  </div>
                </div>
                {/* 矢印（PC表示） */}
                <div className="hidden md:block absolute top-12 -right-8 w-16">
                  <ArrowRight className="w-12 h-12 text-gray-400" strokeWidth={2} />
                  <p className="text-xs text-gray-500 mt-1 whitespace-nowrap">展示・販売機会</p>
                </div>
                {/* 矢印（モバイル表示） */}
                <div className="md:hidden flex justify-center my-4">
                  <div className="flex flex-col items-center">
                    <ArrowRight className="w-10 h-10 text-gray-400 rotate-90" strokeWidth={2} />
                    <p className="text-xs text-gray-500 mt-1">展示・販売機会</p>
                  </div>
                </div>
              </div>

              {/* 購入者（第三者） */}
              <div className="relative">
                <div className="flex flex-col items-center text-center">
                  <div className="w-32 h-32 rounded-full bg-gray-700 flex items-center justify-center mb-4 shadow-lg">
                    <ShoppingCart className="w-16 h-16 text-white" strokeWidth={1.5} />
                  </div>
                  <div className="bg-white rounded-lg p-6 shadow-lg border border-gray-200 w-full min-h-[280px] flex flex-col">
                    <h3 className="text-xl mb-2 text-primary">購入者<br /><span className="text-sm">(第三者)</span></h3>
                    <p className="text-sm text-gray-700 mb-4">
                      展示空間で作品と出会う
                    </p>
                    <ul className="space-y-2 text-left">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
                        <span className="text-xs text-gray-600">QRで簡単購入</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
                        <span className="text-xs text-gray-600">実物を見て選べる</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
                        <span className="text-xs text-gray-600">アーティストを直接支援</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </motion.div>

        {/* CTA（ボタン） */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mt-16"
        >
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-white h-14 px-10 text-lg shadow-lg"
              asChild
            >
              <Link to="/artists">
                <Palette className="mr-2 w-5 h-5" />
                アーティストとして参加
              </Link>
            </Button>
            <Button 
              size="lg" 
              className="bg-accent hover:bg-accent/90 text-white h-14 px-10 text-lg shadow-lg"
              asChild
            >
              <Link to="/corporate">
                <Building2 className="mr-2 w-5 h-5" />
                法人として参加
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}