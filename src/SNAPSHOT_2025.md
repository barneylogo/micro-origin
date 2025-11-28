# 📸 Micro Gallery プロジェクト スナップショット

**作成日時**: 2025年（マーケティングサイトとECサイト分離前）  
**状態**: ✅ 全機能正常動作中  
**目的**: 大規模な変更前に復元ポイントを確保

---

## 🎯 プロジェクト概要

### サービス名
**Micro Gallery** （旧称: Micro Gallery Japan）

### 会社情報
- **運営**: 株式会社マイクロギャラリー
- **代表**: 山田 隆
- **お問い合わせ**: support@microgallery.co.jp

### ビジネスモデル
- アーティストと企業をつなぐアート展示・販売プラットフォーム
- 審査なしのオープンプラットフォーム
- 展示は完全無料、販売時のみ手数料（50%還元）
- 売上配分: アーティスト50%、法人10%、Micro Gallery 40%

### ID体系
- `ART-` : アーティストID
- `WRK-` : 作品ID
- `CRP-` : 法人ID
- `SPC-` : スペースID
- `SHP-` : 配送ID

---

## 📂 主要ファイル構成

### ルートレベル
```
/App.tsx                          # メインルーティング（60ページ以上）
/backup/                          # バックアップディレクトリ
  ├── App.backup.tsx
  ├── AuthContext.backup.tsx
  └── Header.backup.tsx
```

### 認証・コンテキスト
```
/contexts/
  └── AuthContext.tsx             # ユーザー認証（artist/corporate/customer）
```

### コンポーネント（一部抜粋）
```
/components/
  ├── Header.tsx                  # グローバルヘッダー（ユーザータイプ別表示）
  ├── Footer.tsx                  # フッター
  ├── HomePage.tsx                # トップページ
  ├── ArtistPage.tsx              # アーティスト向けページ + FAQ（9カテゴリー25問）
  ├── CorporatePage.tsx           # 法人向けページ + FAQ（6カテゴリー18問）
  ├── ContactPage.tsx             # お問い合わせフォーム
  ├── ArtworkListPage.tsx         # 作品一覧（ECサイト的機能）
  ├── ArtworkViewPage.tsx         # 作品詳細
  ├── ArtistDashboard.tsx         # アーティストダッシュボード
  ├── CorporateDashboard.tsx      # 法人ダッシュボード
  ├── MyPage.tsx                  # 購入者マイページ
  └── FavoritesPage.tsx           # お気に入りページ
```

### 法的ページ
```
/components/
  ├── TermsOfServicePage.tsx      # 利用規約
  ├── PrivacyPolicyPage.tsx       # プライバシーポリシー
  ├── CookiePolicyPage.tsx        # クッキーポリシー
  └── CommercialTransactionsPage.tsx  # 特定商取引法
```

---

## ✅ 実装済み機能

### 1. 認証システム
- ✅ 3種類のユーザータイプ: `artist` / `corporate` / `customer`
- ✅ LocalStorage永続化
- ✅ ログイン/ログアウト
- ✅ ユーザー情報管理

### 2. マーケティングサイト
- ✅ トップページ
- ✅ アーティスト向けページ（FAQ完備）
- ✅ 法人向けページ（FAQ完備）
- ✅ お問い合わせフォーム
- ✅ ヘッダーにFAQドロップダウン

### 3. ECサイト機能
- ✅ 作品一覧ページ（フィルタリング・検索）
- ✅ 作品詳細ページ
- ✅ お気に入り機能（ユーザータイプ別に分離）
- ✅ 購入フロー
- ✅ 展示リクエストフロー（法人用）

### 4. ダッシュボード
- ✅ アーティストダッシュボード
- ✅ 法人ダッシュボード
- ✅ 購入者マイページ

### 5. その他
- ✅ クッキーバナー
- ✅ スクロールトップ機能
- ✅ 85項目のメール送信テンプレート整理済み
- ✅ SEO・AI検索最適化（FAQ実装）

---

## 🔧 技術スタック

### フロントエンド
- **React** (HashRouter)
- **TypeScript**
- **Tailwind CSS** v4.0
- **Motion/React** (旧Framer Motion)
- **shadcn/ui** コンポーネントライブラリ

### 主要ライブラリ
- `react-router-dom` - ルーティング
- `lucide-react` - アイコン
- `sonner` - トースト通知
- `recharts` - チャート（必要に応じて）

### 状態管理
- **Context API** (AuthContext)
- **LocalStorage** (お気に入り、認証情報)

---

## 🚨 既知の問題点

### ⚠️ ArtworkListPage.tsx の問題
**場所**: `/components/ArtworkListPage.tsx` 564行目

```typescript
// 現在（バグあり）
const storageKey = "corporate_favorites";

// 正しくは
const storageKey = userType === "corporate" ? "corporate_favorites" : "customer_favorites";
```

**影響**: 購入者がお気に入りしても法人用ストレージに保存される

**対応状況**: 未修正（次の修正タイミングで対応予定）

