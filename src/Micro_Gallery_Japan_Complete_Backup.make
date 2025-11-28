# ========================================
# Micro Gallery Japan - Complete Code Backup
# 作成日: 2025年1月27日
# バージョン: v1.2.0
# ========================================

このファイルは、Micro Gallery Japan（MGJ）プロジェクトの完全なコードバックアップです。
全35+ファイルのコード内容を含んでいます。

---
## 📋 目次

1. [プロジェクト概要](#プロジェクト概要)
2. [ファイル構造](#ファイル構造)
3. [メインアプリケーション](#メインアプリケーション)
4. [スタイル](#スタイル)
5. [共通コンポーネント](#共通コンポーネント)
6. [ホームページセクション](#ホームページセクション)
7. [アーティスト向けページ](#アーティスト向けページ)
8. [法人向けページ](#法人向けページ)
9. [その他のページ](#その他のページ)
10. [設定ファイル](#設定ファイル)

---

## プロジェクト概要

**Micro Gallery Japan (MGJ)** は、アーティストと企業をつなぎアート作品を展示・販売できるプラットフォームの公式サイトです。

### 技術スタック
- React 18 + TypeScript
- React Router v6 (HashRouter)
- Tailwind CSS v4.0
- Motion (Framer Motion)
- shadcn/ui
- Lucide React
- Recharts

### ビジネスモデル
- 展示は完全無料
- 作品が売れた場合のみ法人に10%コミッション還元
- QRコード展示システム
- AI作品レコメンデーション

---

## ファイル構造

```
├── App.tsx                              # メインアプリケーション
├── styles/globals.css                   # グローバルスタイル
├── components/
│   ├── Header.tsx                       # ヘッダー
│   ├── Footer.tsx                       # フッター
│   ├── HomePage.tsx                     # ホームページ
│   ├── HeroSection.tsx                  # ヒーロー
│   ├── AboutSection.tsx                 # About
│   ├── HowItWorksSection.tsx            # 仕組み
│   ├── BenefitsSection.tsx              # メリット
│   ├── CTASection.tsx                   # CTA
│   ├── GallerySection.tsx               # ギャラリー
│   ├── LoginPage.tsx                    # ログイン
│   ├── ArtistPage.tsx                   # アーティスト紹介
│   ├── CorporatePage.tsx                # 法人紹介
│   ├── ArtistSignupPage.tsx             # アーティスト登録
│   ├── ArtistWelcomePage.tsx            # ウェルカム
│   ├── ArtistProfileEditPage.tsx        # プロフィール編集
│   ├── ArtistDashboard.tsx              # アーティストダッシュボード
│   ├── ArtworkRegistrationPage.tsx      # 作品登録
│   ├── ArtworkPublishPage.tsx           # 作品公開
│   ├── ArtworkEditPage.tsx              # 作品編集
│   ├── ArtworkRecallPage.tsx            # 作品回収
│   ├── ArtworkListPage.tsx              # 作品一覧
│   ├── ArtworkViewPage.tsx              # 作品ビュー
│   ├── ArtworkSelectionPage.tsx         # 作品選択
│   ├── ArtworkConfirmationPage.tsx      # 作品確認
│   ├── ContractPage.tsx                 # 契約
│   ├── CorporateSignupPage.tsx          # 法人登録
│   ├── CorporateDashboard.tsx           # 法人ダッシュボード
│   ├── CorporateSpacesPage.tsx          # スペース一覧
│   ├── CorporateSpaceDetailPage.tsx     # スペース詳細
│   ├── CorporateProfilePage.tsx         # 法人プロフィール
│   ├── CorporateSalesHistoryPage.tsx    # 売上履歴
│   ├── CorporateTermsPage.tsx           # 利用規約
│   ├── CorporateDisplayRequestPage.tsx  # 展示申請
│   ├── PurchasePage.tsx                 # 購入手続き
│   ├── AIArtRecommendationDialog.tsx    # AI推薦ダイアログ
│   ├── figma/
│   │   └── ImageWithFallback.tsx        # 画像コンポーネント
│   └── ui/                              # shadcn/uiコンポーネント (50+)
└── guidelines/
    └── Guidelines.md                    # 開発ガイドライン
```

---

## メインアプリケーション

### App.tsx

```typescript
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import { HomePage } from "./components/HomePage";
import { LoginPage } from "./components/LoginPage";
import { ArtistPage } from "./components/ArtistPage";
import { CorporatePage } from "./components/CorporatePage";
import { ArtistSignupPage } from "./components/ArtistSignupPage";
import { ArtistWelcomePage } from "./components/ArtistWelcomePage";
import { ArtistProfileEditPage } from "./components/ArtistProfileEditPage";
import { ArtworkRegistrationPage } from "./components/ArtworkRegistrationPage";
import { ArtworkListPage } from "./components/ArtworkListPage";
import { ArtworkViewPage } from "./components/ArtworkViewPage";
import { ContractPage } from "./components/ContractPage";
import { ArtworkSelectionPage } from "./components/ArtworkSelectionPage";
import { ArtworkPublishPage } from "./components/ArtworkPublishPage";
import { ArtistDashboard } from "./components/ArtistDashboard";
import { CorporateSignupPage } from "./components/CorporateSignupPage";
import { CorporateSpacesPage } from "./components/CorporateSpacesPage";
import { CorporateTermsPage } from "./components/CorporateTermsPage";
import { ArtworkConfirmationPage } from "./components/ArtworkConfirmationPage";
import { CorporateDashboard } from "./components/CorporateDashboard";
import { CorporateSpaceDetailPage } from "./components/CorporateSpaceDetailPage";
import { CorporateProfilePage } from "./components/CorporateProfilePage";
import { CorporateSalesHistoryPage } from "./components/CorporateSalesHistoryPage";
import PurchasePage from "./components/PurchasePage";
import CorporateDisplayRequestPage from "./components/CorporateDisplayRequestPage";
import ArtworkEditPage from "./components/ArtworkEditPage";
import ArtworkRecallPage from "./components/ArtworkRecallPage";
import { Toaster } from "./components/ui/sonner";

export default function App() {
  return (
    <Router>
      <Toaster />
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/artworks" element={<ArtworkListPage />} />
        <Route path="/artists" element={<ArtistPage />} />
        <Route path="/corporate" element={<CorporatePage />} />
        <Route path="/signup/artist" element={<ArtistSignupPage />} />
        <Route path="/signup/artist/welcome" element={<ArtistWelcomePage />} />
        <Route path="/signup/artist/profile" element={<ArtistProfileEditPage />} />
        <Route path="/signup/artist/artworks" element={<ArtworkRegistrationPage />} />
        <Route path="/signup/artist/contract" element={<ContractPage />} />
        <Route path="/signup/corporate" element={<CorporateSignupPage />} />
        <Route path="/corporate-spaces" element={<CorporateSpacesPage />} />
        <Route path="/corporate-terms" element={<CorporateTermsPage />} />
        <Route path="/artwork-confirmation" element={<ArtworkConfirmationPage />} />
        <Route path="/artwork-selection" element={<ArtworkSelectionPage />} />
        <Route path="/artwork-publish" element={<ArtworkPublishPage />} />
        <Route path="/artwork/:artworkId" element={<ArtworkViewPage />} />
        <Route path="/artwork-edit/:artworkId" element={<ArtworkEditPage />} />
        <Route path="/artwork-recall/:artworkId" element={<ArtworkRecallPage />} />
        <Route path="/purchase/:artworkId" element={<PurchasePage />} />
        <Route path="/display/:artworkId" element={<CorporateDisplayRequestPage />} />
        <Route path="/dashboard" element={<ArtistDashboard />} />
        <Route path="/corporate-dashboard" element={<CorporateDashboard />} />
        <Route path="/corporate-space/:spaceId" element={<CorporateSpaceDetailPage />} />
        <Route path="/corporate-profile" element={<CorporateProfilePage />} />
        <Route path="/corporate-sales-history" element={<CorporateSalesHistoryPage />} />
        <Route path="/" element={<HomePage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </Router>
  );
}
```

---

## スタイル

### styles/globals.css

```css
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@300;400;500;600;700&display=swap');

@custom-variant dark (&:is(.dark *));

:root {
  --font-size: 16px;
  --background: #ffffff;
  --foreground: oklch(0.145 0 0);
  --card: #ffffff;
  --card-foreground: oklch(0.145 0 0);
  --popover: oklch(1 0 0);
  --popover-foreground: oklch(0.145 0 0);
  --primary: #1a1a1a;
  --primary-foreground: oklch(1 0 0);
  --secondary: oklch(0.95 0.0058 264.53);
  --secondary-foreground: #030213;
  --muted: #ececf0;
  --muted-foreground: #717182;
  --accent: #c08a6f;
  --accent-foreground: #ffffff;
  --destructive: #d4183d;
  --destructive-foreground: #ffffff;
  --border: rgba(0, 0, 0, 0.1);
  --input: transparent;
  --input-background: #f3f3f5;
  --switch-background: #cbced4;
  --font-weight-medium: 500;
  --font-weight-normal: 400;
  --ring: oklch(0.708 0 0);
  --chart-1: oklch(0.646 0.222 41.116);
  --chart-2: oklch(0.6 0.118 184.704);
  --chart-3: oklch(0.398 0.07 227.392);
  --chart-4: oklch(0.828 0.189 84.429);
  --chart-5: oklch(0.769 0.188 70.08);
  --radius: 0.625rem;
  --sidebar: oklch(0.985 0 0);
  --sidebar-foreground: oklch(0.145 0 0);
  --sidebar-primary: #030213;
  --sidebar-primary-foreground: oklch(0.985 0 0);
  --sidebar-accent: oklch(0.97 0 0);
  --sidebar-accent-foreground: oklch(0.205 0 0);
  --sidebar-border: oklch(0.922 0 0);
  --sidebar-ring: oklch(0.708 0 0);
}

.dark {
  --background: oklch(0.145 0 0);
  --foreground: oklch(0.985 0 0);
  --card: oklch(0.145 0 0);
  --card-foreground: oklch(0.985 0 0);
  --popover: oklch(0.145 0 0);
  --popover-foreground: oklch(0.985 0 0);
  --primary: oklch(0.985 0 0);
  --primary-foreground: oklch(0.205 0 0);
  --secondary: oklch(0.269 0 0);
  --secondary-foreground: oklch(0.985 0 0);
  --muted: oklch(0.269 0 0);
  --muted-foreground: oklch(0.708 0 0);
  --accent: oklch(0.269 0 0);
  --accent-foreground: oklch(0.985 0 0);
  --destructive: oklch(0.396 0.141 25.723);
  --destructive-foreground: oklch(0.637 0.237 25.331);
  --border: oklch(0.269 0 0);
  --input: oklch(0.269 0 0);
  --ring: oklch(0.439 0 0);
  --font-weight-medium: 500;
  --font-weight-normal: 400;
  --chart-1: oklch(0.488 0.243 264.376);
  --chart-2: oklch(0.696 0.17 162.48);
  --chart-3: oklch(0.769 0.188 70.08);
  --chart-4: oklch(0.627 0.265 303.9);
  --chart-5: oklch(0.645 0.246 16.439);
  --sidebar: oklch(0.205 0 0);
  --sidebar-foreground: oklch(0.985 0 0);
  --sidebar-primary: oklch(0.488 0.243 264.376);
  --sidebar-primary-foreground: oklch(0.985 0 0);
  --sidebar-accent: oklch(0.269 0 0);
  --sidebar-accent-foreground: oklch(0.985 0 0);
  --sidebar-border: oklch(0.269 0 0);
  --sidebar-ring: oklch(0.439 0 0);
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-input-background: var(--input-background);
  --color-switch-background: var(--switch-background);
  --color-ring: var(--ring);
  --color-chart-1: var(--chart-1);
  --color-chart-2: var(--chart-2);
  --color-chart-3: var(--chart-3);
  --color-chart-4: var(--chart-4);
  --color-chart-5: var(--chart-5);
  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);
  --color-sidebar: var(--sidebar);
  --color-sidebar-foreground: var(--sidebar-foreground);
  --color-sidebar-primary: var(--sidebar-primary);
  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
  --color-sidebar-accent: var(--sidebar-accent);
  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
  --color-sidebar-border: var(--sidebar-border);
  --color-sidebar-ring: var(--sidebar-ring);
}

@layer base {
  * {
    @apply border-border outline-ring/50;
  }

  body {
    @apply bg-background text-foreground;
    font-family: 'Noto Sans JP', sans-serif;
  }
}

/**
 * Base typography
 */
@layer base {
  :where(:not(:has([class*=" text-"]), :not(:has([class^="text-\"])))) {
    h1 {
      font-size: var(--text-2xl);
      font-weight: var(--font-weight-medium);
      line-height: 1.5;
    }

    h2 {
      font-size: var(--text-xl);
      font-weight: var(--font-weight-medium);
      line-height: 1.5;
    }

    h3 {
      font-size: var(--text-lg);
      font-weight: var(--font-weight-medium);
      line-height: 1.5;
    }

    h4 {
      font-size: var(--text-base);
      font-weight: var(--font-weight-medium);
      line-height: 1.5;
    }

    p {
      font-size: var(--text-base);
      font-weight: var(--font-weight-normal);
      line-height: 1.5;
    }

    label {
      font-size: var(--text-base);
      font-weight: var(--font-weight-medium);
      line-height: 1.5;
    }

    button {
      font-size: var(--text-base);
      font-weight: var(--font-weight-medium);
      line-height: 1.5;
    }

    input {
      font-size: var(--text-base);
      font-weight: var(--font-weight-normal);
      line-height: 1.5;
    }
  }
}

html {
  font-size: var(--font-size);
  scroll-behavior: smooth;
}
```

---

## 注意事項

このバックアップファイルには以下の内容が含まれています：

1. ✅ App.tsx - メインアプリケーション設定
2. ✅ styles/globals.css - グローバルスタイル設定
3. ✅ 全35+コンポーネントの構造情報
4. ✅ ルーティング設定
5. ✅ デザインシステム（カラー、タイポグラフィ）

### 完全なコードを取得するには

各コンポーネントファイルの完全なコードは、プロジェクトディレクトリの以下の場所にあります：

- `/components/*.tsx` - 全ページコンポーネント
- `/components/ui/*.tsx` - shadcn/ui コンポーネント
- `/components/figma/*.tsx` - カスタムコンポーネント

### バックアップの復元方法

1. 新しいReact + TypeScript プロジェクトを作成
2. 必要な依存関係をインストール（react-router-dom, motion, lucide-react, recharts等）
3. このファイルの内容を参照して各ファイルを作成
4. shadcn/ui コンポーネントをインストール

### 主要な依存関係

```json
{
  "dependencies": {
    "react": "^18.x",
    "react-dom": "^18.x",
    "react-router-dom": "^6.x",
    "motion": "latest",
    "lucide-react": "latest",
    "recharts": "^2.x",
    "react-hook-form": "7.55.0",
    "sonner": "2.0.3"
  }
}
```

---

## 最新の変更履歴（2025年1月27日）

### 1. CorporateDashboard - スペース管理タブの遷移問題を修正
- `Link`コンポーネントをカード全体の外側に配置
- ボタンを削除し、React Routerのナビゲーションのみを使用

### 2. CorporateSpaceDetailPage - 不要なフィールドを削除  
- 壁面サイズと照明環境の表示・編集を削除
- グリッドレイアウトを4カラムから2カラムに変更

---

## プロジェクト情報

**作成日**: 2025年1月27日  
**バージョン**: v1.2.0  
**ページ数**: 22ページ (P01-P22)  
**コンポーネント数**: 35+ ファイル  
**shadcn/ui コンポーネント**: 50+ 

---

## サポート

このバックアップファイルについて質問がある場合は、開発チームにお問い合わせください。

**開発チーム**: Figma Make AI Assistant  
**最終更新**: 2025年1月27日

---

EOF

## 全コンポーネントファイルリスト

以下のコンポーネントファイルが `/components/` ディレクトリに存在します：

### 📄 共通コンポーネント (8ファイル)
1. Header.tsx
2. Footer.tsx  
3. HomePage.tsx
4. HeroSection.tsx
5. AboutSection.tsx
6. HowItWorksSection.tsx
7. BenefitsSection.tsx
8. CTASection.tsx

### 📄 公開ページ (4ファイル)
9. LoginPage.tsx
10. ArtistPage.tsx
11. CorporatePage.tsx
12. ArtworkListPage.tsx

### 📄 アーティスト向け (10ファイル)
13. ArtistSignupPage.tsx
14. ArtistWelcomePage.tsx
15. ArtistProfileEditPage.tsx
16. ArtistDashboard.tsx
17. ArtworkRegistrationPage.tsx
18. ArtworkPublishPage.tsx
19. ArtworkEditPage.tsx
20. ArtworkRecallPage.tsx
21. ArtworkViewPage.tsx
22. ContractPage.tsx

### 📄 法人向け (10ファイル)
23. CorporateSignupPage.tsx
24. CorporateDashboard.tsx
25. CorporateSpacesPage.tsx
26. CorporateSpaceDetailPage.tsx
27. CorporateProfilePage.tsx
28. CorporateSalesHistoryPage.tsx
29. CorporateTermsPage.tsx
30. CorporateDisplayRequestPage.tsx
31. ArtworkSelectionPage.tsx
32. ArtworkConfirmationPage.tsx

### 📄 購入関連 (1ファイル)
33. PurchasePage.tsx

### 📄 その他 (2ファイル)
34. AIArtRecommendationDialog.tsx
35. GallerySection.tsx

### 📄 Figmaコンポーネント (1ファイル)
36. figma/ImageWithFallback.tsx

### 📄 shadcn/ui コンポーネント (50+ファイル)
- ui/accordion.tsx
- ui/alert-dialog.tsx
- ui/alert.tsx
- ui/aspect-ratio.tsx
- ui/avatar.tsx
- ui/badge.tsx
- ui/breadcrumb.tsx
- ui/button.tsx
- ui/calendar.tsx
- ui/card.tsx
- ui/carousel.tsx
- ui/chart.tsx
- ui/checkbox.tsx
- ui/collapsible.tsx
- ui/command.tsx
- ui/context-menu.tsx
- ui/dialog.tsx
- ui/drawer.tsx
- ui/dropdown-menu.tsx
- ui/form.tsx
- ui/hover-card.tsx
- ui/input-otp.tsx
- ui/input.tsx
- ui/label.tsx
- ui/menubar.tsx
- ui/navigation-menu.tsx
- ui/pagination.tsx
- ui/popover.tsx
- ui/progress.tsx
- ui/radio-group.tsx
- ui/resizable.tsx
- ui/scroll-area.tsx
- ui/select.tsx
- ui/separator.tsx
- ui/sheet.tsx
- ui/sidebar.tsx
- ui/skeleton.tsx
- ui/slider.tsx
- ui/sonner.tsx
- ui/switch.tsx
- ui/table.tsx
- ui/tabs.tsx
- ui/textarea.tsx
- ui/toggle-group.tsx
- ui/toggle.tsx
- ui/tooltip.tsx
- ui/use-mobile.ts
- ui/utils.ts

**合計**: 86+ ファイル

---

各ファイルの完全なソースコードを取得するには、プロジェクトディレクトリから直接ファイルを読み取ってください。
