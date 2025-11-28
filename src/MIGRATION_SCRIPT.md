# LocalStorage Key Migration - 修正スクリプト

## 残りの修正箇所

### CustomerLoginPage.tsx
```typescript
// 修正前
const pendingFavoriteId = localStorage.getItem("pendingFavoriteArtworkId");
const redirectPath = localStorage.getItem("redirectAfterLogin");
localStorage.removeItem("pendingFavoriteArtworkId");
localStorage.removeItem("redirectAfterLogin");

// 修正後
import { STORAGE_KEYS } from '../lib/storageKeys';
const pendingFavoriteId = localStorage.getItem(STORAGE_KEYS.PENDING_FAVORITE_ARTWORK_ID);
const redirectPath = localStorage.getItem(STORAGE_KEYS.REDIRECT_AFTER_LOGIN);
localStorage.removeItem(STORAGE_KEYS.PENDING_FAVORITE_ARTWORK_ID);
localStorage.removeItem(STORAGE_KEYS.REDIRECT_AFTER_LOGIN);
```

### CustomerSignupPage.tsx
```typescript
// 修正前
const pendingFavoriteId = localStorage.getItem("pendingFavoriteArtworkId");
const redirectPath = localStorage.getItem("redirectAfterSignup");
const favorites = JSON.parse(localStorage.getItem("favorites") || "[]");
localStorage.setItem("favorites", JSON.stringify(favorites));
localStorage.removeItem("pendingFavoriteArtworkId");
localStorage.removeItem("redirectAfterSignup");

// 修正後
import { STORAGE_KEYS } from '../lib/storageKeys';
const pendingFavoriteId = localStorage.getItem(STORAGE_KEYS.PENDING_FAVORITE_ARTWORK_ID);
const redirectPath = localStorage.getItem(STORAGE_KEYS.REDIRECT_AFTER_SIGNUP);
const favorites = JSON.parse(localStorage.getItem(STORAGE_KEYS.CUSTOMER_FAVORITES) || "[]");
localStorage.setItem(STORAGE_KEYS.CUSTOMER_FAVORITES, JSON.stringify(favorites));
localStorage.removeItem(STORAGE_KEYS.PENDING_FAVORITE_ARTWORK_ID);
localStorage.removeItem(STORAGE_KEYS.REDIRECT_AFTER_SIGNUP);
```

### FavoritesPage.tsx
```typescript
// 修正前
const favorites = JSON.parse(localStorage.getItem("favorites") || "[]");
localStorage.setItem("favorites", JSON.stringify(updatedFavorites));

// 修正後
import { STORAGE_KEYS } from '../lib/storageKeys';
const favorites = JSON.parse(localStorage.getItem(STORAGE_KEYS.CUSTOMER_FAVORITES) || "[]");
localStorage.setItem(STORAGE_KEYS.CUSTOMER_FAVORITES, JSON.stringify(updatedFavorites));
```

### SignupPromptDialog.tsx
```typescript
// 修正前
localStorage.setItem("redirectAfterSignup", currentPath);
localStorage.setItem("pendingFavoriteArtworkId", artworkId);
localStorage.setItem("redirectAfterLogin", currentPath);

// 修正後
import { STORAGE_KEYS } from '../lib/storageKeys';
localStorage.setItem(STORAGE_KEYS.REDIRECT_AFTER_SIGNUP, currentPath);
localStorage.setItem(STORAGE_KEYS.PENDING_FAVORITE_ARTWORK_ID, artworkId);
localStorage.setItem(STORAGE_KEYS.REDIRECT_AFTER_LOGIN, currentPath);
```

### AIArtworkPreviewPageNew.tsx
```typescript
// 修正前
const savedFavorites = localStorage.getItem('corporate_favorites');
localStorage.setItem(storageKey, JSON.stringify(favoriteIds));

// 修正後
import { STORAGE_KEYS } from '../lib/storageKeys';
const savedFavorites = localStorage.getItem(STORAGE_KEYS.CORPORATE_FAVORITES);
localStorage.setItem(STORAGE_KEYS.CORPORATE_FAVORITES, JSON.stringify(favoriteIds));
```

### ArtworkPublishPage.tsx & ArtworkSelectionPage.tsx
```typescript
// 修正前
localStorage.getItem('selectedArtworks')
localStorage.setItem('selectedArtworks', JSON.stringify(selectedData));

// 修正後
import { STORAGE_KEYS } from '../lib/storageKeys';
localStorage.getItem(STORAGE_KEYS.SELECTED_ARTWORKS)
localStorage.setItem(STORAGE_KEYS.SELECTED_ARTWORKS, JSON.stringify(selectedData));
```

### ArtistPage.tsx, CorporatePage.tsx, HeroSection.tsx
```typescript
// 修正前
localStorage.setItem("userType", "artist");
localStorage.setItem("userType", "corporate");

// 修正後 (不要 - AuthContextで管理しているため削除推奨)
// または
import { STORAGE_KEYS } from '../lib/storageKeys';
localStorage.setItem(STORAGE_KEYS.USER_TYPE, "artist");
```

## 完了チェックリスト

- [x] AuthContext.tsx
- [x] Header.tsx
- [x] ArtworkListPage.tsx
- [x] ArtworkViewPage.tsx
- [x] CorporateDashboard.tsx
- [x] CorporateProfilePage.tsx
- [ ] CustomerLoginPage.tsx
- [ ] CustomerSignupPage.tsx
- [ ] FavoritesPage.tsx
- [ ] SignupPromptDialog.tsx
- [ ] AIArtworkPreviewPageNew.tsx
- [ ] ArtworkPublishPage.tsx
- [ ] ArtworkSelectionPage.tsx
- [ ] CorporateSpaceDetailPage.tsx
- [ ] CorporateSignupPage.tsx (mgj_registered_spaces は既に統一済み)