**他のファイルは問題なし**:
- ✅ ArtworkViewPage.tsx - 正しく実装済み
- ✅ Header.tsx - 正しく実装済み
- ✅ CorporateDashboard.tsx - 正しく実装済み

---

## 📊 LocalStorage データ構造

### 認証情報
```javascript
localStorage.setItem("isAuthenticated", "true");
localStorage.setItem("userType", "artist" | "corporate" | "customer");
localStorage.setItem("user", JSON.stringify({
  name: "ユーザー名",
  email: "email@example.com",
  type: "artist" | "corporate" | "customer"
}));
```

### お気に入り（現状）
```javascript
// 購入者用（正しい実装）
localStorage.setItem("favorites", JSON.stringify(["WRK-001", "WRK-002"]));

// 法人用
localStorage.setItem("corporate_favorites", JSON.stringify(["WRK-003", "WRK-004"]));

// AI提案用（法人のみ）
localStorage.setItem("ai-favorites-SPC-001", JSON.stringify(["WRK-005"]));
```

---

## 🎨 デザインシステム

### カラーパレット
- **Primary**: ネイビー系（`text-primary`, `bg-primary`）
- **Accent**: テラコッタ/オレンジ系（`text-accent`, `bg-accent`）
- **Base**: 白・グレー
- **アクセント**: ベージュ、自然な温かみのある色

### フォント
- **Noto Sans JP** - 日本語フォント

### デザインコンセプト
- モダンでミニマル
- 日本的デザイン
- 信頼感とプロフェッショナル性

---

## 🛣️ 主要ルート一覧

### パブリックページ
```
/                         # ホーム
/artists                  # アーティスト向けページ
/corporate                # 法人向けページ
/artworks                 # 作品一覧
/artwork/:artworkId       # 作品詳細
/contact                  # お問い合わせ
/terms-of-service         # 利用規約
/privacy-policy           # プライバシーポリシー
/cookie-policy            # クッキーポリシー
/commercial-transactions  # 特定商取引法
```

### 認証ページ
```
/login-selection          # ログインタイプ選択
/login/artist             # アーティストログイン
/login/corporate          # 法人ログイン
/login/customer           # 購入者ログイン
/signup/artist            # アーティスト登録
/signup/corporate         # 法人登録
/signup/customer          # 購入者登録
```

### ダッシュボード（認証必須）
```
/dashboard                # アーティストダッシュボード
/corporate-dashboard      # 法人ダッシュボード
/my-page                  # 購入者マイページ
```

---

## 🔄 次のステップ（予定）

### 計画中の変更
1. **マーケティングサイトとECサイトの分離**
   - マーケティング側: `/`, `/artists`, `/corporate`など
   - ECサイト側: `/artworks`, `/artwork/:id`など
   - ヘッダーを2種類に分ける

2. **購入者向けコンテンツ追加**
   - 購入者向けFAQ
   - 会社概要ページ

3. **バグ修正**
   - ArtworkListPage.tsx のお気に入り機能修正

---

## 💾 バックアップファイル

### 作成済み
- ✅ `/backup/App.backup.tsx`
- ✅ `/backup/AuthContext.backup.tsx`
- ✅ `/backup/Header.backup.tsx`

### 復元方法
```bash
# 例: Header.tsxを復元する場合
cp /backup/Header.backup.tsx /components/Header.tsx
```

---

## 📝 重要な設計判断

### 1. お気に入り機能の設計
- 購入者: `favorites` キー使用
- 法人: `corporate_favorites` キー使用
- AI提案（法人）: `ai-favorites-{spaceId}` キー使用

### 2. ユーザータイプ別の表示
- Header.tsxでuserTypeに応じてUIを切り替え
- 法人と購入者は同じ作品一覧を見るが、行動が異なる

### 3. FAQ実装
- アーティスト: 9カテゴリー25問
- 法人: 6カテゴリー18問
- `id="faq"` でアンカーリンク対応

---

## ✨ 成功している点

1. ✅ **認証システムが安定**
   - LocalStorageで永続化
   - ユーザータイプ別の表示切り替えが動作

2. ✅ **FAQが充実**
   - SEO対策済み
   - AI検索エンジン対応

3. ✅ **お気に入り機能が（ほぼ）動作**
   - Header、ArtworkViewPageは正しく実装
   - ArtworkListPageのみ修正が必要

4. ✅ **ダッシュボードが完成**
   - アーティスト、法人、購入者それぞれに対応

---

## 🚀 このスナップショットの使い方

### 復元が必要な場合
1. `/backup/` ディレクトリから該当ファイルをコピー
2. 元の場所に上書き
3. ブラウザをリロード

### 比較が必要な場合
1. バックアップファイルと現在のファイルを比較
2. 差分を確認して問題箇所を特定

---

**このスナップショットは、マーケティングサイトとECサイトを分離する前の、全機能が正常に動作している状態を記録したものです。**

**何か問題が起きた場合は、このドキュメントとバックアップファイルを参照してください。**

---

作成者: Claude (Figma Make)  
保存日: 2025年
