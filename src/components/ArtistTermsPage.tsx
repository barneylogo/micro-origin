import { useEffect } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { AlertCircle, Shield, Sparkles, Flag, Ban } from "lucide-react";

export function ArtistTermsPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Header />
      
      <div className="container mx-auto px-6 py-24 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl text-primary mb-4">
            アーティスト向け利用規約
          </h1>
          <p className="text-lg text-gray-600">
            Micro Galleryをご利用いただくにあたり、以下の規約に同意いただく必要があります。
          </p>
        </div>

        <div className="space-y-6">
          {/* 1. 著作権保証 */}
          <Card className="border-2 border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <Shield className="w-6 h-6 text-primary" />
                1. 著作権保証
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                アーティストは、登録・投稿する全ての作品について、以下を保証するものとします：
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>作品が自己のオリジナル作品であること</li>
                <li>第三者の著作権、商標権、肖像権、その他の知的財産権を侵害していないこと</li>
                <li>作品の制作において、他者の権利を侵害していないこと</li>
              </ul>
              <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded">
                <p className="text-red-700">
                  <strong>重要：</strong>他者の作品を無断で使用・模倣した場合、法的責任を負うとともに、Micro Galleryからアカウント停止・削除の措置を受ける可能性があります。
                </p>
              </div>
            </CardContent>
          </Card>

          {/* 2. AI生成物の明示義務 */}
          <Card className="border-2 border-purple/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <Sparkles className="w-6 h-6 text-purple-600" />
                2. AI生成物の明示義務
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                AI技術を使用して生成・加工した作品を投稿する場合、以下の義務があります：
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>作品登録時に「AI生成作品」フラグを必ずONにすること</li>
                <li>作品説明にAI使用の旨を明記すること（推奨）</li>
                <li>AIで生成された作品を人間が作成したかのように偽装しないこと</li>
              </ul>
              <div className="p-4 bg-purple-50 border-l-4 border-purple-500 rounded">
                <p className="text-purple-700">
                  <strong>ポイント：</strong>AI作品であることを明示することで、購入者が十分な情報を持って購入判断できるようになります。透明性を保つことが信頼につながります。
                </p>
              </div>
            </CardContent>
          </Card>

          {/* 3. 商用利用許可 */}
          <Card className="border-2 border-green/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <AlertCircle className="w-6 h-6 text-green-600" />
                3. 商用利用許可
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                Micro Galleryに作品を登録することで、以下に同意したものとみなされます：
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>作品の販売（売買契約）を許可すること</li>
                <li>法人スペースでの展示・リースを許可すること</li>
                <li>Micro Galleryプラットフォーム上での作品画像の掲載を許可すること</li>
                <li>購入者への作品譲渡を許可すること</li>
              </ul>
              <p className="text-sm text-gray-600 mt-4">
                ※作品が売却された場合、著作権は購入者に移転しますが、著作者人格権はアーティストに帰属します。
              </p>
            </CardContent>
          </Card>

          {/* 4. 通報・削除ポリシー */}
          <Card className="border-2 border-orange/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <Flag className="w-6 h-6 text-orange-600" />
                4. 通報・削除ポリシー
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700 leading-relaxed">
              <h3 className="text-lg text-primary">4.1 通報制度</h3>
              <p>
                Micro Galleryでは、利用者が不適切な作品を発見した場合、通報できる仕組みを設けています。
              </p>
              
              <h3 className="text-lg text-primary mt-6">4.2 通報対象となる作品</h3>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>他者の著作権を侵害している作品</li>
                <li>AI生成作品であるにもかかわらず、フラグをONにしていない作品</li>
                <li>過度に性的・暴力的・差別的な表現を含む作品</li>
                <li>公序良俗に反する作品</li>
                <li>その他、Micro Galleryの利用規約に違反する作品</li>
              </ul>

              <h3 className="text-lg text-primary mt-6">4.3 Micro Galleryの対応</h3>
              <p>
                通報を受けた場合、Micro Galleryは以下の対応を行う権限を有します：
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>作品の一時非公開化</li>
                <li>アーティストへの警告</li>
                <li>作品の削除</li>
                <li>アカウントの一時停止または永久削除</li>
              </ul>

              <div className="p-4 bg-orange-50 border-l-4 border-orange-500 rounded mt-4">
                <p className="text-orange-700">
                  <strong>注意：</strong>Micro Galleryは作品の事前審査は行いませんが、通報や自動検出により問題が発覚した場合、迅速に対応します。悪質な違反行為には法的措置を講じることがあります。
                </p>
              </div>
            </CardContent>
          </Card>

          {/* 5. 禁止事項 */}
          <Card className="border-2 border-red/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <Ban className="w-6 h-6 text-red-600" />
                5. 禁止事項
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                以下の行為を禁止します：
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>虚偽の情報を登録すること</li>
                <li>他人になりすますこと</li>
                <li>他者の作品を自己の作品として登録すること</li>
                <li>AI生成作品を人間が作成したと偽ること</li>
                <li>過度に性的、暴力的、差別的な作品を投稿すること</li>
                <li>Micro Galleryのシステムやサービスを不正に利用すること</li>
                <li>その他、法令や公序良俗に反する行為</li>
              </ul>
            </CardContent>
          </Card>

          {/* 6. 免責事項 */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">6. 免責事項</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700 leading-relaxed">
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Micro Galleryは作品の品質、真正性、合法性について保証しません</li>
                <li>作品の著作権侵害や法的トラブルについて、アーティストが全責任を負います</li>
                <li>Micro Galleryは「オープンプラットフォーム型」であり、作品の事前審査は行いません</li>
                <li>展示中の作品の破損・紛失については、保険適用範囲内で対応します</li>
              </ul>
            </CardContent>
          </Card>

          {/* 7. 規約の変更 */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">7. 規約の変更</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                Micro Galleryは、必要に応じて本規約を変更することができます。変更後の規約は、Micro Galleryサイト上に掲示した時点で効力を生じるものとします。
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 p-6 bg-primary/5 rounded-lg text-center">
          <p className="text-gray-700 leading-relaxed">
            本規約に同意いただけない場合、Micro Galleryのサービスをご利用いただけません。<br />
            ご不明な点がございましたら、Micro Galleryサポートまでお問い合わせください。
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
}