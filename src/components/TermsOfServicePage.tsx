import { Header } from "./Header";
import { Footer } from "./Footer";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export function TermsOfServicePage() {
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
            <h1 className="text-4xl md:text-5xl mb-4 text-primary">Micro Gallery利用規約</h1>
            <p className="text-gray-600">閲覧者・購入者向け / EC含む</p>
            <p className="text-sm text-gray-500 mt-2">最終更新日：2025年○月○日</p>
          </div>

          {/* 前文 */}
          <div className="mb-12 p-6 bg-gray-50 rounded-lg">
            <p className="text-gray-700 leading-relaxed">
              本利用規約（以下「本規約」といいます。）は、株式会社マイクロギャラリーおよびMicro Gallery Pte. Ltd.（以下総称して「当社」といいます。）が提供するウェブサイト「Micro Gallery Japan」（以下「本サービス」といいます。）の利用条件を定めるものです。
            </p>
            <p className="text-gray-700 leading-relaxed mt-4">
              本サービスを利用するすべての者（閲覧者・購入者その他一切の利用者、以下「ユーザー」といいます。）は、本規約に同意したものとみなします。
            </p>
          </div>

          {/* 規約本文 */}
          <div className="space-y-10">
            {/* 第1条 */}
            <section>
              <h2 className="text-2xl mb-4 text-primary border-b border-gray-200 pb-2">第1条（適用）</h2>
              <ol className="list-decimal list-inside space-y-3 text-gray-700 ml-4">
                <li>本規約は、ユーザーの本サービス利用に関する一切の関係に適用されます。</li>
                <li>当社が別途定めるガイドライン、注意書き等は本規約の一部を構成します。</li>
                <li>当社は、ユーザーへの事前通知なく本規約を変更でき、変更後の規約はウェブサイト掲載時点で効力を生じます。</li>
              </ol>
            </section>

            {/* 第2条 */}
            <section>
              <h2 className="text-2xl mb-4 text-primary border-b border-gray-200 pb-2">第2条（定義）</h2>
              <p className="text-gray-700 mb-3">本規約における用語の定義は以下のとおりとします。</p>
              <ul className="space-y-2 text-gray-700 ml-4">
                <li><span className="font-medium">「作品」：</span>アート作品（原画、プリント、写真その他当社が定めるもの）</li>
                <li><span className="font-medium">「ユーザーコンテンツ」：</span>ユーザーが投稿・提供した画像、文章、レビュー等</li>
                <li><span className="font-medium">「購入者」：</span>作品を購入したユーザー</li>
                <li><span className="font-medium">「閲覧者」：</span>アカウント登録の有無を問わず本サービスを利用する者</li>
              </ul>
            </section>

            {/* 第3条 */}
            <section>
              <h2 className="text-2xl mb-4 text-primary border-b border-gray-200 pb-2">第3条（禁止行為）</h2>
              <p className="text-gray-700 mb-3">ユーザーは以下の行為を行ってはなりません。</p>
              <ol className="list-decimal list-inside space-y-2 text-gray-700 ml-4">
                <li>法令・条例・公序良俗に反する行為</li>
                <li>虚偽情報の登録</li>
                <li>著作権・肖像権・商標権その他第三者の権利侵害</li>
                <li>不正アクセス、情報収集目的のスクレイピング</li>
                <li>当社または第三者への誹謗中傷</li>
                <li>チャージバックその他不当なクレーム行為</li>
                <li>当社が不適切と判断する一切の行為</li>
              </ol>
              <p className="text-gray-700 mt-4">
                当社は前記行為が認められた場合、理由の説明なく投稿削除、利用停止、アクセス拒否、損害賠償請求等を行うことができます。
              </p>
            </section>

            {/* 第4条 */}
            <section>
              <h2 className="text-2xl mb-4 text-primary border-b border-gray-200 pb-2">第4条（サービス提供の保証否認）</h2>
              <ol className="list-decimal list-inside space-y-3 text-gray-700 ml-4">
                <li>当社は、本サービスに関する正確性、完全性、継続性、適法性、有用性等につき、一切の保証を行いません。</li>
                <li>当社は、予告なくサービス内容を変更・停止・終了できます。</li>
                <li>当社は、システム障害、通信障害、第三者の妨害等によりユーザーに生じた損害について責任を負いません。</li>
              </ol>
            </section>

            {/* 第5条 */}
            <section>
              <h2 className="text-2xl mb-4 text-primary border-b border-gray-200 pb-2">第5条（アカウント管理）</h2>
              <ol className="list-decimal list-inside space-y-3 text-gray-700 ml-4">
                <li>ユーザーは登録情報を正確かつ最新の状態に保つものとします。</li>
                <li>アカウントの管理はユーザー自身が行い、第三者による利用に関する責任はユーザーが負うものとします。</li>
                <li>当社は、必要と認めた場合、登録情報の削除・修正を行うことができます。</li>
              </ol>
            </section>

            {/* 第6条 */}
            <section>
              <h2 className="text-2xl mb-4 text-primary border-b border-gray-200 pb-2">第6条（ユーザーコンテンツの取り扱い）</h2>
              <ol className="list-decimal list-inside space-y-3 text-gray-700 ml-4">
                <li>ユーザーは、投稿したユーザーコンテンツについて、当社に対し、永続的・取消不可・独占的・無償・譲渡可能・再許諾可能な利用権を付与します。</li>
                <li>当社はユーザーコンテンツを以下の目的で自由に利用できます：
                  <ul className="list-disc list-inside ml-6 mt-2 space-y-1">
                    <li>サイト運営</li>
                    <li>SNS・広告・PR資料</li>
                    <li>外部提携企業との情報共有</li>
                    <li>AI解析・AI学習データ</li>
                    <li>当社の将来の新規事業</li>
                  </ul>
                </li>
                <li>投稿後の削除請求はできません。当社が必要と判断した場合のみ非公開とします。</li>
                <li>当社はユーザーコンテンツを保存する義務を負いません。</li>
              </ol>
            </section>

            {/* 第7条 */}
            <section>
              <h2 className="text-2xl mb-4 text-primary border-b border-gray-200 pb-2">第7条（AI解析に関する同意）</h2>
              <ol className="list-decimal list-inside space-y-3 text-gray-700 ml-4">
                <li>当社は、ユーザーコンテンツに対し、色解析、タグ生成、特徴量抽出等のAI処理を行うことができます。</li>
                <li>AI解析結果の不正確性・不完全性について当社は責任を負いません。</li>
                <li>AI解析データの利用・保存・転用について、ユーザーは全ての権利行使を放棄するものとします。</li>
              </ol>
            </section>

            {/* 第8条 */}
            <section>
              <h2 className="text-2xl mb-4 text-primary border-b border-gray-200 pb-2">第8条（作品購入）</h2>
              <ol className="list-decimal list-inside space-y-3 text-gray-700 ml-4">
                <li>作品の購入契約は、購入者とアーティストとの間で成立するものであり、当社は代理人・仲介人ではありません。</li>
                <li>作品の品質、状態、色味、材質、サイズ等について、当社は一切の保証を行いません。</li>
                <li>当社は作品の真正性に関する保証を行いません。</li>
                <li>購入手続完了後、購入者によるキャンセルはできません。</li>
              </ol>
            </section>

            {/* 第9条 */}
            <section>
              <h2 className="text-2xl mb-4 text-primary border-b border-gray-200 pb-2">第9条（返品・返金・クレーム対応）</h2>
              <ol className="list-decimal list-inside space-y-3 text-gray-700 ml-4">
                <li>購入者は、作品受取後5日以内に、破損・汚損・誤配送等の明確な問題について、写真等の証拠とともにクレームを提出できます。</li>
                <li>5日を超過したクレームは一切受付けません。</li>
                <li>返品可否および返金の可否は当社の裁量によって最終決定します。</li>
                <li>チャージバック（クレジットカード会社への異議申立）は本規約違反となり、当社はユーザーに対し損害賠償請求を行うことができます。</li>
              </ol>
            </section>

            {/* 第10条 */}
            <section>
              <h2 className="text-2xl mb-4 text-primary border-b border-gray-200 pb-2">第10条（配送・関税・紛失）</h2>
              <ol className="list-decimal list-inside space-y-3 text-gray-700 ml-4">
                <li>配送中の破損、遅延、盗難、紛失について、当社は責任を負いません。</li>
                <li>運送会社の遅延・事故等についても当社は責任を負いません。</li>
                <li>海外配送に伴う関税、輸入税、その他手数料はユーザー負担とします。</li>
                <li>長期不在・受取拒否等により返送された場合、再配送費はすべてユーザー負担とします。</li>
              </ol>
            </section>

            {/* 第11条 */}
            <section>
              <h2 className="text-2xl mb-4 text-primary border-b border-gray-200 pb-2">第11条（免責事項）</h2>
              <ol className="list-decimal list-inside space-y-3 text-gray-700 ml-4">
                <li>当社は、ユーザー間のトラブル（真贋、品質不満等）について一切責任を負いません。</li>
                <li>当社は、軽過失により生じた損害について完全に免責されます。</li>
                <li>当社の責任が認められる場合であっても、賠償額の上限はユーザーが当社に支払った過去3ヶ月の金額とします。</li>
                <li>天変地異、戦争、テロ、感染症、停電、通信障害等に起因する損害についても免責されます。</li>
              </ol>
            </section>

            {/* 第12条 */}
            <section>
              <h2 className="text-2xl mb-4 text-primary border-b border-gray-200 pb-2">第12条（アカウント停止・削除）</h2>
              <p className="text-gray-700 mb-3">当社は以下の場合、理由説明なくアカウント停止、削除、投稿削除、アクセス拒否を行うことができます。</p>
              <ol className="list-decimal list-inside space-y-2 text-gray-700 ml-4">
                <li>本規約違反</li>
                <li>不当なクレームまたはチャージバック</li>
                <li>虚偽申告</li>
                <li>反社会的勢力との関係</li>
                <li>当社が不適切と判断した一切の行為</li>
              </ol>
            </section>

            {/* 第13条 */}
            <section>
              <h2 className="text-2xl mb-4 text-primary border-b border-gray-200 pb-2">第13条（知的財産権）</h2>
              <p className="text-gray-700">
                本サービスに関する著作権、商標権、デザイン、画像、コード等の一切の知的財産権は当社に帰属します。
              </p>
            </section>

            {/* 第14条 */}
            <section>
              <h2 className="text-2xl mb-4 text-primary border-b border-gray-200 pb-2">第14条（準拠法・裁判管轄）</h2>
              <ol className="list-decimal list-inside space-y-3 text-gray-700 ml-4">
                <li>本規約は日本法に準拠します。</li>
                <li>本サービスに関する紛争は東京地方裁判所を第一審の専属的合意管轄裁判所とします。</li>
              </ol>
            </section>

            {/* 第15条 */}
            <section>
              <h2 className="text-2xl mb-4 text-primary border-b border-gray-200 pb-2">第15条（その他）</h2>
              <ol className="list-decimal list-inside space-y-3 text-gray-700 ml-4">
                <li>本規約の一部が無効であっても、その他の規定は引き続き有効とします。</li>
                <li>当社はユーザーへの通知なく本サービス内容を変更できます。</li>
                <li>ユーザーは当社の書面による承諾なく、本規約に基づく権利義務を第三者へ譲渡できません。</li>
              </ol>
            </section>
          </div>

          {/* 最後の注意書き */}
          <div className="mt-12 p-6 bg-blue-50 border-l-4 border-primary rounded">
            <p className="text-sm text-gray-700">
              本利用規約に関してご不明な点がございましたら、お問い合わせフォームよりご連絡ください。
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
