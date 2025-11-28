-- Micro Gallery Japan - Supabaseテーブル設定
-- このSQLをSupabase SQL Editorで実行してください

-- 1. usersテーブル（全ユーザーを管理）
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  custom_id TEXT UNIQUE NOT NULL, -- ART-001, CRP-001, BYR-001
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  name TEXT NOT NULL,
  user_type TEXT NOT NULL CHECK (user_type IN ('artist', 'corporate', 'customer')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- インデックス作成
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_custom_id ON users(custom_id);
CREATE INDEX IF NOT EXISTS idx_users_user_type ON users(user_type);

-- 2. corporate_favoritesテーブル（法人のお気に入り）
CREATE TABLE IF NOT EXISTS corporate_favorites (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  corporate_id TEXT NOT NULL, -- CRP-001
  artwork_id TEXT NOT NULL, -- WRK-001
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(corporate_id, artwork_id) -- 重複防止
);

-- インデックス作成
CREATE INDEX IF NOT EXISTS idx_corporate_favorites_corporate_id ON corporate_favorites(corporate_id);
CREATE INDEX IF NOT EXISTS idx_corporate_favorites_artwork_id ON corporate_favorites(artwork_id);

-- 3. updated_at自動更新トリガー
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_users_updated_at
  BEFORE UPDATE ON users
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- 4. テストデータ挿入（開発用）
-- パスワードは "password123" のハッシュ（実際は bcrypt を使用）
INSERT INTO users (custom_id, email, password_hash, name, user_type) VALUES
  ('CRP-001', 'corporate1@example.com', 'hashed_password_123', '株式会社サンプル', 'corporate'),
  ('CRP-002', 'corporate2@example.com', 'hashed_password_123', '合同会社テスト', 'corporate'),
  ('ART-001', 'artist1@example.com', 'hashed_password_123', '山田太郎', 'artist'),
  ('ART-002', 'artist2@example.com', 'hashed_password_123', '佐藤花子', 'artist'),
  ('BYR-001', 'buyer1@example.com', 'hashed_password_123', '田中一郎', 'customer'),
  ('BYR-002', 'buyer2@example.com', 'hashed_password_123', '鈴木次郎', 'customer')
ON CONFLICT (email) DO NOTHING;

-- 5. RLS（Row Level Security）設定（将来的に有効化）
-- ALTER TABLE users ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE corporate_favorites ENABLE ROW LEVEL SECURITY;

-- 完了メッセージ
SELECT 'Supabaseテーブルのセットアップが完了しました！' AS message;
