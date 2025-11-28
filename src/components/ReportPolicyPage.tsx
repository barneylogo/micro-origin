import { useEffect } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Flag, AlertTriangle, Search, Trash2, ShieldAlert } from "lucide-react";

export function ReportPolicyPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Header />
      
      <div className="container mx-auto px-6 py-24 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl text-primary mb-4">
            通報・削除ポリシー
          </h1>
          <p className="text-lg text-gray-600">
            MGJは、安心・安全なプラットフォームを維持するため、通報制度を設けています。
          </p>
        </div>

        <div className="space-y-6">
          {/* 1. MGJの基本方針 */}
          <Card className="border-2 border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <ShieldAlert className="w-6 h-6 text-primary" />
                1. MGJの基本方針
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                MGJは「オープンプラットフォーム型」のサービスであり、作品の事前審査は行いません。
              </p>
              <div className="p-4 bg-blue-50 border-l-4 border-blue-500 rounded">
                <p className="text-blue-700">
                  <strong>自己責任型モデル：</strong>アーティストは自由に作品を投稿できますが、その代わりに全ての責任を負います。
                </p>
              </div>
              <p className="mt-4">
                しかし、利用規約に違反する作品や、他の利用者から通報された作品については、MGJが調査・対応を行います。
              </p>
            </CardContent>
          </Card>

          {/* 2. 通報対象となる作品・行為 */}
          <Card className="border-2 border-orange/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <Flag className="w-6 h-6 text-orange-600" />
                2. 通報対象となる作品・行為
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                以下のような作品・行為を発見した場合、通報することができます：
              </p>

              <h3 className="text-lg text-primary mt-6">2.1 著作権侵害</h3>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>他者の作品を無断で複製・転載している</li>
                <li>有名な作品を模倣している</li>
                <li>写真やイラストを無断使用している</li>
              </ul>

              <h3 className="text-lg text-primary mt-6">2.2 AI生成物の未申告</h3>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>AIで生成した作品であるにもかかわらず、「AI生成作品」フラグをONにしていない</li>
                <li>AI作品を人間が作成したかのように偽装している</li>
              </ul>

              <h3 className="text-lg text-primary mt-6">2.3 不適切な表現</h3>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>過度に性的な表現を含む作品</li>
                <li>過度に暴力的な表現を含む作品</li>
                <li>差別的・侮辱的な表現を含む作品</li>
                <li>公序良俗に反する作品</li>
              </ul>

              <h3 className="text-lg text-primary mt-6">2.4 その他の違反行為</h3>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>虚偽の情報を記載している</li>
                <li>スパム・宣伝目的の投稿</li>
                <li>なりすまし行為</li>
              </ul>
            </CardContent>
          </Card>

          {/* 3. 通報方法 */}
          <Card className="border-2 border-blue/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <Flag className="w-6 h-6 text-blue-600" />
                3. 通報方法
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700 leading-relaxed">
              <h3 className="text-lg text-primary">3.1 通報手順</h3>
              <ol className="list-decimal list-inside space-y-2 ml-4">
                <li>問題のある作品ページを開く</li>
                <li>「この作品を通報」ボタンをクリック</li>
                <li>通報理由を選択</li>
                <li>詳細な説明を記入（任意）</li>
                <li>送信</li>
              </ol>

              <h3 className="text-lg text-primary mt-6">3.2 通報時の注意事項</h3>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>具体的な理由を記載してください</li>
                <li>虚偽の通報は禁止されています</li>
                <li>個人的な好き嫌いでの通報はご遠慮ください</li>
                <li>通報内容は匿名で処理されます</li>
              </ul>

              <div className="p-4 bg-yellow-50 border-l-4 border-yellow-500 rounded mt-4">
                <p className="text-yellow-700">
                  <strong>重要：</strong>悪意のある虚偽通報を繰り返した場合、通報者のアカウントが停止される可能性があります。
                </p>
              </div>
            </CardContent>
          </Card>

          {/* 4. MGJの調査・対応フロー */}
          <Card className="border-2 border-purple/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <Search className="w-6 h-6 text-purple-600" />
                4. MGJの調査・対応フロー
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700 leading-relaxed">
              <h3 className="text-lg text-primary">4.1 通報受理後の流れ</h3>
              <ol className="list-decimal list-inside space-y-2 ml-4">
                <li>通報を受理（自動通知）</li>
                <li>MGJ担当者による内容確認</li>
                <li>必要に応じて作品の一時非公開化</li>
                <li>アーティストへのヒアリング</li>
                <li>最終判断・措置の実施</li>
                <li>通報者・アーティストへの結果通知</li>
              </ol>

              <h3 className="text-lg text-primary mt-6">4.2 対応期間</h3>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>緊急性の高い案件：24時間以内</li>
                <li>通常案件：3営業日以内</li>
                <li>複雑な案件：1週間以内</li>
              </ul>
            </CardContent>
          </Card>

          {/* 5. 違反時の措置 */}
          <Card className="border-2 border-red/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <Trash2 className="w-6 h-6 text-red-600" />
                5. 違反時の措置
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                利用規約違反が確認された場合、MGJは以下の措置を講じることができます：
              </p>

              <h3 className="text-lg text-primary mt-4">5.1 軽度の違反</h3>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>アーティストへの警告メール</li>
                <li>作品の修正依頼</li>
                <li>AI生成フラグの修正依頼</li>
              </ul>

              <h3 className="text-lg text-primary mt-4">5.2 中度の違反</h3>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>作品の削除</li>
                <li>アカウントの一時停止（7日間～30日間）</li>
                <li>新規作品投稿の制限</li>
              </ul>

              <h3 className="text-lg text-primary mt-4">5.3 重度の違反</h3>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>アカウントの永久削除</li>
                <li>全作品の削除</li>
                <li>法的措置の検討</li>
                <li>警察への通報（犯罪行為の場合）</li>
              </ul>

              <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded mt-4">
                <p className="text-red-700">
                  <strong>注意：</strong>悪質な著作権侵害や犯罪行為については、民事・刑事の法的措置を講じることがあります。
                </p>
              </div>
            </CardContent>
          </Card>

          {/* 6. 異議申し立て */}
          <Card className="border-2 border-green/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <AlertTriangle className="w-6 h-6 text-green-600" />
                6. 異議申し立て
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                MGJの措置に不服がある場合、以下の手順で異議申し立てができます：
              </p>
              <ol className="list-decimal list-inside space-y-2 ml-4">
                <li>MGJサポートへメールで連絡</li>
                <li>異議申し立ての理由を詳細に説明</li>
                <li>証拠資料の提出（該当する場合）</li>
              </ol>
              <p className="mt-4">
                MGJは、異議申し立てを受けた場合、再度調査を行い、7営業日以内に回答します。
              </p>
            </CardContent>
          </Card>

          {/* 7. 自動検出システム */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">7. 自動検出システム</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                MGJは、通報制度に加えて、以下の自動検出システムを導入しています：
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>禁止ワード自動検出（暴力・差別・猥褻表現など）</li>
                <li>画像解析による不適切表現の検出</li>
                <li>著作権侵害の可能性検出（類似画像検索）</li>
              </ul>
              <p className="text-sm text-gray-600 mt-2">
                ※自動検出により問題が発見された場合、人間による確認を経て対応を決定します。
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 p-6 bg-primary/5 rounded-lg text-center">
          <p className="text-gray-700 leading-relaxed">
            MGJは、全ての利用者が安心してサービスを利用できる環境を維持するため、<br />
            適切な通報・削除対応を行います。ご協力をお願いいたします。
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
}
