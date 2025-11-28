import { Header } from "./Header";
import { Footer } from "./Footer";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export function CommercialTransactionsPage() {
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
            <h1 className="text-4xl md:text-5xl mb-4 text-primary">特定商取引法に基づく表記</h1>
            <p className="text-gray-600">最終更新日：2025年○月○日</p>
          </div>

          {/* 規約本文 */}
          <div className="space-y-8">
            {/* 販売事業者 */}
            <section className="p-6 bg-gray-50 rounded-lg">
              <h2 className="text-2xl mb-4 text-primary">販売事業者</h2>
              <div className="space-y-2 text-gray-700">
                <p className="text-xl">株式会社マイクロギャラリー</p>
                <p className="text-sm text-gray-600">（英文：Micro Gallery Japan Inc.）</p>
              </div>
            </section>

            {/* 運営責任者 */}
            <section className="p-6 bg-gray-50 rounded-lg">
              <h2 className="text-2xl mb-4 text-primary">運営責任者</h2>
              <p className="text-gray-700">山田 隆</p>
            </section>

            {/* 所在地 */}
            <section className="p-6 bg-gray-50 rounded-lg">
              <h2 className="text-2xl mb-4 text-primary">所在地</h2>
              <p className="text-gray-700">（ここに住所を記載）</p>
              <p className="text-sm text-gray-500 mt-2">※登記住所を後で教えていただければ差し替えます。</p>
            </section>

            {/* お問い合わせ先 */}
            <section className="p-6 bg-gray-50 rounded-lg">
              <h2 className="text-2xl mb-4 text-primary">お問い合わせ先</h2>
              <div className="space-y-2 text-gray-700">
                <p><span className="font-medium">メールアドレス：</span>xxxxx@microgallery.co.jp</p>
                <p className="mt-4"><span className="font-medium">お問い合わせ受付時間：</span>平日 10:00〜17:00（日本時間）</p>
                <p className="text-sm text-gray-600 mt-2">※迅速な返信に努めますが、内容により数日お時間をいただく場合があります。</p>
              </div>
            </section>

            {/* 販売価格 */}
            <section className="p-6 bg-gray-50 rounded-lg">
              <h2 className="text-2xl mb-4 text-primary">販売価格</h2>
              <p className="text-gray-700">各商品ページに税込価格で表示しています。</p>
            </section>

            {/* 商品代金以外に必要な費用 */}
            <section className="p-6 bg-gray-50 rounded-lg">
              <h2 className="text-2xl mb-4 text-primary">商品代金以外に必要な費用</h2>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>送料：商品ページに個別記載</li>
                <li>振込手数料（銀行振込の場合）</li>
                <li>関税・輸入税（海外配送の場合、購入者負担）</li>
              </ul>
            </section>

            {/* 引き渡し時期 */}
            <section className="p-6 bg-gray-50 rounded-lg">
              <h2 className="text-2xl mb-4 text-primary">引き渡し時期</h2>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>注文確定後、アーティストからの発送準備が整い次第、配送手続きを行います。</li>
                <li>通常、注文確定後 3〜14営業日以内に発送します。</li>
                <li>作品の種類・アーティストの所在地等により前後する場合があります。</li>
              </ul>
            </section>

            {/* お支払い方法 */}
            <section className="p-6 bg-gray-50 rounded-lg">
              <h2 className="text-2xl mb-4 text-primary">お支払い方法</h2>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>クレジットカード（Stripe）</li>
                <li>Apple Pay / Google Pay（利用可能な場合）</li>
              </ul>
              <p className="text-sm text-gray-600 mt-4">※決済処理は外部決済代行会社（Stripe）に委託しており、当社はカード情報を保持しません。</p>
            </section>

            {/* お支払い期限 */}
            <section className="p-6 bg-gray-50 rounded-lg">
              <h2 className="text-2xl mb-4 text-primary">お支払い期限</h2>
              <p className="text-gray-700"><span className="font-medium">クレジットカード決済：</span>注文確定時に課金されます。</p>
            </section>

            {/* 返品・交換・キャンセルについて */}
            <section className="p-6 bg-red-50 border-l-4 border-red-500 rounded-lg">
              <h2 className="text-2xl mb-4 text-red-700">返品・交換・キャンセルについて（重要）</h2>
              
              <div className="space-y-6">
                <div className="p-4 bg-white rounded border border-red-200">
                  <p className="text-red-700 mb-2">
                    <span className="inline-block px-3 py-1 bg-red-100 rounded mb-2">原則として返品・交換・キャンセルはできません。</span>
                  </p>
                  <p className="text-sm text-gray-600">（アート作品の特性に基づく）</p>
                </div>

                <div>
                  <h3 className="text-xl mb-3 text-gray-800">次の条件のみ、当社の判断により対応する場合があります：</h3>
                  
                  <div className="bg-white p-4 rounded border border-gray-200 mb-4">
                    <h4 className="mb-3 text-gray-800">【対応条件】</h4>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                      <li>作品受取後 5日以内 に連絡があること</li>
                      <li>破損・汚損・誤配送など、明らかに当社またはアーティスト側の不備がある場合</li>
                      <li>写真・動画などの証拠提供がある場合</li>
                    </ul>
                  </div>

                  <div className="bg-white p-4 rounded border border-gray-200">
                    <h4 className="mb-3 text-gray-800">【対応不可の例】</h4>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                      <li>イメージ違い、色味の違い、サイズの印象違い</li>
                      <li>作品の個体差（筆跡・刷りムラ・質感等）</li>
                      <li>購入者都合の理由全般</li>
                      <li>6日以上経過後の連絡</li>
                      <li>受取拒否・長期不在</li>
                    </ul>
                  </div>
                </div>

                <p className="text-gray-700 italic">
                  返品・返金対応の可否は、すべて当社が最終判断します。
                </p>

                <div className="p-4 bg-white rounded border-2 border-red-300">
                  <h4 className="mb-2 text-red-700">チャージバックについて</h4>
                  <p className="text-gray-700">
                    クレジットカード会社へのチャージバック申請は、本サービスの利用規約違反となり、損害賠償請求の対象となる場合があります。
                  </p>
                </div>
              </div>
            </section>

            {/* 配送について */}
            <section className="p-6 bg-gray-50 rounded-lg">
              <h2 className="text-2xl mb-4 text-primary">配送について</h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg mb-2 text-gray-800">配送業者</h3>
                  <p className="text-gray-700">商品ページに記載（ヤマト運輸、佐川急便、DHLなど）</p>
                </div>

                <div>
                  <h3 className="text-lg mb-2 text-gray-800">配送中の事故</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                    <li>遅延・盗難・紛失・破損について、当社は責任を負いません。</li>
                    <li>海外配送時の関税・通関手続きは購入者負担となります。</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* 販売数量の制限 */}
            <section className="p-6 bg-gray-50 rounded-lg">
              <h2 className="text-2xl mb-4 text-primary">販売数量の制限</h2>
              <p className="text-gray-700 mb-2">
                作品は一点物が多く、販売数量には限りがあります。
              </p>
              <p className="text-gray-700">
                注文手続き完了後でも、重複注文等により販売できない場合があります。
              </p>
            </section>

            {/* 動作環境 */}
            <section className="p-6 bg-gray-50 rounded-lg">
              <h2 className="text-2xl mb-4 text-primary">動作環境</h2>
              <p className="text-gray-700">
                本サービスの利用に必要なインターネット環境・端末等は、ユーザー自身の負担で用意するものとします。
              </p>
            </section>

            {/* その他 */}
            <section className="p-6 bg-gray-50 rounded-lg">
              <h2 className="text-2xl mb-4 text-primary">その他</h2>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>商品画像は閲覧環境により色味が異なる場合があります。</li>
                <li>アーティストの都合、天災、物流障害等により発送が遅延する場合があります。</li>
                <li>当社は予告なく販売価格を変更することがあります。</li>
              </ul>
            </section>
          </div>

          {/* 最後の注意書き */}
          <div className="mt-12 p-6 bg-blue-50 border-l-4 border-primary rounded">
            <p className="text-sm text-gray-700">
              特定商取引法に基づく表記に関してご不明な点がございましたら、お問い合わせフォームよりご連絡ください。
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
