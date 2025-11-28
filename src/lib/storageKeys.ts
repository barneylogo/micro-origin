/**
 * LocalStorageキー定義
 * 全て "mgj_" プレフィックス + スネークケースで統一
 */

// 認証関連
export const STORAGE_KEYS = {
  IS_AUTHENTICATED: "mgj_is_authenticated",
  USER_TYPE: "mgj_user_type",
  CURRENT_USER: "mgj_current_user",
  
  // お気に入り
  CORPORATE_FAVORITES: "mgj_corporate_favorites",
  CUSTOMER_FAVORITES: "mgj_customer_favorites",
  
  // スペース
  REGISTERED_SPACES: "mgj_registered_spaces",
  
  // 作品選択
  SELECTED_ARTWORKS: "mgj_selected_artworks",
  
  // リダイレクト・保留
  PENDING_FAVORITE_ARTWORK_ID: "mgj_pending_favorite_artwork_id",
  REDIRECT_AFTER_LOGIN: "mgj_redirect_after_login",
  REDIRECT_AFTER_SIGNUP: "mgj_redirect_after_signup",
  
  // 設定
  CORPORATE_NOTIFICATION_SETTINGS: "mgj_corporate_notification_settings",
  TERMS_AGREED: "mgj_terms_agreed",
} as const;

/**
 * ユーザータイプに応じたお気に入りキーを取得
 */
export function getFavoritesKey(userType: "artist" | "corporate" | "customer" | null): string {
  if (userType === "corporate") {
    return STORAGE_KEYS.CORPORATE_FAVORITES;
  }
  return STORAGE_KEYS.CUSTOMER_FAVORITES;
}
