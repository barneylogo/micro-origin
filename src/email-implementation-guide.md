# Micro Gallery メールテンプレート実装ガイド

## 📧 概要

Micro Gallery Japan（MGJ）の4種類のHTMLメールテンプレートです。  
それぞれのターゲットに最適化されたトーンとデザインで設計されています。

---

## 📁 ファイル構成

```
/email-artist-purchase.html    アーティスト向け - 作品購入通知
/email-corporate-sales.html    法人向け - 売上通知
/email-customer-order.html     購入者向け - 注文確認
/email-system-notice.html      管理者向け - システム通知
/email-implementation-guide.md 実装ガイド（このファイル）
```

---

## 🎨 デザインコンセプト

### 共通仕様
- **フォント**: Noto Sans JP（日本語）、システムフォント（英語）
- **基本カラー**: モノトーン（白・黒・グレー）
- **アクセント**: ゴールド `#C8A878`（枠線・ライン・ポイント使用）
- **ボタン**: 黒 `#111111`、角丸6px、太字
- **行間**: 1.7（読みやすさ重視）
- **レスポンシブ**: スマホ表示対応

### トーン別デザイン

#### 1️⃣ アーティスト向け - 温かく上品
- **カラー**: 白・ソフトグレー・黒
- **特徴**: 見出し横に32pxのゴールドライン、カードにゴールド枠線
- **雰囲気**: 寄り添う、サポートしている感

#### 2️⃣ 法人向け - シャープで整然
- **カラー**: 白・黒・グレー
- **特徴**: 表形式の情報整理、見出し下にゴールド下線
- **雰囲気**: ビジネスライク、信頼性重視

#### 3️⃣ 購入者向け - 温かく上品
- **カラー**: 白・黒・グレー
- **特徴**: 見出し横にゴールドライン、情報ボックスに左ボーダー
- **雰囲気**: 無印良品・Apple的な余白美

#### 4️⃣ 管理者向け - シャープで整然
- **カラー**: 白・黒・グレー + 警告色（赤・黄）
- **特徴**: アラートカード、表形式、視認性優先
- **雰囲気**: システム通知らしい即読性

---

## 🎨 カラーパレット

```css
/* 基本カラー */
#FFFFFF  /* 白 */
#111111  /* 黒（ボタン・ヘッダー） */
#333333  /* ダークグレー */
#666666  /* ミディアムグレー（本文） */
#F5F5F5  /* ライトグレー（背景） */
#E5E5E5  /* ボーダー */

/* アクセント */
#C8A878  /* ゴールド（枠線・ライン） */

/* 管理者向け警告色 */
#DC3545  /* レッド */
#FFC107  /* イエロー */
#FFF5F5  /* レッド背景 */
#FFFBF0  /* イエロー背景 */
```

---

## 🔧 変数一覧（差し込み）

### 1. アーティスト向け（email-artist-purchase.html）
```
{{WORK_ID}}         作品ID（例: WRK-20250120-ABC123）
{{WORK_TITLE}}      作品名
{{PURCHASE_DATE}}   購入日時
{{PRICE}}           販売価格（数値のみ、カンマ区切り推奨）
{{MYPAGE_URL}}      マイページURL
```

### 2. 法人向け（email-corporate-sales.html）
```
{{SPACE_ID}}        展示スペースID（例: SPC-20250115-XYZ789）
{{SPACE_NAME}}      展示スペース名
{{WORK_TITLE}}      作品名
{{PRICE}}           販売価格（数値のみ）
{{REVENUE}}         収益配分額（数値のみ）
{{DASHBOARD_URL}}   ダッシュボードURL
```

### 3. 購入者向け（email-customer-order.html）
```
{{CUSTOMER_NAME}}   お客様名
{{ORDER_ID}}        注文番号（例: SHP-20250120-DEF456）
{{WORK_TITLE}}      作品名
{{ARTIST_NAME}}     アーティスト名
{{PRICE}}           購入金額（数値のみ）
{{POSTAL_CODE}}     郵便番号
{{ADDRESS_LINE1}}   住所1行目
{{ADDRESS_LINE2}}   住所2行目
{{ORDER_URL}}       注文詳細URL
```

### 4. 管理者向け（email-system-notice.html）
```
{{NOTICE_TITLE}}    通知タイトル
{{NOTICE_SUMMARY}}  通知概要
{{SCHEDULED_DATE}}  実施日時
{{AFFECTED_AREA}}   影響範囲
{{STATUS}}          ステータス
{{DETAIL_CONTENT}}  詳細内容
{{ADMIN_URL}}       管理画面URL
```

---

## 💻 実装方法

### 推奨メールサービス
- **SendGrid** - テンプレート管理が簡単
- **AWS SES** - 大量送信に最適
- **Resend** - モダンなAPI
- **Postmark** - トランザクションメール特化

### 実装例（Node.js + Resend）

