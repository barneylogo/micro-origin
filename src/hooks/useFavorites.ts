import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { 
  getCorporateFavorites, 
  addCorporateFavorite, 
  removeCorporateFavorite,
  isFavorite as checkIsFavorite
} from '../lib/supabase';

/**
 * お気に入り管理フック（Supabase版）
 * 法人のお気に入りを統一管理
 */
export function useFavorites() {
  const { currentUser } = useAuth();
  const [favorites, setFavorites] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  // お気に入り一覧を取得
  useEffect(() => {
    async function loadFavorites() {
      if (!currentUser?.id) {
        setFavorites([]);
        setLoading(false);
        return;
      }

      setLoading(true);
      try {
        const data = await getCorporateFavorites(currentUser.id);
        const artworkIds = data.map(fav => fav.artwork_id);
        setFavorites(artworkIds);
      } catch (error) {
        console.error('Error loading favorites:', error);
        setFavorites([]);
      } finally {
        setLoading(false);
      }
    }

    loadFavorites();
  }, [currentUser?.id]);

  // お気に入りに追加
  const addFavorite = async (artworkId: string): Promise<boolean> => {
    if (!currentUser?.id) {
      console.error('ログインが必要です');
      return false;
    }

    try {
      const success = await addCorporateFavorite(currentUser.id, artworkId);
      if (success) {
        setFavorites(prev => [...prev, artworkId]);
        // ヘッダー更新イベント
        window.dispatchEvent(new Event('favoritesUpdated'));
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error adding favorite:', error);
      return false;
    }
  };

  // お気に入りから削除
  const removeFavorite = async (artworkId: string): Promise<boolean> => {
    if (!currentUser?.id) {
      console.error('ログインが必要です');
      return false;
    }

    try {
      const success = await removeCorporateFavorite(currentUser.id, artworkId);
      if (success) {
        setFavorites(prev => prev.filter(id => id !== artworkId));
        // ヘッダー更新イベント
        window.dispatchEvent(new Event('favoritesUpdated'));
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error removing favorite:', error);
      return false;
    }
  };

  // お気に入りトグル
  const toggleFavorite = async (artworkId: string): Promise<boolean> => {
    const isFav = favorites.includes(artworkId);
    if (isFav) {
      return await removeFavorite(artworkId);
    } else {
      return await addFavorite(artworkId);
    }
  };

  // お気に入りチェック
  const isFavorite = (artworkId: string): boolean => {
    return favorites.includes(artworkId);
  };

  return {
    favorites,
    loading,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    isFavorite,
    favoritesCount: favorites.length
  };
}
