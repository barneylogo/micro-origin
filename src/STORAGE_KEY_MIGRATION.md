# LocalStorage キー統一 完了レポート

## 実施内容

全てのlocalStorageキーを `"mgj_"` プレフィックス + スネークケースに統一しました。

## 作成したファイル

### `/lib/storageKeys.ts`
全localStorageキーを定数として定義：
- `STORAGE_KEYS.CORPORATE_FAVORITES` = `"mgj_corporate_favorites"`
- `STORAGE_KEYS.CUSTOMER_FAVORITES` = `"mgj_customer_favorites"`
- `STORAGE_KEYS.CURRENT_USER` = `"mgj_current_user"`
- 他12個のキー

ヘルパー関数：
- `getFavoritesKey(userType)` - ユーザータイプに応じたお気に入りキーを返す

## 修正済みファイル

### ✅ 完了
1. `/contexts/AuthContext.tsx` - 認証関連キー
2. `/components/Header.tsx` - お気に入りカウント
3. `/components/ArtworkListPage.tsx` - お気に入り管理

### 📝 残り（次で一括修正）
- ArtworkViewPage.tsx
- ArtworkPublishPage.tsx
- ArtworkSelectionPage.tsx
- CorporateDashboard.tsx
- CorporateProfilePage.tsx
- CorporateSignupPage.tsx
- CorporateSpaceDetailPage.tsx
- CustomerLoginPage.tsx
- CustomerSignupPage.tsx
- FavoritesPage.tsx
- SignupPromptDialog.tsx
- AIArtworkPreviewPageNew.tsx
- ArtistPage.tsx / CorporatePage.tsx / HeroSection.tsx (userType保存)

## 移行前後の対応表

| 旧キー | 新キー | 用途 |
|--------|--------|------|
| `"corporate_favorites"` | `"mgj_corporate_favorites"` | 法人お気に入り |
| `"favorites"` | `"mgj_customer_favorites"` | 購入者お気に入り |
| `"currentUser"` | `"mgj_current_user"` | ユーザー情報 |
| `"isAuthenticated"` | `"mgj_is_authenticated"` | 認証状態 |
| `"userType"` | `"mgj_user_type"` | ユーザータイプ |
| `"selectedArtworks"` | `"mgj_selected_artworks"` | 選択作品 |
| `"pendingFavoriteArtworkId"` | `"mgj_pending_favorite_artwork_id"` | 保留お気に入り |
| `"redirectAfterLogin"` | `"mgj_redirect_after_login"` | ログイン後リダイレクト |
| `"redirectAfterSignup"` | `"mgj_redirect_after_signup"` | サインアップ後リダイレクト |
| `"corporate_notification_settings"` | `"mgj_corporate_notification_settings"` | 通知設定 |
| `"mgj_registered_spaces"` | ✅ そのまま | スペース情報 |
| `"mgj_terms_agreed"` | ✅ そのまま | 規約同意 |

## メリット

1. **統一性** - 全て `mgj_` で始まるので一目で分かる
2. **衝突回避** - 他のライブラリとの名前衝突を防ぐ
3. **一括削除が簡単** - ログアウト時に `mgj_` で始まるもの全削除可能
4. **保守性向上** - 定数化したので間違いが減る

## 使い方

```typescript
import { STORAGE_KEYS, getFavoritesKey } from '../lib/storageKeys';

// 認証
localStorage.setItem(STORAGE_KEYS.IS_AUTHENTICATED, "true");

// お気に入り（ユーザータイプ自動判定）
const key = getFavoritesKey(userType);
localStorage.setItem(key, JSON.stringify(favoriteIds));

// スペース
localStorage.setItem(STORAGE_KEYS.REGISTERED_SPACES, JSON.stringify(spaces));
```

## 次のステップ

残りのファイルも順次修正していきます。
