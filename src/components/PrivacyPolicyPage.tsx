import { Header } from "./Header";
import { Footer } from "./Footer";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export function PrivacyPolicyPage() {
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
            <h1 className="text-4xl md:text-5xl mb-4 text-primary">プライバシーポリシー</h1>
            <p className="text-gray-600">最終更新日：2025年○月○日</p>
          </div>

          {/* 前文 */}
          <div className="mb-12 p-6 bg-gray-50 rounded-lg">
            <p className="text-gray-700 leading-relaxed">
              Micro Gallery Japan（以下「本サービス」といいます。）は、株式会社マイクロギャラリー（以下「当社」といいます。）が運営しています。
            </p>
            <p className="text-gray-700 leading-relaxed mt-4">
              当社は、ユーザー（閲覧者、購入者その他すべての利用者を含む。以下「ユーザー」といいます。）の個人情報を、以下の方針に基づき適切に取り扱います。
            </p>
          </div>

          {/* 規約本文 */}
          <div className="space-y-10">
            {/* 第1条 */}
            <section>
              <h2 className="text-2xl mb-4 text-primary border-b border-gray-200 pb-2">第1条（適用範囲）</h2>
              <p className="text-gray-700 leading-relaxed">
                本プライバシーポリシー（以下「本ポリシー」といいます。）は、ユーザーが本サービスを利用する際に当社が取得するすべての個人情報および関連情報に適用されます。
              </p>
            </section>

            {/* 第2条 */}
            <section>
              <h2 className="text-2xl mb-4 text-primary border-b border-gray-200 pb-2">第2条（取得する情報の種類）</h2>
              <p className="text-gray-700 mb-4">当社は、本サービスの提供のため、以下の情報を取得します。</p>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl mb-3 text-primary">1. ユーザーが提供する情報</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                    <li>氏名、住所、電話番号、メールアドレス</li>
                    <li>作品の配送先情報</li>
                    <li>決済情報（クレジットカード情報は決済代行事業者が保持し、当社は保持しません）</li>
                    <li>問い合わせ内容</li>
                    <li>投稿画像・レビュー・コメントその他ユーザーコンテンツ</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl mb-3 text-primary">2. 自動的に取得される情報</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                    <li>IPアドレス</li>
                    <li>クッキー情報</li>
                    <li>端末情報、ブラウザ情報</li>
                    <li>アクセス日時、参照元URL</li>
                    <li>サイト内の行動ログ（閲覧履歴、クリック、滞在時間、検索履歴等）</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl mb-3 text-primary">3. AI解析により生成される情報</h3>
                  <p className="text-gray-700 mb-2">当社は、ユーザーコンテンツおよび行動データを用いて以下の情報を生成します。</p>
                  <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                    <li>画像の色情報、特徴量、タグ</li>
                    <li>類似画像・レコメンド用データ</li>
                    <li>AIモデル学習に利用されるデータ</li>
                    <li>ユーザーの興味関心を推測するデータ</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl mb-3 text-primary">4. 外部サービスから取得する情報</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                    <li>Stripe等の決済代行会社から受領する決済ステータス</li>
                    <li>配送会社から受領する配送状況情報</li>
                    <li>提携サービスから受領する技術情報</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* 第3条 */}
            <section>
              <h2 className="text-2xl mb-4 text-primary border-b border-gray-200 pb-2">第3条（利用目的）</h2>
              <p className="text-gray-700 mb-3">当社は、取得した情報を以下の目的で利用します。</p>
              <ol className="list-decimal list-inside space-y-2 text-gray-700 ml-4">
                <li>本サービスの提供、管理、改善</li>
                <li>作品の購入処理、配送、決済のため</li>
                <li>問い合わせ対応</li>
                <li>不正利用防止、ユーザー本人確認</li>
                <li>サービス改善のための分析、統計処理</li>
                <li>新サービス・キャンペーン等の案内</li>
                <li>AIによるレコメンド・画像解析機能の開発・運用</li>
                <li>マーケティング・広告配信の最適化</li>
                <li>利用規約違反への対応、紛争解決</li>
                <li>法令に基づく対応</li>
              </ol>
            </section>

            {/* 第4条 */}
            <section>
              <h2 className="text-2xl mb-4 text-primary border-b border-gray-200 pb-2">第4条（ユーザーコンテンツの利用）</h2>
              <ol className="list-decimal list-inside space-y-3 text-gray-700 ml-4">
                <li>当社は、ユーザーが投稿した画像・テキスト等について、本サービス運営、AI解析、広告、外部提携等の目的で利用します。</li>
                <li>投稿情報は削除を求めることができません。当社裁量で非公開とする場合があります。</li>
              </ol>
            </section>

            {/* 第5条 */}
            <section>
              <h2 className="text-2xl mb-4 text-primary border-b border-gray-200 pb-2">第5条（AI利用に関する特則）</h2>
              <ol className="list-decimal list-inside space-y-3 text-gray-700 ml-4">
                <li>当社は、ユーザーコンテンツおよび行動データをAIによる解析・学習に使用できます。</li>
                <li>AI解析結果が不正確・不完全であっても、当社は責任を負いません。</li>
                <li>ユーザーは、AI学習への利用に対して異議を述べる権利を放棄します。</li>
              </ol>
            </section>

            {/* 第6条 */}
            <section>
              <h2 className="text-2xl mb-4 text-primary border-b border-gray-200 pb-2">第6条（クッキー等の使用）</h2>
              <ol className="list-decimal list-inside space-y-3 text-gray-700 ml-4">
                <li>当社は、クッキー、Webビーコンその他の類似技術を使用し、利用動向を分析します。</li>
                <li>収集される情報には個人が特定されないデータが含まれます。</li>
                <li>ユーザーはブラウザ設定によりクッキーを拒否することができますが、本サービスの一部が利用できなくなる可能性があります。</li>
              </ol>
            </section>

            {/* 第7条 */}
            <section>
              <h2 className="text-2xl mb-4 text-primary border-b border-gray-200 pb-2">第7条（第三者提供）</h2>
              <p className="text-gray-700 mb-3">当社は、以下の場合に限り個人情報を第三者に提供します。</p>
              <ol className="list-decimal list-inside space-y-2 text-gray-700 ml-4">
                <li>ユーザーの同意がある場合</li>
                <li>決済代行会社、配送会社、分析ツール提供者等、本サービス運営に必要な業務委託先への提供</li>
                <li>事業譲渡、合併等に伴う情報移転</li>
                <li>法令に基づく場合、または犯罪捜査等のための公的機関の請求がある場合</li>
              </ol>
              <p className="text-sm text-gray-600 mt-4">
                ※業務委託先は守秘義務契約のもとで利用目的の範囲でのみ利用します。
              </p>
            </section>

            {/* 第8条 */}
            <section>
              <h2 className="text-2xl mb-4 text-primary border-b border-gray-200 pb-2">第8条（個人情報の管理）</h2>
              <ol className="list-decimal list-inside space-y-3 text-gray-700 ml-4">
                <li>当社は、個人情報を適切に管理し、不正アクセス・漏洩・紛失等の防止に努めます。</li>
                <li>外部委託先に対しても適切な管理を義務付けます。</li>
              </ol>
            </section>

            {/* 第9条 */}
            <section>
              <h2 className="text-2xl mb-4 text-primary border-b border-gray-200 pb-2">第9条（情報の保管期間）</h2>
              <ol className="list-decimal list-inside space-y-3 text-gray-700 ml-4">
                <li>ユーザー情報は、利用目的の達成に必要な期間保管します。</li>
                <li>投稿画像・AI解析データは、ユーザー退会後も当社が必要と判断する期間保存します。</li>
                <li>法令に基づく保存義務がある情報は、関連法令に従って保存します。</li>
              </ol>
            </section>

            {/* 第10条 */}
            <section>
              <h2 className="text-2xl mb-4 text-primary border-b border-gray-200 pb-2">第10条（ユーザーの権利）</h2>
              <p className="text-gray-700 mb-3">ユーザーは、当社が保有する自身の個人情報について以下を求めることができます。</p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>開示</li>
                <li>訂正</li>
                <li>利用停止</li>
                <li>削除</li>
              </ul>
              <p className="text-gray-700 mt-4">
                ただし、当社の運営に著しい支障が生じる場合、または法令上削除できない場合は応じないことがあります。
              </p>
            </section>

            {/* 第11条 */}
            <section>
              <h2 className="text-2xl mb-4 text-primary border-b border-gray-200 pb-2">第11条（未成年者の利用）</h2>
              <p className="text-gray-700">
                未成年者が本サービスを利用する場合、親権者の同意があったものとみなします。
              </p>
            </section>

            {/* 第12条 */}
            <section>
              <h2 className="text-2xl mb-4 text-primary border-b border-gray-200 pb-2">第12条（安全管理措置）</h2>
              <p className="text-gray-700">
                当社は、個人情報の保護に必要な技術的・組織的安全管理措置を講じますが、漏洩・盗難等の完全な防止を保証するものではありません。
              </p>
            </section>

            {/* 第13条 */}
            <section>
              <h2 className="text-2xl mb-4 text-primary border-b border-gray-200 pb-2">第13条（免責事項）</h2>
              <p className="text-gray-700 mb-3">以下の場合、当社は一切責任を負いません。</p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>ユーザー自身の過失により情報が漏洩した場合</li>
                <li>第三者による不正アクセス、ウイルス等に起因する損害</li>
                <li>システム障害、通信障害により情報が消失した場合</li>
                <li>提携サービスにおける事故・障害</li>
              </ul>
            </section>

            {/* 第14条 */}
            <section>
              <h2 className="text-2xl mb-4 text-primary border-b border-gray-200 pb-2">第14条（ポリシーの変更）</h2>
              <p className="text-gray-700">
                当社は、本ポリシーを事前通知なく変更できます。変更後のポリシーはウェブサイトに掲載された時点から効力を生じます。
              </p>
            </section>

            {/* 第15条 */}
            <section>
              <h2 className="text-2xl mb-4 text-primary border-b border-gray-200 pb-2">第15条（お問い合わせ窓口）</h2>
              <p className="text-gray-700 mb-4">本ポリシーに関する問い合わせは以下までご連絡ください。</p>
              <div className="p-4 bg-gray-100 rounded-lg">
                <p className="text-primary">株式会社マイクロギャラリー</p>
                <p className="text-gray-700">Micro Gallery Japan 運営事務局</p>
                <p className="text-sm text-gray-600 mt-2">（メールアドレス）</p>
                <p className="text-sm text-gray-600">（住所）</p>
              </div>
            </section>

            {/* 第16条 */}
            <section>
              <h2 className="text-2xl mb-4 text-primary border-b border-gray-200 pb-2">第16条（準拠法・裁判管轄）</h2>
              <ol className="list-decimal list-inside space-y-3 text-gray-700 ml-4">
                <li>本ポリシーは日本法を準拠法とします。</li>
                <li>本サービスに関する紛争は、東京地方裁判所を第一審の専属的合意管轄裁判所とします。</li>
              </ol>
            </section>
          </div>

          {/* 最後の注意書き */}
          <div className="mt-12 p-6 bg-blue-50 border-l-4 border-primary rounded">
            <p className="text-sm text-gray-700">
              本プライバシーポリシーに関してご不明な点がございましたら、お問い合わせフォームよりご連絡ください。
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
