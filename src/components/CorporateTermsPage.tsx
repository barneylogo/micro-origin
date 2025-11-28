import { useState } from "react";
import { motion } from "motion/react";
import { useNavigate, useLocation } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Checkbox } from "./ui/checkbox";
import { Separator } from "./ui/separator";
import { ScrollArea } from "./ui/scroll-area";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "./ui/collapsible";
import {
  ImagePlus,
  Package,
  DollarSign,
  ChevronDown,
  CheckCircle,
  Shield,
  Info,
  ArrowLeft,
  Printer,
  Download
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function CorporateTermsPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { artwork, space } = location.state || {};

  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    section1: false,
    section2: false,
    section3: false,
  });

  const toggleSection = (section: string) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const handleConfirm = () => {
    if (!agreedToTerms) return;
    navigate('/artwork-confirmation', { state: { artwork, space } });
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = () => {
    // 印刷ダイアログを開き、PDF保存を促す
    window.print();
  };

  if (!artwork || !space) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#FAF9F6] to-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">作品情報が見つかりません</p>
          <Button onClick={() => navigate('/corporate-spaces')}>
            スペース一覧に戻る
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FAF9F6] to-white">
      <Header />

      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* 戻るボタン - 印刷時は非表示 */}
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="mb-6 text-gray-600 print:hidden"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          作品選択に戻る
        </Button>

        {/* ページタイトル */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="w-16 h-16 bg-gradient-to-br from-[#C3A36D] to-[#D4B478] rounded-full flex items-center justify-center mx-auto mb-4 print:hidden">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl text-[#3A3A3A] mb-3">
            この作品を展示する前に
          </h1>
          <p className="text-lg text-gray-700">
            3つの大切な確認をお願いします。
          </p>
        </motion.div>

        {/* 選択した作品のサマリー - 印刷時は非表示 */}
        <Card className="bg-white mb-8 border-2 border-[#C3A36D]/30 print:hidden">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="w-24 h-24 flex-shrink-0">
                <ImageWithFallback
                  src={artwork.image}
                  alt={artwork.title}
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
              <div className="flex-1">
                <h3 className="text-lg text-[#3A3A3A]">{artwork.title}</h3>
                <p className="text-sm text-gray-600">
                  {typeof artwork.artist === 'string' ? artwork.artist : artwork.artist.name}
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  展示場所: {space.name}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-500">訪問者販売価格</p>
                <p className="text-2xl text-[#C3A36D]">
                  {typeof artwork.price === 'number' ? `¥${artwork.price.toLocaleString()}` : artwork.price}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 3つのポイント（折りたたみ式） */}
        <div className="space-y-4 mb-8 print:hidden">
          {/* 1. 展示について */}
          <Collapsible open={openSections.section1}>
            <Card className="bg-white hover:shadow-md transition-shadow">
              <CardHeader>
                <CollapsibleTrigger
                  onClick={() => toggleSection("section1")}
                  className="flex items-start gap-4 w-full text-left cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <ImagePlus className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-lg mb-2 flex items-center justify-between">
                      <span>🖼️ 展示について</span>
                      <ChevronDown
                        className={`w-5 h-5 text-gray-400 transition-transform ${
                          openSections.section1 ? "rotate-180" : ""
                        }`}
                      />
                    </CardTitle>
                    <p className="text-sm text-gray-600">
                      あなたのスペースにアートを飾るための基本ルールです。
                    </p>
                  </div>
                </CollapsibleTrigger>
              </CardHeader>
              <CollapsibleContent>
                <CardContent className="space-y-3 text-sm text-gray-700 border-t pt-4">
                  <p>✓ 作品はアーティストから直接お届けされます（無料）</p>
                  <p>✓ 展示料・登録料は一切かかりません</p>
                  <p>✓ 作品の設置・取り外しは同封のマニュアルに従ってください</p>
                  <p>✓ QRコードが同封されていますので、作品の近くに設置してください（訪問者が作品を購入できます）</p>
                  <Separator className="my-3" />
                  <p className="text-xs text-gray-500">
                    ※ 将来的にサービス内容が変更される場合は、事前にお知らせします。
                  </p>
                </CardContent>
              </CollapsibleContent>
            </Card>
          </Collapsible>

          {/* 2. 作品の扱いについて */}
          <Collapsible open={openSections.section2}>
            <Card className="bg-white hover:shadow-md transition-shadow">
              <CardHeader>
                <CollapsibleTrigger
                  onClick={() => toggleSection("section2")}
                  className="flex items-start gap-4 w-full text-left cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                    <Package className="w-6 h-6 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-lg mb-2 flex items-center justify-between">
                      <span>📦 作品の扱いについて</span>
                      <ChevronDown
                        className={`w-5 h-5 text-gray-400 transition-transform ${
                          openSections.section2 ? "rotate-180" : ""
                        }`}
                      />
                    </CardTitle>
                    <p className="text-sm text-gray-600">
                      破損や紛失時は保険でカバーされます。安心して展示ください。
                    </p>
                  </div>
                </CollapsibleTrigger>
              </CardHeader>
              <CollapsibleContent>
                <CardContent className="space-y-3 text-sm text-gray-700 border-t pt-4">
                  <p>✓ 作品は善良な管理者の注意をもって取り扱ってください</p>
                  <p>✓ 万が一破損・汚損が起きた場合は、速やかにMGJにご連絡ください</p>
                  <p>✓ 保険の範囲内で補償されます（故意・重大な過失を除く）</p>
                  <p>✓ 返送時は同封の専用箱をご使用ください</p>
                  <Separator className="my-3" />
                  <div className="p-3 bg-green-50 rounded-lg">
                    <p className="text-xs text-green-800 flex items-start gap-2">
                      <Shield className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span>通常の展示における傷や劣化は保険でカバーされますので、安心して展示していただけます。</span>
                    </p>
                  </div>
                </CardContent>
              </CollapsibleContent>
            </Card>
          </Collapsible>

          {/* 3. 報酬と仕組み */}
          <Collapsible open={openSections.section3}>
            <Card className="bg-white hover:shadow-md transition-shadow">
              <CardHeader>
                <CollapsibleTrigger
                  onClick={() => toggleSection("section3")}
                  className="flex items-start gap-4 w-full text-left cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center flex-shrink-0">
                    <DollarSign className="w-6 h-6 text-yellow-600" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-lg mb-2 flex items-center justify-between">
                      <span>💳 報酬と仕組み</span>
                      <ChevronDown
                        className={`w-5 h-5 text-gray-400 transition-transform ${
                          openSections.section3 ? "rotate-180" : ""
                        }`}
                      />
                    </CardTitle>
                    <p className="text-sm text-gray-600">
                      販売時には自動的に報酬が付与されます。
                    </p>
                  </div>
                </CollapsibleTrigger>
              </CardHeader>
              <CollapsibleContent>
                <CardContent className="space-y-3 text-sm text-gray-700 border-t pt-4">
                  <p>✓ 展示中の作品が売れた場合、売上の10％が報酬として還元されます</p>
                  <p>✓ 報酬は3か月ごとにお支払いします</p>
                  <p>✓ 展示自体に費用はかかりません（完全無料）</p>
                  <p>✓ 報酬の詳細は管理画面でいつでも確認できます</p>
                  <Separator className="my-3" />
                  <div className="p-3 bg-yellow-50 rounded-lg">
                    <p className="text-xs text-yellow-800 flex items-start gap-2">
                      <Info className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span>報酬の計算方法や支払い条件は、運営状況に応じて見直す場合があります。その際は事前にお知らせします。</span>
                    </p>
                  </div>
                </CardContent>
              </CollapsibleContent>
            </Card>
          </Collapsible>
        </div>

        {/* 利用規約 */}
        <Card className="bg-white mb-8">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-xl text-[#3A3A3A]">
                利用規約
              </CardTitle>
              <div className="flex gap-2 print:hidden">
                <Button
                  onClick={handlePrint}
                  variant="outline"
                  size="sm"
                  className="border-[#C3A36D] text-[#C3A36D] hover:bg-[#C3A36D]/5"
                >
                  <Printer className="w-4 h-4 mr-2" />
                  印刷
                </Button>
                <Button
                  onClick={handleDownloadPDF}
                  variant="outline"
                  size="sm"
                  className="border-[#C3A36D] text-[#C3A36D] hover:bg-[#C3A36D]/5"
                >
                  <Download className="w-4 h-4 mr-2" />
                  PDF
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[500px] w-full rounded-lg border border-gray-200 p-6 print:h-auto print:border-0">
              <div className="space-y-6 text-sm text-gray-700 leading-relaxed" id="terms-content">
                <div>
                  <h2 className="text-xl text-[#3A3A3A] mb-4">
                    MGJ 法人向け利用規約<br />
                    （マイクロギャラリー利用規約・販売型中心）
                  </h2>
                  <p className="text-xs text-gray-500 mb-4">
                    最終更新日: 2025年1月1日
                  </p>
                </div>

                <Separator />

                <div>
                  <h3 className="text-base text-[#3A3A3A] mb-3">第1条（目的）</h3>
                  <p>
                    本規約は、株式会社MGJ（以下「甲」といいます。）が運営するアート展示・販売プラットフォーム「Micro Gallery Japan」（以下「本サービス」といいます。）を通じて、法人・団体等（以下「乙」といいます。）が自社または管理する空間にアート作品を展示し、販売を行うにあたり、甲と乙との間の権利義務関係を定めることを目的とします。
                  </p>
                </div>

                <div>
                  <h3 className="text-base text-[#3A3A3A] mb-3">第2条（定義）</h3>
                  <ol className="list-decimal list-inside space-y-2 ml-4">
                    <li>「アーティスト」とは、甲のサービスに登録し、作品を出品する者をいいます。</li>
                    <li>「マイクロギャラリー」とは、本規約に同意し、甲を通じてアート作品を展示する法人・団体をいいます。</li>
                    <li>「作品」とは、アーティストが登録し、甲が承認したアート作品をいいます。</li>
                    <li>「展示」とは、乙が管理する空間において、作品を物理的に設置し、閲覧に供することをいいます。</li>
                    <li>「販売」とは、展示された作品が購入希望者により取引されることをいいます。</li>
                  </ol>
                </div>

                <div>
                  <h3 className="text-base text-[#3A3A3A] mb-3">第3条（契約の成立）</h3>
                  <p>
                    乙が本サービス上で「同意して展示を確定する」等のボタンをクリックした時点で、本規約に同意したものとみなし、甲と乙との間に本契約が成立します。
                  </p>
                </div>

                <div>
                  <h3 className="text-base text-[#3A3A3A] mb-3">第4条（サービスの内容）</h3>
                  <ol className="list-decimal list-inside space-y-2 ml-4">
                    <li>甲は乙に対し、オンライン���でアート作品を選択・展示・販売できる機能を提供します。</li>
                    <li>乙は、甲が定める方法により、登録した空間に作品を展示できます。</li>
                    <li>乙は、展示された作品が販売された場合、甲が定める条件に基づき報酬を受け取ることができます。</li>
                    <li>甲は、市場環境やサービス運営上の都合により、本サービスの条件または報酬体系を変更することができます。変更の際は、甲が乙に事前通知し、Webサイト上にて内容を告知します。</li>
                  </ol>
                </div>

                <div>
                  <h3 className="text-base text-[#3A3A3A] mb-3">第5条（費用）</h3>
                  <ol className="list-decimal list-inside space-y-2 ml-4">
                    <li>初年度において、乙は登録料・展示料・利用料等の費用を一切負担しません。</li>
                    <li>甲は、将来的に本サービスの一部を有料化する場合があります。その際は乙に事前通知を行い、乙が新しい条件に同意した場合にのみ適用されます。</li>
                  </ol>
                </div>

                <div>
                  <h3 className="text-base text-[#3A3A3A] mb-3">第6条（展示および取扱い）</h3>
                  <ol className="list-decimal list-inside space-y-2 ml-4">
                    <li>作品は、アーティストから乙へ直接発送されます。甲は作品の保管・転送を行いません。</li>
                    <li>乙は、作品を善良な管理者の注意をもって取り扱い、展示場所を適切に維持するものとします。</li>
                    <li>作品の設置および取り外しは、甲の提供する展示マニュアルに従うものとします。</li>
                    <li>作品の梱包・返送には、甲が支給する専用箱を使用するものとします。</li>
                  </ol>
                </div>

                <div>
                  <h3 className="text-base text-[#3A3A3A] mb-3">第7条（破損・汚損・紛失）</h3>
                  <ol className="list-decimal list-inside space-y-2 ml-4">
                    <li>展示中に作品が破損、汚損、紛失した場合、乙は速やかに甲に報告するものとします。</li>
                    <li>甲が指定する保険契約により補償が可能な場合は、その範囲で補償を行います。</li>
                    <li>故意または重大な過失による損害については、乙が作品の評価額を上限として負担するものとします。</li>
                  </ol>
                </div>

                <div>
                  <h3 className="text-base text-[#3A3A3A] mb-3">第8条（展示作品の選定）</h3>
                  <ol className="list-decimal list-inside space-y-2 ml-4">
                    <li>乙は、AIによる提案または手動選択により作品を選定できます。</li>
                    <li>甲は、作品内容が公序良俗に反する場合、または社会通念上不適切と判断した場合、展示を拒否できるものとします。</li>
                    <li>甲は、その理由を乙に開示する義務を負いません。</li>
                  </ol>
                </div>

                <div>
                  <h3 className="text-base text-[#3A3A3A] mb-3">第9条（報酬および支払い）</h3>
                  <ol className="list-decimal list-inside space-y-2 ml-4">
                    <li>展示作品が販売された場合、甲は購入者からの売上金を受領し、所定の手数料を控除のうえ、乙に報酬を支払います。</li>
                    <li>報酬の算定方法および支払い時期は、甲が別途定める条件によります。現行では、販売価格の一部を報酬として、3か月ごとにお支払いします。</li>
                    <li>甲は、必要に応じて報酬体系や支払い条件を変更できるものとし、その場合は乙に事前通知します。</li>
                  </ol>
                </div>

                <div>
                  <h3 className="text-base text-[#3A3A3A] mb-3">第10条（禁止事項）</h3>
                  <p className="mb-2">乙は、以下の行為を行ってはならないものとします。</p>
                  <ol className="list-decimal list-inside space-y-2 ml-4">
                    <li>作品の複製、改変、転売、または無断利用。</li>
                    <li>展示目的以外での作品の使用。</li>
                    <li>アーティストまたは甲の信用を損なう行為。</li>
                    <li>法令、公序良俗に反する行為。</li>
                  </ol>
                </div>

                <div>
                  <h3 className="text-base text-[#3A3A3A] mb-3">第11条（契約の終了）</h3>
                  <ol className="list-decimal list-inside space-y-2 ml-4">
                    <li>乙は、いつでも本サービスの利用停止を申請することができます。</li>
                    <li>甲は、乙が本規約に違反した場合、契約を解除できるものとします。</li>
                    <li>契約終了時に展示中の作品は、乙の負担でアーティストへ返送するものとします。</li>
                  </ol>
                </div>

                <div>
                  <h3 className="text-base text-[#3A3A3A] mb-3">第12条（免責事項）</h3>
                  <ol className="list-decimal list-inside space-y-2 ml-4">
                    <li>甲は、乙が展示・販売する作品に関して、購入希望者または第三者との間で生じた紛争について一切の責任を負いません。</li>
                    <li>甲は、天災・通信障害その他の不可抗力によりサービスを提供できない場合、責任を負いません。</li>
                  </ol>
                </div>

                <div>
                  <h3 className="text-base text-[#3A3A3A] mb-3">第13条（知的財産権）</h3>
                  <p>
                    本サービス内のすべての情報、画像、ロゴ、文章、プログラム等の知的財産権は、甲または正当な権利者に帰属します。
                  </p>
                </div>

                <div>
                  <h3 className="text-base text-[#3A3A3A] mb-3">第14条（電子同意）</h3>
                  <p>
                    乙がウェブサイト上で「同意する」等のボタンをクリックし登録手続きを完了した場合、本契約は電子的に成立し、書面契約と同一の効力を有するものとします。
                  </p>
                </div>

                <div>
                  <h3 className="text-base text-[#3A3A3A] mb-3">第15条（準拠法および管轄）</h3>
                  <p>
                    本規約は日本法に準拠し、甲の本店所在地を管轄する地方裁判所を第一審の専属的管轄裁判所とします。
                  </p>
                </div>

                <Separator className="my-6" />

                <div>
                  <h3 className="text-base text-[#3A3A3A] mb-3">附則</h3>
                  <p>本規約は2025年1月1日から施行します。</p>
                </div>

                <div className="mt-8 p-4 bg-[#FAF9F6] rounded-lg border border-[#C3A36D]/30">
                  <p className="text-sm text-gray-700 text-center">
                    株式会社MGJ<br />
                    〒000-0000 東京都○○区○○ ○-○-○<br />
                    お問い合わせ: info@microgalleryjapan.com
                  </p>
                </div>
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* 同意セクション - 印刷時は非表示 */}
        <Card className="bg-gradient-to-br from-white to-[#FAF9F6] border-2 border-[#C3A36D]/30 print:hidden">
          <CardContent className="pt-8 pb-8">
            <div className="flex items-start gap-4 mb-6">
              <Checkbox
                id="terms-agreement"
                checked={agreedToTerms}
                onCheckedChange={(checked) => setAgreedToTerms(checked as boolean)}
                className="mt-1"
              />
              <label
                htmlFor="terms-agreement"
                className="text-base text-[#3A3A3A] cursor-pointer leading-relaxed"
              >
                すべての内容を確認しました。<br />
                <span className="text-lg">この作品をうちの空間に迎え入れます。</span>
              </label>
            </div>

            <Button
              onClick={handleConfirm}
              disabled={!agreedToTerms}
              className="w-full h-14 bg-gradient-to-r from-[#C3A36D] to-[#D4B478] hover:opacity-90 text-white text-lg disabled:opacity-40"
            >
              <CheckCircle className="w-5 h-5 mr-2" />
              同意して展示を確定する
            </Button>

            <p className="text-xs text-gray-500 text-center mt-4">
              （※ 利用規約への同意をもって展示が成立します）
            </p>
          </CardContent>
        </Card>
      </div>

      <Footer />

      {/* 印刷用のスタイル */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #terms-content, #terms-content * {
            visibility: visible;
          }
          .print\\:hidden {
            display: none !important;
          }
          .print\\:h-auto {
            height: auto !important;
          }
          .print\\:border-0 {
            border: 0 !important;
          }
          header, footer {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}
