# Supabaseセットアップガイド

このガイドに従って、Micro Gallery JapanのSupabase接続を設定してください。

---

## ステップ1: Supabaseプロジェクトの作成

1. [Supabase](https://supabase.com/)にアクセス
2. 「Start your project」をクリック
3. 新しいプロジェクトを作成
   - Project name: `micro-gallery-japan`
   - Database Password: 強力なパスワードを設定（保存しておく）
   - Region: `Northeast Asia (Tokyo)` を選択

---

## ステップ2: API情報の取得

1. Supabaseダッシュボードで、左メニューの「Project Settings」をクリック
2. 「API」タブをクリック
3. 以下の情報をコピー：
   - **Project URL** (例: `https://xxxxx.supabase.co`)
   - **anon public** key

---

## ステップ3: 環境変数の設定

1. プロジェクトルートに `.env` ファイルを作成
2. `.env.example` の内容をコピー
3. 以下のように設定：

```env
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## ステップ4: テーブルの作成

1. Supabaseダッシュボードで、左メニューの「SQL Editor」をクリック
2. 「New query」をクリック
3. `supabase-setup.sql` の内容を**すべてコピー**
4. エディタに貼り付け
5. 「Run」ボタンをクリック

✅ 成功すると、以下のテーブルが作成されます：
- `users` テーブル
- `corporate_favorites` テーブル

---

## ステップ5: テストデータの確認

1. 左メニューの「Table Editor」をクリック
2. `users` テーブルを選択
3. 以下のテストユーザーが作成されていることを確認：

| custom_id | email | name | user_type |
|-----------|-------|------|-----------|
| CRP-001 | corporate1@example.com | 株式会社サンプル | corporate |
| CRP-002 | corporate2@example.com | 合同会社テスト | corporate |
| ART-001 | artist1@example.com | 山田太郎 | artist |
| ART-002 | artist2@example.com | 佐藤花子 | artist |
| BYR-001 | buyer1@example.com | 田中一郎 | customer |
| BYR-002 | buyer2@example.com | 鈴木次郎 | customer |

---

## ステップ6: ログインテスト

1. アプリケーションを起動
2. 以下のアカウントでログイン：
   - **法人**: `corporate1@example.com` / パスワード: 任意（現在は認証なし）
   - **アーティスト**: `artist1@example.com` / パスワード: 任意
   - **購入者**: `buyer1@example.com` / パスワード: 任意

---

## 注意事項

⚠️ **現在の実装について**
- パスワード認証は**まだ実装していません**
- 任意のメールアドレスでログイン可能（開発モード）
- 本番環境では、パスワードハッシュ化とSupabase Authを使用してください

⚠️ **セキュリティ**
- `.env` ファイルは `.gitignore` に追加済み
- anon keyは公開されても問題ありませんが、service_role keyは**絶対に公開しないでください**

---

## トラブルシューティング

### エラー: "relation 'users' does not exist"
→ SQLの実行に失敗しています。`supabase-setup.sql` を再度実行してください。

### エラー: "Invalid API key"
→ `.env` ファイルのキーが正しいか確認してください。

### お気に入りが保存されない
→ ブラウザのコンソールでエラーを確認してください。

---

## 次のステップ

✅ Supabaseセットアップ完了後：
1. 各ログインページをSupabase連携に修正
2. お気に入り機能を `useFavorites` フックに統一
3. 既存のlocalStorageコードを削除

---

質問がある場合は、開発チームに連絡してください。
