import { useState } from "react";
import { downloadFile, fileMapping } from "./utils/emailTemplateFiles";

// 共通カラー
const sharedColors = {
  white: "#FFFFFF",
  black: "#111111",
  darkGray: "#333333",
  mediumGray: "#666666",
  lightGray: "#F5F5F5",
  border: "#E5E5E5",
  gold: "#C8A878", // アクセントゴールド
};

// ==========================================
// 1. アーティスト向け：温かく上品
// ==========================================
const artistStyles = {
  container: {
    fontFamily: "'Noto Sans JP', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    maxWidth: "600px",
    margin: "0 auto",
    backgroundColor: sharedColors.white,
  },
  header: {
    backgroundColor: sharedColors.black,
    padding: "40px 32px",
    textAlign: "center" as const,
    borderRadius: "14px 14px 0 0",
  },
  logo: {
    color: sharedColors.white,
    fontSize: "22px",
    fontWeight: "400",
    margin: "0",
    letterSpacing: "0.15em",
  },
  content: {
    padding: "48px 32px",
    backgroundColor: sharedColors.white,
  },
  heading: {
    color: sharedColors.black,
    fontSize: "18px",
    fontWeight: "500",
    marginTop: "0",
    marginBottom: "8px",
    lineHeight: "1.5",
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  headingLine: {
    width: "32px",
    height: "2px",
    backgroundColor: sharedColors.gold,
  },
  text: {
    color: sharedColors.mediumGray,
    fontSize: "14px",
    lineHeight: "1.7",
    margin: "0 0 28px 0",
  },
  card: {
    backgroundColor: sharedColors.lightGray,
    padding: "32px",
    borderRadius: "8px",
    marginTop: "32px",
    marginBottom: "32px",
    border: `1px solid ${sharedColors.gold}`,
  },
  button: {
    display: "inline-block",
    padding: "16px 48px",
    backgroundColor: sharedColors.black,
    color: sharedColors.white,
    textDecoration: "none",
    borderRadius: "6px",
    fontSize: "14px",
    fontWeight: "600",
    marginTop: "16px",
  },
  footer: {
    padding: "40px 32px",
    backgroundColor: sharedColors.lightGray,
    textAlign: "center" as const,
  },
};

function ArtistPurchaseNotification() {
  return (
    <div style={artistStyles.container}>
      <div style={artistStyles.header}>
        <h1 style={artistStyles.logo}>Micro Gallery</h1>
      </div>
      
      <div style={artistStyles.content}>
        <h2 style={artistStyles.heading}>
          <span style={artistStyles.headingLine}></span>
          作品が購入されました
        </h2>
        
        <p style={artistStyles.text}>
          おめでとうございます。<br />
          あなたの作品が新しいオーナーの元へ届けられます。
        </p>

        <div style={artistStyles.card}>
          <div style={{ marginBottom: "24px" }}>
            <div style={{ color: sharedColors.mediumGray, fontSize: "12px", marginBottom: "8px" }}>作品ID</div>
            <div style={{ color: sharedColors.black, fontSize: "14px", fontWeight: "500" }}>WRK-20250120-ABC123</div>
          </div>
          <div style={{ marginBottom: "24px" }}>
            <div style={{ color: sharedColors.mediumGray, fontSize: "12px", marginBottom: "8px" }}>作品名</div>
            <div style={{ color: sharedColors.black, fontSize: "14px", fontWeight: "500" }}>夕暮れの街並み</div>
          </div>
          <div style={{ marginBottom: "24px" }}>
            <div style={{ color: sharedColors.mediumGray, fontSize: "12px", marginBottom: "8px" }}>購入日時</div>
            <div style={{ color: sharedColors.black, fontSize: "14px" }}>2025年1月20日 14:30</div>
          </div>
          <div>
            <div style={{ color: sharedColors.mediumGray, fontSize: "12px", marginBottom: "8px" }}>販売価格</div>
            <div style={{ color: sharedColors.black, fontSize: "22px", fontWeight: "600" }}>¥45,000</div>
          </div>
        </div>

        <p style={artistStyles.text}>
          作品の発送準備をお願いいたします。<br />
          発送手続きの詳細は、マイページからご確認いただけます。
        </p>

        <div style={{ textAlign: "center" as const, marginTop: "40px" }}>
          <a href="#" style={artistStyles.button}>マイページで確認</a>
        </div>
      </div>

      <div style={artistStyles.footer}>
        <p style={{ color: sharedColors.mediumGray, fontSize: "12px", margin: "0 0 8px 0" }}>
          Micro Gallery
        </p>
        <p style={{ color: sharedColors.mediumGray, fontSize: "11px", margin: "0" }}>
          このメールは送信専用です
        </p>
      </div>
    </div>
  );
}

// ==========================================
// 2. 法人向け：シャープで整然
// ==========================================
const corporateStyles = {
  container: {
    fontFamily: "'Noto Sans JP', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    maxWidth: "600px",
    margin: "0 auto",
    backgroundColor: sharedColors.white,
  },
  header: {
    backgroundColor: sharedColors.black,
    padding: "36px 28px",
    textAlign: "center" as const,
    borderRadius: "12px 12px 0 0",
  },
  logo: {
    color: sharedColors.white,
    fontSize: "20px",
    fontWeight: "500",
    margin: "0",
    letterSpacing: "0.1em",
  },
  content: {
    padding: "40px 28px",
    backgroundColor: sharedColors.white,
  },
  heading: {
    color: sharedColors.black,
    fontSize: "18px",
    fontWeight: "600",
    marginTop: "0",
    marginBottom: "4px",
    lineHeight: "1.4",
    paddingBottom: "12px",
    borderBottom: `2px solid ${sharedColors.gold}`,
  },
  text: {
    color: sharedColors.mediumGray,
    fontSize: "14px",
    lineHeight: "1.7",
    margin: "0 0 28px 0",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse" as const,
    marginTop: "28px",
    marginBottom: "28px",
    border: `1px solid ${sharedColors.gold}`,
    borderRadius: "4px",
    overflow: "hidden",
  },
  button: {
    display: "inline-block",
    padding: "14px 40px",
    backgroundColor: sharedColors.black,
    color: sharedColors.white,
    textDecoration: "none",
    borderRadius: "6px",
    fontSize: "14px",
    fontWeight: "600",
    marginTop: "16px",
  },
  footer: {
    padding: "32px 28px",
    backgroundColor: sharedColors.lightGray,
    textAlign: "center" as const,
  },
};

function CorporateSalesNotification() {
  return (
    <div style={corporateStyles.container}>
      <div style={corporateStyles.header}>
        <h1 style={corporateStyles.logo}>Micro Gallery</h1>
      </div>
      
      <div style={corporateStyles.content}>
        <h2 style={corporateStyles.heading}>
          展示作品が販売されました
        </h2>
        
        <p style={corporateStyles.text}>
          貴社で展示中の作品が販売されました。売上詳細は下記の通りです。
        </p>

        <table style={corporateStyles.table}>
          <tbody>
            <tr>
              <td style={{ 
                padding: "16px", 
                backgroundColor: sharedColors.lightGray,
                borderBottom: `1px solid ${sharedColors.border}`,
                fontSize: "13px",
                color: sharedColors.mediumGray,
                width: "40%",
                fontWeight: "500"
              }}>
                展示スペースID
              </td>
              <td style={{ 
                padding: "16px", 
                borderBottom: `1px solid ${sharedColors.border}`,
                fontSize: "14px",
                color: sharedColors.darkGray,
                fontWeight: "500"
              }}>
                SPC-20250115-XYZ789
              </td>
            </tr>
            <tr>
              <td style={{ 
                padding: "16px", 
                backgroundColor: sharedColors.lightGray,
                borderBottom: `1px solid ${sharedColors.border}`,
                fontSize: "13px",
                color: sharedColors.mediumGray,
                fontWeight: "500"
              }}>
                展示スペース名
              </td>
              <td style={{ 
                padding: "16px", 
                borderBottom: `1px solid ${sharedColors.border}`,
                fontSize: "14px",
                color: sharedColors.darkGray,
                fontWeight: "500"
              }}>
                本社1階エントランス
              </td>
            </tr>
            <tr>
              <td style={{ 
                padding: "16px", 
                backgroundColor: sharedColors.lightGray,
                borderBottom: `1px solid ${sharedColors.border}`,
                fontSize: "13px",
                color: sharedColors.mediumGray,
                fontWeight: "500"
              }}>
                作品名
              </td>
              <td style={{ 
                padding: "16px", 
                borderBottom: `1px solid ${sharedColors.border}`,
                fontSize: "14px",
                color: sharedColors.darkGray
              }}>
                夕暮れの街並み
              </td>
            </tr>
            <tr>
              <td style={{ 
                padding: "16px", 
                backgroundColor: sharedColors.lightGray,
                borderBottom: `1px solid ${sharedColors.border}`,
                fontSize: "13px",
                color: sharedColors.mediumGray,
                fontWeight: "500"
              }}>
                販売価格
              </td>
              <td style={{ 
                padding: "16px", 
                borderBottom: `1px solid ${sharedColors.border}`,
                fontSize: "16px",
                color: sharedColors.darkGray,
                fontWeight: "600"
              }}>
                ¥45,000
              </td>
            </tr>
            <tr>
              <td style={{ 
                padding: "16px", 
                backgroundColor: sharedColors.lightGray,
                fontSize: "13px",
                color: sharedColors.mediumGray,
                fontWeight: "500"
              }}>
                貴社への収益配分
              </td>
              <td style={{ 
                padding: "16px", 
                fontSize: "20px",
                color: sharedColors.black,
                fontWeight: "700"
              }}>
                ¥13,500
              </td>
            </tr>
          </tbody>
        </table>

        <p style={corporateStyles.text}>
          次回の展示作品選定をお願いいたします。<br />
          売上詳細は法人ダッシュボードからご確認いただけます。
        </p>

        <div style={{ textAlign: "center" as const, marginTop: "36px" }}>
          <a href="#" style={corporateStyles.button}>ダッシュボードを確認</a>
        </div>
      </div>

      <div style={corporateStyles.footer}>
        <p style={{ color: sharedColors.mediumGray, fontSize: "12px", margin: "0 0 6px 0" }}>
          Micro Gallery
        </p>
        <p style={{ color: sharedColors.mediumGray, fontSize: "11px", margin: "0" }}>
          このメールは送信専用です
        </p>
      </div>
    </div>
  );
}

// ==========================================
// 3. 購入者向け：温かく上品
// ==========================================
const customerStyles = {
  container: {
    fontFamily: "'Noto Sans JP', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    maxWidth: "600px",
    margin: "0 auto",
    backgroundColor: sharedColors.white,
  },
  header: {
    backgroundColor: sharedColors.black,
    padding: "44px 32px",
    textAlign: "center" as const,
    borderRadius: "14px 14px 0 0",
  },
  logo: {
    color: sharedColors.white,
    fontSize: "22px",
    fontWeight: "300",
    margin: "0",
    letterSpacing: "0.2em",
  },
  content: {
    padding: "52px 32px",
    backgroundColor: sharedColors.white,
  },
  heading: {
    color: sharedColors.black,
    fontSize: "18px",
    fontWeight: "500",
    marginTop: "0",
    marginBottom: "8px",
    lineHeight: "1.5",
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  headingLine: {
    width: "32px",
    height: "2px",
    backgroundColor: sharedColors.gold,
  },
  text: {
    color: sharedColors.mediumGray,
    fontSize: "14px",
    lineHeight: "1.7",
    margin: "0 0 32px 0",
  },
  card: {
    backgroundColor: sharedColors.lightGray,
    padding: "36px",
    borderRadius: "8px",
    marginTop: "36px",
    marginBottom: "36px",
    border: `1px solid ${sharedColors.gold}`,
  },
  infoBox: {
    backgroundColor: sharedColors.white,
    padding: "20px",
    borderRadius: "6px",
    marginTop: "28px",
    borderLeft: `3px solid ${sharedColors.gold}`,
  },
  button: {
    display: "inline-block",
    padding: "16px 48px",
    backgroundColor: sharedColors.black,
    color: sharedColors.white,
    textDecoration: "none",
    borderRadius: "6px",
    fontSize: "14px",
    fontWeight: "600",
    marginTop: "20px",
  },
  footer: {
    padding: "40px 32px",
    backgroundColor: sharedColors.white,
    textAlign: "center" as const,
    borderTop: `1px solid ${sharedColors.border}`,
  },
};

function CustomerOrderConfirmation() {
  return (
    <div style={customerStyles.container}>
      <div style={customerStyles.header}>
        <h1 style={customerStyles.logo}>Micro Gallery</h1>
      </div>
      
      <div style={customerStyles.content}>
        <h2 style={customerStyles.heading}>
          <span style={customerStyles.headingLine}></span>
          ご注文ありがとうございます
        </h2>
        
        <p style={customerStyles.text}>
          山田太郎 様<br />
          <br />
          この度はMicro Galleryでアート作品をご購入いただき、<br />
          誠にありがとうございます。
        </p>

        <div style={customerStyles.card}>
          <div style={{ marginBottom: "28px" }}>
            <div style={{ color: sharedColors.mediumGray, fontSize: "12px", marginBottom: "10px" }}>注文番号</div>
            <div style={{ color: sharedColors.black, fontSize: "14px", fontWeight: "500" }}>SHP-20250120-DEF456</div>
          </div>
          <div style={{ marginBottom: "28px" }}>
            <div style={{ color: sharedColors.mediumGray, fontSize: "12px", marginBottom: "10px" }}>作品名</div>
            <div style={{ color: sharedColors.black, fontSize: "14px", fontWeight: "500" }}>夕暮の街並み</div>
          </div>
          <div style={{ marginBottom: "28px" }}>
            <div style={{ color: sharedColors.mediumGray, fontSize: "12px", marginBottom: "10px" }}>アーティスト</div>
            <div style={{ color: sharedColors.black, fontSize: "14px" }}>佐藤花子</div>
          </div>
          <div style={{ marginBottom: "28px" }}>
            <div style={{ color: sharedColors.mediumGray, fontSize: "12px", marginBottom: "10px" }}>購入金額</div>
            <div style={{ color: sharedColors.black, fontSize: "22px", fontWeight: "600" }}>¥45,000</div>
          </div>
          <div>
            <div style={{ color: sharedColors.mediumGray, fontSize: "12px", marginBottom: "10px" }}>お届け先</div>
            <div style={{ color: sharedColors.darkGray, fontSize: "14px", lineHeight: "1.7" }}>
              〒150-0001<br />
              東京都渋谷区神宮前1-2-3<br />
              アートマンション101
            </div>
          </div>
        </div>

        <div style={customerStyles.infoBox}>
          <p style={{ color: sharedColors.mediumGray, fontSize: "13px", lineHeight: "1.7", margin: "0" }}>
            作品の発送準備が整い次第、配送状況をメールでお知らせいたします。<br />
            大切にお届けいたしますので、到着までしばらくお待ちください。
          </p>
        </div>

        <div style={{ textAlign: "center" as const, marginTop: "44px" }}>
          <a href="#" style={customerStyles.button}>注文詳細を確認</a>
        </div>
      </div>

      <div style={customerStyles.footer}>
        <p style={{ color: sharedColors.mediumGray, fontSize: "12px", margin: "0 0 6px 0" }}>
          Micro Gallery
        </p>
        <p style={{ color: sharedColors.mediumGray, fontSize: "11px", margin: "0" }}>
          このメールは送信専用です
        </p>
      </div>
    </div>
  );
}

// ==========================================
// 4. 管理者向け：シャープで整然
// ==========================================
const adminColors = {
  red: "#DC3545",
  yellow: "#FFC107",
  redBg: "#FFF5F5",
  yellowBg: "#FFFBF0",
};

const adminStyles = {
  container: {
    fontFamily: "'Noto Sans JP', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    maxWidth: "600px",
    margin: "0 auto",
    backgroundColor: sharedColors.white,
  },
  header: {
    backgroundColor: sharedColors.black,
    padding: "32px 24px",
    textAlign: "left" as const,
    borderRadius: "12px 12px 0 0",
  },
  logo: {
    color: sharedColors.white,
    fontSize: "18px",
    fontWeight: "600",
    margin: "0",
    letterSpacing: "0.05em",
  },
  content: {
    padding: "36px 24px",
    backgroundColor: sharedColors.white,
  },
  heading: {
    color: sharedColors.black,
    fontSize: "18px",
    fontWeight: "700",
    marginTop: "0",
    marginBottom: "4px",
    lineHeight: "1.3",
    paddingBottom: "10px",
    borderBottom: `2px solid ${sharedColors.gold}`,
  },
  text: {
    color: sharedColors.mediumGray,
    fontSize: "14px",
    lineHeight: "1.7",
    margin: "0 0 24px 0",
  },
  alertCard: {
    padding: "20px 24px",
    borderRadius: "4px",
    marginTop: "24px",
    marginBottom: "24px",
    borderLeft: "4px solid",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse" as const,
    marginTop: "24px",
    marginBottom: "24px",
    border: `1px solid ${sharedColors.gold}`,
  },
  footer: {
    padding: "28px 24px",
    backgroundColor: sharedColors.lightGray,
    textAlign: "center" as const,
  },
};

function SystemNotification() {
  return (
    <div style={adminStyles.container}>
      <div style={adminStyles.header}>
        <h1 style={adminStyles.logo}>Micro Gallery [SYSTEM]</h1>
      </div>
      
      <div style={adminStyles.content}>
        <div style={{
          ...adminStyles.alertCard,
          backgroundColor: adminColors.yellowBg,
          borderLeftColor: adminColors.yellow,
        }}>
          <div style={{ 
            fontSize: "11px", 
            color: adminColors.yellow, 
            fontWeight: "700",
            marginBottom: "10px",
            textTransform: "uppercase" as const,
            letterSpacing: "0.05em"
          }}>
            ⚠ Notice
          </div>
          <h2 style={{ 
            color: sharedColors.black,
            marginBottom: "0",
            fontSize: "16px",
            fontWeight: "600"
          }}>
            システムメンテナンス実施のお知らせ
          </h2>
        </div>
        
        <p style={adminStyles.text}>
          下記の日時でシステムメンテナンスを実施します。
        </p>

        <table style={adminStyles.table}>
          <tbody>
            <tr>
              <td style={{ 
                padding: "14px 16px", 
                backgroundColor: sharedColors.lightGray,
                borderBottom: `1px solid ${sharedColors.border}`,
                fontSize: "13px",
                color: sharedColors.mediumGray,
                width: "35%",
                fontWeight: "600"
              }}>
                実施日時
              </td>
              <td style={{ 
                padding: "14px 16px", 
                borderBottom: `1px solid ${sharedColors.border}`,
                fontSize: "14px",
                color: sharedColors.darkGray,
                fontWeight: "600"
              }}>
                2025年1月25日（土）2:00〜6:00
              </td>
            </tr>
            <tr>
              <td style={{ 
                padding: "14px 16px", 
                backgroundColor: sharedColors.lightGray,
                borderBottom: `1px solid ${sharedColors.border}`,
                fontSize: "13px",
                color: sharedColors.mediumGray,
                fontWeight: "600"
              }}>
                影響範囲
              </td>
              <td style={{ 
                padding: "14px 16px", 
                borderBottom: `1px solid ${sharedColors.border}`,
                fontSize: "14px",
                color: sharedColors.darkGray
              }}>
                全サービス
              </td>
            </tr>
            <tr>
              <td style={{ 
                padding: "14px 16px", 
                backgroundColor: sharedColors.lightGray,
                fontSize: "13px",
                color: sharedColors.mediumGray,
                fontWeight: "600"
              }}>
                ステータス
              </td>
              <td style={{ 
                padding: "14px 16px", 
                fontSize: "14px",
                color: sharedColors.darkGray
              }}>
                予定通り実施
              </td>
            </tr>
          </tbody>
        </table>

        <div style={{
          marginTop: "28px",
          padding: "20px",
          backgroundColor: sharedColors.lightGray,
          borderRadius: "4px",
          fontSize: "13px",
          color: sharedColors.mediumGray,
          lineHeight: "1.7",
          borderLeft: `3px solid ${sharedColors.gold}`,
        }}>
          <strong style={{ color: sharedColors.black }}>【詳細内容】</strong><br />
          データベースの最適化とセキュリティアップデートを実施します。<br />
          メンテナンス中は全機能が利用できなくなります。
        </div>

        <div style={{ marginTop: "28px" }}>
          <a href="#" style={{ 
            color: sharedColors.black,
            fontSize: "14px",
            fontWeight: "600",
            textDecoration: "underline"
          }}>
            → 管理画面で詳細を確認
          </a>
        </div>
      </div>

      <div style={adminStyles.footer}>
        <p style={{ color: sharedColors.mediumGray, fontSize: "12px", margin: "0 0 6px 0", fontWeight: "600" }}>
          Micro Gallery System
        </p>
        <p style={{ color: sharedColors.mediumGray, fontSize: "11px", margin: "0" }}>
          自動送信メール
        </p>
      </div>
    </div>
  );
}

// ==========================================
// メインコンポーネント
// ==========================================
export default function EmailTemplates() {
  const [selectedTemplate, setSelectedTemplate] = useState<string>("artist");

  const templates = [
    { 
      id: "artist", 
      name: "アーティスト向け", 
      description: "温かく上品",
      component: <ArtistPurchaseNotification /> 
    },
    { 
      id: "corporate", 
      name: "法人向け", 
      description: "シャープで整然",
      component: <CorporateSalesNotification /> 
    },
    { 
      id: "customer", 
      name: "購入者向け", 
      description: "温かく上品",
      component: <CustomerOrderConfirmation /> 
    },
    { 
      id: "system", 
      name: "管理者向け", 
      description: "シャープで整然",
      component: <SystemNotification /> 
    },
  ];

  // ファイルダウンロード用データ
  const downloadFiles = [
    {
      name: "email-artist-purchase.html",
      label: "アーティスト向けHTML",
      description: "作品購入通知テンプレート"
    },
    {
      name: "email-corporate-sales.html",
      label: "法人向けHTML",
      description: "売上通知テンプレート"
    },
    {
      name: "email-customer-order.html",
      label: "購入者向けHTML",
      description: "注文確認テンプレート"
    },
    {
      name: "email-system-notice.html",
      label: "管理者向けHTML",
      description: "システム通知テンプレート"
    },
    {
      name: "email-implementation-guide.md",
      label: "実装ガイド（Markdown）",
      description: "完全な実装マニュアル"
    }
  ];

  const handleDownload = (fileName: string) => {
    // ファイルへのリンクを開く
    downloadFile(fileName, fileMapping[fileName]);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ナビゲーションヘッダー */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-gray-900 mb-1">MGJ メールテンプレート</h1>
              <p className="text-sm text-gray-500">洗練されたトーン別デザイン</p>
            </div>
            <a href="#/" className="text-gray-600 hover:text-gray-900 text-sm">
              サイトに戻る
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* テンプレート選択サイドバー */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <h2 className="text-gray-900 mb-4">テンプレート一覧</h2>
              <div className="space-y-2">
                {templates.map((template) => (
                  <button
                    key={template.id}
                    onClick={() => setSelectedTemplate(template.id)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                      selectedTemplate === template.id
                        ? "bg-gray-900 text-white shadow-md"
                        : "bg-gray-50 text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    <div className="mb-1">{template.name}</div>
                    <div className={`text-xs ${
                      selectedTemplate === template.id ? "text-gray-300" : "text-gray-500"
                    }`}>
                      {template.description}
                    </div>
                  </button>
                ))}
              </div>
              
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="flex items-center gap-2 mb-3">
                  <div style={{ 
                    width: "20px", 
                    height: "3px", 
                    backgroundColor: "#C8A878" 
                  }}></div>
                  <p className="text-xs text-gray-500">アクセントゴールド</p>
                </div>
                <p className="text-sm text-gray-600">
                  全{templates.length}種類のトーン別デザイン
                </p>
              </div>
            </div>

            {/* ダウンロードセクション */}
            <div className="bg-white rounded-xl border border-gray-200 p-5 mt-6">
              <h2 className="text-gray-900 mb-4">📦 ファイルダウンロード</h2>
              <p className="text-sm text-gray-600 mb-4">
                エンジニア向けHTMLファイル
              </p>
              <div className="space-y-2">
                {downloadFiles.map((file) => (
                  <button
                    key={file.name}
                    onClick={() => handleDownload(file.name)}
                    className="w-full text-left px-3 py-2.5 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors border border-gray-200 hover:border-gray-300"
                  >
                    <div className="text-sm text-gray-900 mb-0.5">{file.label}</div>
                    <div className="text-xs text-gray-500">{file.description}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* プレビューエリア */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="mb-6">
                <h2 className="text-gray-900 mb-2">
                  {templates.find((t) => t.id === selectedTemplate)?.name}
                </h2>
                <p className="text-sm text-gray-600">
                  {templates.find((t) => t.id === selectedTemplate)?.description}のデザイン
                </p>
              </div>

              {/* メールプレビュー */}
              <div className="border border-gray-300 rounded-lg overflow-hidden shadow-sm">
                <div className="bg-gray-100 px-4 py-2 border-b border-gray-300">
                  <p className="text-xs text-gray-600">メールプレビュー</p>
                </div>
                <div className="bg-gray-50 p-8">
                  {templates.find((t) => t.id === selectedTemplate)?.component}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}