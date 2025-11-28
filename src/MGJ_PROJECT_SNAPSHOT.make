# Micro Gallery Japan (MGJ) - プロジェクトスナップショット
**作成日**: 2025年1月27日  
**バージョン**: v1.2.0  
**形式**: .make ファイル

---

## 📋 目次

1. [プロジェクト概要](#プロジェクト概要)
2. [技術スタック](#技術スタック)
3. [ファイル構造](#ファイル構造)
4. [ページ一覧](#ページ一覧)
5. [最新の変更履歴](#最新の変更履歴)
6. [主要コンポーネント](#主要コンポーネント)
7. [ルーティング設定](#ルーティング設定)
8. [デザインシステム](#デザインシステム)
9. [今後の開発予定](#今後の開発予定)

---

## プロジェクト概要

**Micro Gallery Japan (MGJ)** は、アーティストと企業をつなぎアート作品を展示・販売できるプラットフォームの公式サイトです。

### ビジネスモデル
- **ターゲット**: アーティスト（作品を展示・販売したい人）と法人（空間を彩りながらアート販売で収益を得たい人）
- **収益モデル**: 展示は完全無料。作品が売れた場合のみ法人に収益が還元される（10%コミッション）
- **特徴**: QRコード展示システム、AI作品レコメンデーション、データ分析機能

### デザインコンセプト
- **トーン**: Apple × Pinterest × 現代ギャラリー
- **カラー**: 白とグレーを基調に、ベージュ（#E5DCC8）やテラコッタ（#C3A36D）など自然で温かみのある色をアクセントに使用
- **フォント**: Noto Sans JP
- **スタイル**: モダンでミニマルな日本的デザイン、感情的で没入感のある体験

---

## 技術スタック

### フロントエンド
- **React 18** - UIライブラリ
- **TypeScript** - 型安全性
- **React Router v6 (HashRouter)** - ルーティング
- **Tailwind CSS v4.0** - スタイリング
- **Motion (Framer Motion)** - アニメーション
- **shadcn/ui** - UIコンポーネントライブラリ
- **Lucide React** - アイコン
- **Recharts** - チャート・グラフ
- **react-hook-form@7.55.0** - フォーム管理
- **sonner@2.0.3** - トースト通知

### ビルド・ツール
- **Vite** - ビルドツール
- **PostCSS** - CSS処理

---

## ファイル構造

```
├── App.tsx                              # メインアプリケーション・ルーティング
├── PAGE_INDEX.md                        # ページ管理システム (P01-P22)
├── CHANGELOG.md                         # 変更履歴
├── Attributions.md                      # クレジット
├── components/
│   ├── HomePage.tsx                     # P01: ホームページ
│   ├── LoginPage.tsx                    # P04: ログインページ
│   ├── ArtistPage.tsx                   # P02: アーティスト紹介
│   ├── CorporatePage.tsx                # P03: 法人紹介
│   │
│   ├── # アーティスト向けページ
│   ├── ArtistSignupPage.tsx             # P05: アーティスト新規登録
│   ├── ArtistWelcomePage.tsx            # P19: ウェルカムページ
│   ├── ArtistProfileEditPage.tsx        # P20: プロフィール編集
│   ├── ArtistDashboard.tsx              # P06: ダッシュボード
│   ├── ArtworkRegistrationPage.tsx      # P07: 作品登録
│   ├── ArtworkPublishPage.tsx           # P08: 作品公開
│   ├── ArtworkEditPage.tsx              # 作品編集
│   ├── ArtworkRecallPage.tsx            # 作品回収
│   ├── ArtworkListPage.tsx              # P21: 作品一覧
│   ├── ArtworkViewPage.tsx              # P18: 作品ビュー (QRランディング)
│   ├── ContractPage.tsx                 # 契約ページ
│   │
│   ├── # 法人向けページ
│   ├── CorporateSignupPage.tsx          # P09: 法人新規登録
│   ├── CorporateDashboard.tsx           # P10: 法人ダッシュボード
│   ├── CorporateSpacesPage.tsx          # P11: スペース一覧
│   ├── CorporateSpaceDetailPage.tsx     # P12: スペース詳細
│   ├── CorporateProfilePage.tsx         # P17: 法人プロフィール管理
│   ├── CorporateSalesHistoryPage.tsx    # 売上履歴
│   ├── CorporateTermsPage.tsx           # P15: 利用規約
│   ├── CorporateDisplayRequestPage.tsx  # 展示申請
│   ├── ArtworkSelectionPage.tsx         # P13: 作品選択
│   ├── ArtworkConfirmationPage.tsx      # P14: 作品確認
│   │
│   ├── # 購入関連
│   ├── PurchasePage.tsx                 # P22: 購入手続き
│   │
│   ├── # 共通コンポーネント
│   ├── Header.tsx                       # ヘッダー
│   ├── Footer.tsx                       # フッター
│   ├── HeroSection.tsx                  # ヒーローセクション
│   ├── AboutSection.tsx                 # About
│   ├── HowItWorksSection.tsx            # 仕組み説明
│   ├── GallerySection.tsx               # ギャラリー
│   ├── BenefitsSection.tsx              # メリット紹介
│   ├── CTASection.tsx                   # CTA
│   ├── AIArtRecommendationDialog.tsx    # AI推薦ダイアログ
│   │
│   ├── figma/
│   │   └── ImageWithFallback.tsx        # 画像フォールバックコンポーネント
│   │
│   └── ui/                              # shadcn/ui コンポーネント (50+)
│       ├── button.tsx
│       ├── card.tsx
│       ├── dialog.tsx
│       ├── form.tsx
│       ├── input.tsx
│       ├── select.tsx
│       ├── table.tsx
│       ├── tabs.tsx
│       └── ... (他多数)
│
├── styles/
│   └── globals.css                      # グローバルスタイル・デザイントークン
│
└── guidelines/
    └── Guidelines.md                    # 開発ガイドライン
```

---

## ページ一覧

### 公開ページ (パブリック)
- **P01**: ホームページ (`/`)
- **P02**: アーティスト紹介 (`/artists`)
- **P03**: 法人紹介 (`/corporate`)
- **P04**: ログイン (`/login`)
- **P21**: 作品一覧 (`/artworks`) ⭐
- **P22**: 購入手続き (`/purchase/:artworkId`) ⭐

### アーティスト向けページ
- **P05**: アーティスト新規登録 (`/signup/artist`)
- **P19**: ウェルカムページ (`/signup/artist/welcome`) ⭐
- **P20**: プロフィール編集 (`/signup/artist/profile`) ⭐
- **P06**: ダッシュボード (`/dashboard`)
- **P07**: 作品登録 (`/artwork-registration`)
- **P08**: 作品公開 (`/artwork-publish`)
- **P18**: 作品ビュー - QRランディング (`/artwork/:artworkId`) ⭐

### 法人向けページ
- **P09**: 法人新規登録 (`/signup/corporate`)
- **P10**: 法人ダッシュボード (`/corporate-dashboard`)
- **P11**: スペース一覧 (`/corporate-spaces`)
- **P12**: スペース詳細 (`/corporate-space/:spaceId`) ⭐
- **P17**: 法人プロフィール管理 (`/corporate-profile`) ⭐
- **P13**: 作品選択 (`/artwork-selection`)
- **P14**: 作品確認 (`/artwork-confirmation`)
- **P15**: 利用規約 (`/corporate-terms`)
- **P16**: 契約完了 (`/contract`)

⭐ = 最近追加されたページ

---

## 最新の変更履歴

### 2025年1月27日 - バグ修正とUI改善

#### 1. CorporateDashboard - スペース管理タブの遷移問題を修正

**問題**: 
- 法人ダッシュボードの「スペース管理」タブから各スペースの「詳細を見る」ボタンがワークしていなかった
- ボタンが`e.preventDefault()`と`window.location.href`を使用しており、ハッシュルーターと干渉

**解決策**:
- `Link`コンポーネントをカード全体の外側に配置
- ボタンを削除し、シンプルな`div`で「詳細を見る」表示を実装
- React Routerの`Link`コンポーネントのみを使用

**変更ファイル**: `/components/CorporateDashboard.tsx`

#### 2. CorporateSpaceDetailPage - 不要なフィールドを削除

**問題**: 
- 壁面サイズと照明環境は取得できないデータだが、表示・編集フィールドに存在していた

**解決策**:
- スペース詳細情報から壁面サイズと照明環境を削除
- スペース編集ダイアログから該当入力フィールドを削除
- グリッドレイアウトを4カラムから2カラムに変更（登録日と累計売上のみ）

**変更ファイル**: `/components/CorporateSpaceDetailPage.tsx`

---

### 2025年10月24日 - アーティスト登録フロー改善

#### 概要
アーティスト登録フローをシンプル化し、ドロップ率を低減するための改善を実施。

#### 主な変更
1. **ArtistWelcomePage の簡素化**
   - 創業者メッセージカードを削除
   - 情報セクションを削除
   - プロフィール編集への導線を強化
   - アクションを2つに絞り込み

2. **ArtistProfileEditPage の新規作成**
   - プロフィール写真アップロード
   - 来歴・経歴の入力（動的フォーム）
   - 作品説明のテキストエリア
   - スキップオプション提供

3. **ArtworkRegistrationPage の改善**
   - 創業者メッセージを削除
   - 「ご安心ください」カードを追加
   - 契約への不安を解消する情報を明記

#### 設計思想
- 情報量の削減
- 明確なアクション提示
- 心理的安全性の確保
- 不安の解消

---

## 主要コンポーネント

### 1. App.tsx - ルーティング設定

```tsx
import { HashRouter as Router, Routes, Route } from "react-router-dom";
// 全22ページ + 追加機能ページをルーティング
```

### 2. Header.tsx - グローバルナビゲーション

**機能**:
- ロゴとナビゲーションリンク
- ログイン状態の管理
- レスポンシブメニュー

**主要リンク**:
- 作品一覧
- アーティストについて
- 法人について
- ログイン

### 3. CorporateDashboard.tsx - 法人ダッシュボード

**タブ構成**:
- ダッシュボード (収益分析、グラフ)
- スペース管理 (登録スペース一覧)
- 作品一覧 (レコメンド、お気に入り)
- 配送状況
- サポート

**主要機能**:
- 収益データのビジュアライゼーション (Recharts)
- スペースカードからスペース詳細への遷移
- AI作品推薦ダイアログ
- 通知・クイックリンク

### 4. CorporateSpaceDetailPage.tsx - スペース詳細

**セクション**:
1. スペース情報（写真、登録日、累計売上）
2. 展示中の作品（パフォーマンス指標）
3. 閲覧データとトレンド分析
4. 展示履歴
5. 管理アクションエリア
6. 通知＆リマインダー（サイドバー）

**機能**:
- スペース編集ダイアログ
- スペース削除確認
- AI作品提案
- グラフによるデータ可視化

### 5. ArtworkViewPage.tsx - 作品ビュー (QRランディング)

**デザインコンセプト**: Apple × Pinterest × 現代ギャラリー

**セクション**:
- Hero Section (フルスクリーン作品画像)
- 作品情報 (タイトル、アーティスト、価格)
- 作品ストーリー
- 作品詳細情報
- アーティスト紹介
- 購入エリア（CTA）
- MGJブランドサインオフ

**特徴**:
- パララックス効果
- 段階的アニメーション
- ミニマル × ラグジュアリー
- モバイルで2スクロール以内に完結

### 6. PurchasePage.tsx - 購入手続き

**レイアウト**: 2カラム（左：作品情報固定、右：入力フォーム）

**フォーム項目**:
- 配送先情報（名前、住所、電話、メール）
- 支払い情報（カード番号、名義、有効期限、CVV）
- 利用規約同意

**機能**:
- react-hook-form によるバリデーション
- sticky 固定レイアウト
- 購入完了ダイアログ
- セキュリティ情報の明示

### 7. AIArtRecommendationDialog.tsx - AI推薦ダイアログ

**機能**:
- スペースに最適な作品をAIが提案
- スペース情報の表示
- 複数作品のカード表示
- 展示申請ボタン

---

## ルーティング設定

```tsx
// App.tsx から抜粋

<Routes>
  {/* 公開ページ */}
  <Route path="/" element={<HomePage />} />
  <Route path="/login" element={<LoginPage />} />
  <Route path="/artworks" element={<ArtworkListPage />} />
  <Route path="/artists" element={<ArtistPage />} />
  <Route path="/corporate" element={<CorporatePage />} />

  {/* アーティスト向け */}
  <Route path="/signup/artist" element={<ArtistSignupPage />} />
  <Route path="/signup/artist/welcome" element={<ArtistWelcomePage />} />
  <Route path="/signup/artist/profile" element={<ArtistProfileEditPage />} />
  <Route path="/signup/artist/artworks" element={<ArtworkRegistrationPage />} />
  <Route path="/signup/artist/contract" element={<ContractPage />} />
  <Route path="/dashboard" element={<ArtistDashboard />} />
  <Route path="/artwork-publish" element={<ArtworkPublishPage />} />
  <Route path="/artwork/:artworkId" element={<ArtworkViewPage />} />
  <Route path="/artwork-edit/:artworkId" element={<ArtworkEditPage />} />
  <Route path="/artwork-recall/:artworkId" element={<ArtworkRecallPage />} />
  <Route path="/purchase/:artworkId" element={<PurchasePage />} />

  {/* 法人向け */}
  <Route path="/signup/corporate" element={<CorporateSignupPage />} />
  <Route path="/corporate-dashboard" element={<CorporateDashboard />} />
  <Route path="/corporate-spaces" element={<CorporateSpacesPage />} />
  <Route path="/corporate-space/:spaceId" element={<CorporateSpaceDetailPage />} />
  <Route path="/corporate-profile" element={<CorporateProfilePage />} />
  <Route path="/corporate-sales-history" element={<CorporateSalesHistoryPage />} />
  <Route path="/corporate-terms" element={<CorporateTermsPage />} />
  <Route path="/artwork-selection" element={<ArtworkSelectionPage />} />
  <Route path="/artwork-confirmation" element={<ArtworkConfirmationPage />} />
  <Route path="/display/:artworkId" element={<CorporateDisplayRequestPage />} />

  {/* フォールバック */}
  <Route path="*" element={<HomePage />} />
</Routes>
```

---

## デザインシステム

### カラーパレット

```css
/* styles/globals.css から抜粋 */

:root {
  /* プライマリカラー（ブラウン系） */
  --primary: 42.1% 0.027 45.5;        /* #6B5B4A */
  
  /* アクセントカラー（ゴールド系） */
  --accent: 63.7% 0.055 71.6;         /* #C3A36D */
  
  /* 背景色 */
  --background: 0 0% 100%;            /* 白 */
  --muted: 210 40% 96.1%;             /* 薄いグレー */
  
  /* テキスト */
  --foreground: 222.2 84% 4.9%;       /* ダークグレー */
  --muted-foreground: 215.4 16.3% 46.9%;
  
  /* ボーダー */
  --border: 214.3 31.8% 91.4%;
  
  /* デストラクティブ（削除等） */
  --destructive: 0 84.2% 60.2%;       /* 赤 */
}
```

### タイポグラフィ

```css
/* フォントファミリー */
font-family: 'Noto Sans JP', sans-serif;

/* 見出し */
h1 { font-size: 2.5rem; font-weight: 700; }
h2 { font-size: 2rem; font-weight: 600; }
h3 { font-size: 1.5rem; font-weight: 600; }

/* 本文 */
p { font-size: 1rem; line-height: 1.7; }
```

### スペーシング

Tailwind CSS のデフォルトスペーシングスケールを使用:
- `gap-4` (1rem / 16px)
- `gap-6` (1.5rem / 24px)
- `p-6` (1.5rem padding)
- `py-8` (2rem vertical padding)

### レイアウト

**コンテナ**:
```tsx
<div className="container mx-auto px-6 py-8">
```

**グリッド**:
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
```

**カード**:
```tsx
<Card className="bg-white hover:shadow-lg transition-all">
  <CardHeader>
    <CardTitle>タイトル</CardTitle>
  </CardHeader>
  <CardContent>コンテンツ</CardContent>
</Card>
```

---

## 主要な技術的決定事項

### 1. HashRouter の使用

**理由**: 
- SPAとして動作
- サーバー側のルーティング設定不要
- GitHub Pages等の静的ホスティングに対応

### 2. Motion (Framer Motion) の使用

**用途**:
- ページ遷移アニメーション
- カードのフェードイン
- ホバーエフェクト

**例**:
```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  コンテンツ
</motion.div>
```

### 3. ImageWithFallback コンポーネント

**機能**:
- 画像の読み込みエラーをハンドリング
- フォールバック画像を表示
- パフォーマンス最適化

**使用方法**:
```tsx
<ImageWithFallback
  src={imageUrl}
  alt="説明"
  className="w-full h-full object-cover"
/>
```

### 4. localStorage によるデータ永続化

**用途**:
- ユーザー登録情報の一時保存
- ログイン状態の管理
- スペース情報の保存

**キー**:
- `mgj_registered_spaces`
- `mgj_artist_profile`
- `mgj_login_state`

### 5. react-hook-form によるフォーム管理

**利点**:
- パフォーマンスの最適化
- バリデーション機能
- TypeScript サポート

**使用例** (PurchasePage):
```tsx
import { useForm } from "react-hook-form@7.55.0";

const { register, handleSubmit, formState: { errors } } = useForm();
```

---

## 開発ガイドライン

### コンポーネント作成時の注意点

1. **Tailwindクラスの制限**
   - `font-size` (例: text-2xl)
   - `font-weight` (例: font-bold)
   - `line-height` (例: leading-none)
   
   これらは`globals.css`でデフォルト設定されているため、特別な理由がない限り使用しない

2. **画像の使用**
   - 新しい画像は`ImageWithFallback`コンポーネントを使用
   - Unsplash画像は`unsplash_tool`で取得

3. **アイコン**
   - `lucide-react`から`import`
   - サイズは`w-4 h-4`または`w-5 h-5`を推奨

4. **ルーティング**
   - `useNavigate`フックを使用
   - ハードコードされた`window.location.href`は避ける

### パフォーマンス最適化

1. **遅延ローディング**
   - 大きなコンポーネントは`React.lazy()`で読み込み

2. **メモ化**
   - 複雑な計算は`useMemo`
   - コールバック関数は`useCallback`

3. **画像最適化**
   - 適切なサイズの画像を使用
   - WebP形式を推奨

---

## 既知の問題と今後の改善点

### 既知の問題
- なし（2025年1月27日時点）

### 今後の改善予定

1. **バックエンド統合**
   - Supabase連携
   - 認証システムの実装
   - データベースの構築

2. **決済システム**
   - Stripe連携
   - 実際のカード決済機能

3. **画像アップロード**
   - クラウドストレージ連携
   - 画像の圧縮・最適化

4. **分析機能**
   - Google Analytics 統合
   - ユーザー行動トラッキング

5. **テスト**
   - ユニットテスト (Jest + React Testing Library)
   - E2Eテスト (Playwright)

6. **アクセシビリティ**
   - ARIA属性の追加
   - キーボードナビゲーション改善
   - スクリーンリーダー対応

7. **SEO最適化**
   - メタタグの追加
   - OGP設定
   - サイトマップ生成

8. **国際化 (i18n)**
   - 英語版の追加
   - 多言語対応

---

## デプロイメント

### 推奨ホスティングサービス

1. **Vercel** (推奨)
   - 自動デプロイ
   - プレビュー機能
   - 高速CDN

2. **Netlify**
   - 簡単なセットアップ
   - フォーム機能
   - Serverless Functions

3. **GitHub Pages**
   - 無料
   - HashRouter対応
   - 静的ホスティング

### ビルドコマンド

```bash
# 開発サーバー起動
npm run dev

# 本番ビルド
npm run build

# プレビュー
npm run preview
```

---

## メンテナンス情報

**最終更新**: 2025年1月27日  
**担当者**: Figma Make AI Assistant  
**次回レビュー予定**: 2025年2月  
**バックアップ**: このファイルを保存

---

## チームメンバー向けクイックリファレンス

### よく使うコマンド

```bash
# プロジェクトのクローン
git clone [repository-url]

# 依存関係のインストール
npm install

# 開発サーバー起動
npm run dev

# 新しいページを追加する場合
# 1. components/NewPage.tsx を作成
# 2. App.tsx にルートを追加
# 3. PAGE_INDEX.md を更新

# スタイルを変更する場合
# styles/globals.css を編集
```

### トラブルシューティング

**問題**: ページが表示されない
- `App.tsx`のルート設定を確認
- コンソールエラーをチェック

**問題**: スタイルが適用されない
- `globals.css`がインポートされているか確認
- Tailwindクラス名のスペルミスをチェック

**問題**: 画像が表示されない
- `ImageWithFallback`コンポーネントを使用しているか確認
- 画像URLが正しいか確認

---

## ライセンスとクレジット

### 使用ライブラリ
- React - MIT License
- Tailwind CSS - MIT License
- shadcn/ui - MIT License
- Lucide React - ISC License
- Motion (Framer Motion) - MIT License
- Recharts - MIT License

### 画像クレジット
- Unsplash - 無料ストックフォト

---

## サポート・問い合わせ

**開発チーム**: Figma Make AI Assistant  
**最終更新日**: 2025年1月27日  
**バージョン**: v1.2.0

---

**このファイルは、プロジェクトの完全なスナップショットです。**  
**定期的に更新し、最新の状態を保つようにしてください。**

---

EOF
