import { createClient } from '@supabase/supabase-js';

// Supabase接続設定
// 注意: 本番環境では環境変数を使用してください
const supabaseUrl = import.meta.env?.VITE_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = import.meta.env?.VITE_SUPABASE_ANON_KEY || 'placeholder-key';

// 環境変数が設定されているかチェック
const isSupabaseConfigured = 
  supabaseUrl !== 'https://placeholder.supabase.co' && 
  supabaseAnonKey !== 'placeholder-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// データベース型定義
export interface User {
  id: string; // uuid
  custom_id: string; // ART-001, CRP-001, BYR-001
  email: string;
  password_hash: string;
  name: string;
  user_type: 'artist' | 'corporate' | 'customer';
  created_at: string;
  updated_at: string;
}

export interface CorporateFavorite {
  id: string; // uuid
  corporate_id: string; // CRP-001
  artwork_id: string; // WRK-001
  created_at: string;
}

// ユーザー操作関数
export async function getUserByEmail(email: string): Promise<User | null> {
  // Supabaseが設定されていない場合はモックデータを返す
  if (!isSupabaseConfigured) {
    return getMockUserByEmail(email);
  }

  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('email', email)
    .single();

  if (error) {
    console.error('Error fetching user:', error);
    return null;
  }

  return data;
}

export async function createUser(userData: Omit<User, 'id' | 'created_at' | 'updated_at'>): Promise<User | null> {
  const { data, error } = await supabase
    .from('users')
    .insert([userData])
    .select()
    .single();

  if (error) {
    console.error('Error creating user:', error);
    return null;
  }

  return data;
}

// お気に入り操作関数
export async function getCorporateFavorites(corporateId: string): Promise<CorporateFavorite[]> {
  // Supabaseが設定されていない場合はlocalStorageを使用
  if (!isSupabaseConfigured) {
    const key = `corporate_favorites_${corporateId}`;
    const stored = localStorage.getItem(key);
    if (!stored) return [];
    
    const artworkIds = JSON.parse(stored) as string[];
    return artworkIds.map((artworkId, index) => ({
      id: `mock-${index}`,
      corporate_id: corporateId,
      artwork_id: artworkId,
      created_at: new Date().toISOString()
    }));
  }

  const { data, error } = await supabase
    .from('corporate_favorites')
    .select('*')
    .eq('corporate_id', corporateId)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching favorites:', error);
    return [];
  }

  return data || [];
}

export async function addCorporateFavorite(corporateId: string, artworkId: string): Promise<boolean> {
  // Supabaseが設定されていない場合はlocalStorageを使用
  if (!isSupabaseConfigured) {
    const key = `corporate_favorites_${corporateId}`;
    const stored = localStorage.getItem(key);
    const favorites = stored ? JSON.parse(stored) : [];
    
    if (!favorites.includes(artworkId)) {
      favorites.push(artworkId);
      localStorage.setItem(key, JSON.stringify(favorites));
    }
    return true;
  }

  const { error } = await supabase
    .from('corporate_favorites')
    .insert([{ corporate_id: corporateId, artwork_id: artworkId }]);

  if (error) {
    console.error('Error adding favorite:', error);
    return false;
  }

  return true;
}

export async function removeCorporateFavorite(corporateId: string, artworkId: string): Promise<boolean> {
  // Supabaseが設定されていない場合はlocalStorageを使用
  if (!isSupabaseConfigured) {
    const key = `corporate_favorites_${corporateId}`;
    const stored = localStorage.getItem(key);
    const favorites = stored ? JSON.parse(stored) : [];
    
    const filtered = favorites.filter((id: string) => id !== artworkId);
    localStorage.setItem(key, JSON.stringify(filtered));
    return true;
  }

  const { error } = await supabase
    .from('corporate_favorites')
    .delete()
    .eq('corporate_id', corporateId)
    .eq('artwork_id', artworkId);

  if (error) {
    console.error('Error removing favorite:', error);
    return false;
  }

  return true;
}

export async function isFavorite(corporateId: string, artworkId: string): Promise<boolean> {
  // Supabaseが設定されていない場合はlocalStorageを使用
  if (!isSupabaseConfigured) {
    const key = `corporate_favorites_${corporateId}`;
    const stored = localStorage.getItem(key);
    const favorites = stored ? JSON.parse(stored) : [];
    return favorites.includes(artworkId);
  }

  const { data, error } = await supabase
    .from('corporate_favorites')
    .select('id')
    .eq('corporate_id', corporateId)
    .eq('artwork_id', artworkId)
    .single();

  if (error) {
    return false;
  }

  return !!data;
}

// モックデータ関数
function getMockUserByEmail(email: string): User | null {
  const mockUsers: User[] = [
    {
      id: '11111111-1111-1111-1111-111111111111',
      custom_id: 'CRP-001',
      email: 'corporate1@example.com',
      password_hash: 'hashed_password_123',
      name: '株式会社サンプル',
      user_type: 'corporate',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    },
    {
      id: '22222222-2222-2222-2222-222222222222',
      custom_id: 'CRP-002',
      email: 'corporate2@example.com',
      password_hash: 'hashed_password_123',
      name: '合同会社テスト',
      user_type: 'corporate',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    },
    {
      id: '33333333-3333-3333-3333-333333333333',
      custom_id: 'ART-001',
      email: 'artist1@example.com',
      password_hash: 'hashed_password_123',
      name: '山田太郎',
      user_type: 'artist',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    },
    {
      id: '44444444-4444-4444-4444-444444444444',
      custom_id: 'ART-002',
      email: 'artist2@example.com',
      password_hash: 'hashed_password_123',
      name: '佐藤花子',
      user_type: 'artist',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    },
    {
      id: '55555555-5555-5555-5555-555555555555',
      custom_id: 'BYR-001',
      email: 'buyer1@example.com',
      password_hash: 'hashed_password_123',
      name: '田中一郎',
      user_type: 'customer',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    },
    {
      id: '66666666-6666-6666-6666-666666666666',
      custom_id: 'BYR-002',
      email: 'buyer2@example.com',
      password_hash: 'hashed_password_123',
      name: '鈴木次郎',
      user_type: 'customer',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }
  ];

  return mockUsers.find(user => user.email === email) || null;
}