```javascript
import { Resend } from 'resend';
import fs from 'fs';

const resend = new Resend('YOUR_API_KEY');

// テンプレート読み込み
const template = fs.readFileSync('./email-artist-purchase.html', 'utf-8');

// 変数差し込み
const html = template
  .replace('{{WORK_ID}}', 'WRK-20250120-ABC123')
  .replace('{{WORK_TITLE}}', '夕暮れの街並み')
  .replace('{{PURCHASE_DATE}}', '2025年1月20日 14:30')
  .replace('{{PRICE}}', '45,000')
  .replace('{{MYPAGE_URL}}', 'https://microgallery.jp/mypage');

// メール送信
await resend.emails.send({
  from: 'Micro Gallery <noreply@microgallery.jp>',
  to: 'artist@example.com',
  subject: '作品が購入されました - Micro Gallery',
  html: html,
});
```

### 実装例（Python + SendGrid）

```python
import sendgrid
from sendgrid.helpers.mail import Mail

# テンプレート読み込み
with open('./email-artist-purchase.html', 'r', encoding='utf-8') as f:
    template = f.read()

# 変数差し込み
html = template \
    .replace('{{WORK_ID}}', 'WRK-20250120-ABC123') \
    .replace('{{WORK_TITLE}}', '夕暮れの街並み') \
    .replace('{{PURCHASE_DATE}}', '2025年1月20日 14:30') \
    .replace('{{PRICE}}', '45,000') \
    .replace('{{MYPAGE_URL}}', 'https://microgallery.jp/mypage')

# メール送信
sg = sendgrid.SendGridAPIClient(api_key='YOUR_API_KEY')
message = Mail(
    from_email='noreply@microgallery.jp',
    to_emails='artist@example.com',
    subject='作品が購入されました - Micro Gallery',
    html_content=html
)
sg.send(message)
```

---

## ✅ テストチェックリスト

### 表示確認
- [ ] Gmail（Web・iOS・Android）
- [ ] Outlook（Windows・Mac・Web）
- [ ] Apple Mail（macOS・iOS）
- [ ] Yahoo! Mail
- [ ] スマホ表示（縦・横）

### 機能確認
- [ ] すべての変数が正しく差し込まれているか
- [ ] リンクが正しく動作するか
- [ ] ボタンがクリック可能か
- [ ] 日本語フォントが表示されているか
- [ ] 画像が表示されているか（今回は使用なし）

### アクセシビリティ
- [ ] スクリーンリーダー対応（role="presentation"）
- [ ] コントラスト比（WCAG AA準拠）
- [ ] 読みやすい文字サイズ（最小12px）

---

## 🚨 注意事項

### メールクライアント制限
1. **CSSの制限**: インラインスタイルのみ使用（すでに対応済み）
2. **Flexbox非対応**: テーブルレイアウトを使用（すでに対応済み）
3. **フォント**: Noto Sans JPが表示されない環境はシステムフォントにフォールバック

### セキュリティ
- 送信元アドレスは必ずSPF/DKIM/DMARC設定済みドメインを使用
- リンクは必ずHTTPSを使用
- 個人情報を含む変数はログに記録しない

### パフォーマンス
- HTMLファイルサイズ: 各20KB以下（軽量）
- 外部リソース: なし（すべてインライン）
- 画像: なし（将来追加する場合はCDN推奨）

---

## 📊 85項目のメール送信ポイント対応

このテンプレートは、MGJの85項目のメール送信ポイントに対応しています。  
用途に応じて4種類のテンプレートを使い分けてください。

### 使い分け例
| 対象 | テンプレート | 送信タイミング例 |
|------|------------|----------------|
| アーティスト | email-artist-purchase.html | 作品購入時、発送完了時、入金時 |
| 法人 | email-corporate-sales.html | 作品販売時、月次レポート、契約更新 |
| 購入者 | email-customer-order.html | 注文確認、発送通知、到着確認 |
| 管理者 | email-system-notice.html | システムエラー、メンテナンス、アラート |

---

## 🔄 カスタマイズガイド

### ヘッダーロゴを画像に変更する場合
```html
<!-- 現在（テキスト） -->
<h1 style="color: #FFFFFF; ...">Micro Gallery</h1>

<!-- 変更後（画像） -->
<img src="https://cdn.microgallery.jp/logo-white.png" 
     alt="Micro Gallery" 
     style="height: 32px; display: block; margin: 0 auto;" />
```

### アクセントカラーを変更する場合
- ゴールド `#C8A878` をすべて置換
- 推奨: サイトのブランドカラーと統一

### フッターにSNSリンクを追加する場合
```html
<td style="padding: 40px 32px; ...">
  <p>Micro Gallery</p>
  <div style="margin: 16px 0;">
    <a href="https://twitter.com/microgallery">Twitter</a> | 
    <a href="https://instagram.com/microgallery">Instagram</a>
  </div>
  <p>このメールは送信専用です</p>
</td>
```

---

## 📞 サポート

質問や問題があれば、開発チームまでお問い合わせください。

**テンプレートバージョン**: 1.0.0  
**最終更新日**: 2025年1月20日  
**作成者**: Figma Make AI  

---

## 📝 変更履歴

### v1.0.0（2025-01-20）
- 初回リリース
- 4種類のメールテンプレート作成
- アーティスト・法人・購入者・管理者向けにトーン別デザイン
- レスポンシブ対応
- アクセントゴールド導入
