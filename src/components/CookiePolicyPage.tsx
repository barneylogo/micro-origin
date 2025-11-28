import { Header } from "./Header";
import { Footer } from "./Footer";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export function CookiePolicyPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="pt-24 pb-20">
        <div className="max-w-4xl mx-auto px-6">
          {/* 戻るボタン */}
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-gray-600 hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            トップページに戻る
          </Link>

          {/* タイトル */}
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl mb-4 text-primary">クッキーポリシー</h1>
            <p className="text-gray-600">最終更新日：2025年○月○日</p>
          </div>

          {/* 前文 */}
          <div className="mb-12 p-6 bg-gray-50 rounded-lg">
            <p className="text-gray-700 leading-relaxed">
              Micro Gallery（以下「本サービス」といいます。）は、株式会社マイクロギャラリー（以下「当社」といいます。）は本サービスにおいてクッキー（Cookie）および類似技術を使用します。
            </p>
            <p className="text-gray-700 leading-relaxed mt-4">
              本クッキーポリシー（以下「本ポリシー」といいます。）は、当社がクッキー等を通じて取得する情報と、その利用目的について定めるものです。
            </p>
          </div>

          {/* 規約本文 */}
          <div className="space-y-10">
            {/* 第1条 */}
            <section>
              <h2 className="text-2xl mb-4 text-primary border-b border-gray-200 pb-2">第1条（クッキー等の使用について）</h2>
              <ol className="list-decimal list-inside space-y-3 text-gray-700 ml-4">
                <li>当社は、本サービスの提供、改善、利便性向上を目的として、クッキー・Webビーコン・ローカルストレージ等の技術（以下まとめて「クッキー等」）を使用します。</li>
                <li>クッキー等には、ユーザーの端末に保存されるものと、第三者サービスが読み取るものがあります。</li>
              </ol>
            </section>

            {/* 第2条 */}
            <section>
              <h2 className="text-2xl mb-4 text-primary border-b border-gray-200 pb-2">第2条（クッキー等を通じて取得する情報）</h2>
              <p className="text-gray-700 mb-3">当社はクッキー等を通じて、以下の情報を自動的に取得します。</p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>IPアドレス</li>
                <li>デバイス情報（端末種別・OS・ブラウザ等）</li>
                <li>訪問日時・利用時間</li>
                <li>閲覧履歴（ページ遷移・クリック・スクロール量等）</li>
                <li>サイト内検索履歴</li>
                <li>購入履歴・閲覧した作品情報</li>
                <li>ユーザーの行動をもとに作成されるAI解析用データ（興味関心の推測等）</li>
              </ul>
              <p className="text-gray-700 mt-4 italic">
                これらの情報は、単体では個人を特定しませんが、他の情報と組み合わせることで個人情報となる場合があります。
              </p>
            </section>

            {/* 第3条 */}
            <section>
              <h2 className="text-2xl mb-4 text-primary border-b border-gray-200 pb-2">第3条（クッキー等の利用目的）</h2>
              <p className="text-gray-700 mb-4">当社は取得した情報を以下の目的で利用します。</p>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl mb-3 text-primary">1. サービス提供・利便性向上</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                    <li>ログイン状態の保持</li>
                    <li>ページ表示速度の最適化</li>
                    <li>カート・お気に入り機能の維持</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl mb-3 text-primary">2. サービス改善・分析</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                    <li>ユーザー行動分析（ヒートマップ、ページ滞在時間分析等）</li>
                    <li>UI/UX改善のためのデータ分析</li>
                    <li>アートレコメンドの最適化</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl mb-3 text-primary">3. AI解析（MGJ特有の項目）</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                    <li>閲覧行動データの特徴量抽出</li>
                    <li>類似作品推定、個別レコメンドの生成</li>
                    <li>AIモデル学習（行動ベースのフィードバック利用を含む）</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl mb-3 text-primary">4. 広告配信の最適化</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                    <li>Google Ads、Meta（Facebook/Instagram）広告の表示最適化</li>
                    <li>リマーケティング広告の配信</li>
                    <li>広告効果の測定</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl mb-3 text-primary">5. 不正防止・セキュリティ確保</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                    <li>不正ログイン・BOTアクセスの検知</li>
                    <li>異常な利用動向の監視</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* 第4条 */}
            <section>
              <h2 className="text-2xl mb-4 text-primary border-b border-gray-200 pb-2">第4条（使用する主なクッキーの種類）</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl mb-3 text-primary">1. 必要不可欠クッキー（Essential Cookies）</h3>
                  <p className="text-gray-700 mb-2">サービス運営に必要なクッキーで、ユーザーは拒否できません。</p>
                  <p className="text-gray-700 ml-4"><span className="font-medium">例：</span></p>
                  <ul className="list-disc list-inside space-y-1 text-gray-700 ml-8">
                    <li>ログインセッションの維持</li>
                    <li>CSRF対策</li>
                    <li>カート機能保持</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl mb-3 text-primary">2. 機能クッキー（Functional Cookies）</h3>
                  <p className="text-gray-700">ユーザー設定（言語、地域等）を保存します。</p>
                </div>

                <div>
                  <h3 className="text-xl mb-3 text-primary">3. パフォーマンスクッキー（Performance Cookies）</h3>
                  <p className="text-gray-700 mb-2">アクセス解析・行動分析のために使用します。</p>
                  <p className="text-gray-700 ml-4"><span className="font-medium">例：</span></p>
                  <ul className="list-disc list-inside space-y-1 text-gray-700 ml-8">
                    <li>Google Analytics</li>
                    <li>Hotjar / Microsoft Clarity</li>
                    <li>独自トラッキング（AI解析含む）</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl mb-3 text-primary">4. ターゲティングクッキー（Advertising Cookies）</h3>
                  <p className="text-gray-700 mb-2">広告配信およびリマーケティングのために使用します。</p>
                  <p className="text-gray-700 ml-4"><span className="font-medium">例：</span></p>
                  <ul className="list-disc list-inside space-y-1 text-gray-700 ml-8">
                    <li>Google Ads</li>
                    <li>Meta Pixel</li>
                    <li>TikTok Pixel</li>
                    <li>その他広告ネットワーク</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* 第5条 */}
            <section>
              <h2 className="text-2xl mb-4 text-primary border-b border-gray-200 pb-2">第5条（クッキー等の管理方法）</h2>
              <p className="text-gray-700 mb-3">ユーザーは、以下の方法によりクッキーの利用を制限または拒否できます。</p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>ブラウザ設定によるクッキー削除・拒否</li>
                <li>広告ネットワークのオプトアウト設定</li>
                <li>一部クッキーバナー（表示している場合）</li>
              </ul>
              <p className="text-gray-700 mt-4">
                ただし、クッキーを拒否する場合、ログインが維持されない・機能の一部が利用できない等の影響が生じる可能性があります。
              </p>
            </section>

            {/* 第6条 */}
            <section>
              <h2 className="text-2xl mb-4 text-primary border-b border-gray-200 pb-2">第6条（第三者によるクッキー利用）</h2>
              <ol className="list-decimal list-inside space-y-3 text-gray-700 ml-4">
                <li>当社は、分析ツール、広告パートナー等の第三者によるクッキー利用を許可しています。</li>
                <li>第三者が取得する情報は、それぞれのプライバシーポリシーに従って管理されます。</li>
              </ol>
              
              <p className="text-gray-700 mt-4 ml-4"><span className="font-medium">例：</span></p>
              <ul className="list-disc list-inside space-y-1 text-gray-700 ml-8">
                <li>Google LLC</li>
                <li>Meta Platforms, Inc.</li>
                <li>Stripe, Inc.（決済に関する技術的情報）</li>
                <li>Hotjar Ltd.</li>
                <li>その他広告事業者・解析事業者</li>
              </ul>

              <p className="text-gray-700 mt-4">
                当社は第三者によるクッキー利用について責任を負いません。
              </p>
            </section>

            {/* 第7条 */}
            <section>
              <h2 className="text-2xl mb-4 text-primary border-b border-gray-200 pb-2">第7条（個人情報との結合）</h2>
              <ol className="list-decimal list-inside space-y-3 text-gray-700 ml-4">
                <li>当社は、クッキーにより取得した情報を、ユーザーが提供した個人情報と結合することがあります。</li>
                <li>結合後の情報は、当社のプライバシーポリシーに従って個人情報として取り扱われます。</li>
              </ol>
            </section>

            {/* 第8条 */}
            <section>
              <h2 className="text-2xl mb-4 text-primary border-b border-gray-200 pb-2">第8条（本ポリシーの変更）</h2>
              <p className="text-gray-700">
                当社は、事前通知なく本ポリシーを変更することができます。変更後のポリシーは、本サービス上に掲載された時点で効力を生じます。
              </p>
            </section>

            {/* 第9条 */}
            <section>
              <h2 className="text-2xl mb-4 text-primary border-b border-gray-200 pb-2">第9条（お問い合わせ）</h2>
              <p className="text-gray-700 mb-4">クッキー等の利用に関するお問い合わせは、以下までご連絡ください。</p>
              <div className="p-4 bg-gray-100 rounded-lg">
                <p className="text-primary">株式会社マイクロギャラリー</p>
                <p className="text-gray-700">Micro Gallery Japan 運営事務局</p>
                <p className="text-sm text-gray-600 mt-2">（メールアドレス）</p>
                <p className="text-sm text-gray-600">（住所）</p>
              </div>
            </section>
          </div>

          {/* 最後の注意書き */}
          <div className="mt-12 p-6 bg-blue-50 border-l-4 border-primary rounded">
            <p className="text-sm text-gray-700">
              本クッキーポリシーに関してご不明な点がございましたら、お問い合わせフォームよりご連絡ください。
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
