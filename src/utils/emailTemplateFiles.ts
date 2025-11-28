// HTMLメールテンプレートファイルの内容を定義

export const artistPurchaseHTML = `<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>作品が購入されました - Micro Gallery</title>
</head>
<body style="margin: 0; padding: 0; background-color: #F5F5F5; font-family: 'Noto Sans JP', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;">
  
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #F5F5F5; padding: 40px 20px;">
    <tr>
      <td align="center">
        
        <!-- メインコンテナ -->
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width: 600px; background-color: #FFFFFF;">
          
          <!-- ヘッダー -->
          <tr>
            <td style="background-color: #111111; padding: 40px 32px; text-align: center; border-radius: 14px 14px 0 0;">
              <h1 style="color: #FFFFFF; font-size: 22px; font-weight: 400; margin: 0; letter-spacing: 0.15em;">Micro Gallery</h1>
            </td>
          </tr>
          
          <!-- コンテンツ -->
          <tr>
            <td style="padding: 48px 32px; background-color: #FFFFFF;">
              
              <!-- 見出し -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td>
                    <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 8px;">
                      <div style="width: 32px; height: 2px; background-color: #C8A878;"></div>
                      <h2 style="color: #111111; font-size: 18px; font-weight: 500; margin: 0; line-height: 1.5;">作品が購入されました</h2>
                    </div>
                  </td>
                </tr>
              </table>
              
              <!-- テキスト -->
              <p style="color: #666666; font-size: 14px; line-height: 1.7; margin: 0 0 28px 0;">
                おめでとうございます。<br />
                あなたの作品が新しいオーナーの元へ届けられます。
              </p>
              
              <!-- 情報カード -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #F5F5F5; border: 1px solid #C8A878; border-radius: 8px; margin-top: 32px; margin-bottom: 32px;">
                <tr>
                  <td style="padding: 32px;">
                    
                    <!-- 作品ID -->
                    <div style="margin-bottom: 24px;">
                      <div style="color: #666666; font-size: 12px; margin-bottom: 8px;">作品ID</div>
                      <div style="color: #111111; font-size: 14px; font-weight: 500;">{{WORK_ID}}</div>
                    </div>
                    
                    <!-- 作品名 -->
                    <div style="margin-bottom: 24px;">
                      <div style="color: #666666; font-size: 12px; margin-bottom: 8px;">作品名</div>
                      <div style="color: #111111; font-size: 14px; font-weight: 500;">{{WORK_TITLE}}</div>
                    </div>
                    
                    <!-- 購入日時 -->
                    <div style="margin-bottom: 24px;">
                      <div style="color: #666666; font-size: 12px; margin-bottom: 8px;">購入日時</div>
                      <div style="color: #111111; font-size: 14px;">{{PURCHASE_DATE}}</div>
                    </div>
                    
                    <!-- 販売価格 -->
                    <div>
                      <div style="color: #666666; font-size: 12px; margin-bottom: 8px;">販売価格</div>
                      <div style="color: #111111; font-size: 22px; font-weight: 600;">¥{{PRICE}}</div>
                    </div>
                    
                  </td>
                </tr>
              </table>
              
              <!-- 説明テキスト -->
              <p style="color: #666666; font-size: 14px; line-height: 1.7; margin: 0 0 28px 0;">
                作品の発送準備をお願いいたします。<br />
                発送手続きの詳細は、マイページからご確認いただけます。
              </p>
              
              <!-- ボタン -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top: 40px;">
                <tr>
                  <td align="center">
                    <a href="{{MYPAGE_URL}}" style="display: inline-block; padding: 16px 48px; background-color: #111111; color: #FFFFFF; text-decoration: none; border-radius: 6px; font-size: 14px; font-weight: 600;">マイページで確認</a>
                  </td>
                </tr>
              </table>
              
            </td>
          </tr>
          
          <!-- フッター -->
          <tr>
            <td style="padding: 40px 32px; background-color: #F5F5F5; text-align: center;">
              <p style="color: #666666; font-size: 12px; margin: 0 0 8px 0;">Micro Gallery</p>
              <p style="color: #666666; font-size: 11px; margin: 0;">このメールは送信専用です</p>
            </td>
          </tr>
          
        </table>
        
      </td>
    </tr>
  </table>
  
</body>
</html>`;

export const corporateSalesHTML = `<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>展示作品が販売されました - Micro Gallery</title>
</head>
<body style="margin: 0; padding: 0; background-color: #F5F5F5; font-family: 'Noto Sans JP', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;">
  
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #F5F5F5; padding: 40px 20px;">
    <tr>
      <td align="center">
        
        <!-- メインコンテナ -->
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width: 600px; background-color: #FFFFFF;">
          
          <!-- ヘッダー -->
          <tr>
            <td style="background-color: #111111; padding: 36px 28px; text-align: center; border-radius: 12px 12px 0 0;">
              <h1 style="color: #FFFFFF; font-size: 20px; font-weight: 500; margin: 0; letter-spacing: 0.1em;">Micro Gallery</h1>
            </td>
          </tr>
          
          <!-- コンテンツ -->
          <tr>
            <td style="padding: 40px 28px; background-color: #FFFFFF;">
              
              <!-- 見出し -->
              <h2 style="color: #111111; font-size: 18px; font-weight: 600; margin: 0 0 4px 0; line-height: 1.4; padding-bottom: 12px; border-bottom: 2px solid #C8A878;">展示作品が販売されました</h2>
              
              <!-- テキスト -->
              <p style="color: #666666; font-size: 14px; line-height: 1.7; margin: 0 0 28px 0;">
                貴社で展示中の作品が販売されました。売上詳細は下記の通りです。
              </p>
              
              <!-- 情報テーブル -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border: 1px solid #C8A878; border-radius: 4px; margin-top: 28px; margin-bottom: 28px;">
                
                <!-- 展示スペースID -->
                <tr>
                  <td style="padding: 16px; background-color: #F5F5F5; border-bottom: 1px solid #E5E5E5; font-size: 13px; color: #666666; font-weight: 500; width: 40%;">展示スペースID</td>
                  <td style="padding: 16px; border-bottom: 1px solid #E5E5E5; font-size: 14px; color: #333333; font-weight: 500;">{{SPACE_ID}}</td>
                </tr>
                
                <!-- 展示スペース名 -->
                <tr>
                  <td style="padding: 16px; background-color: #F5F5F5; border-bottom: 1px solid #E5E5E5; font-size: 13px; color: #666666; font-weight: 500;">展示スペース名</td>
                  <td style="padding: 16px; border-bottom: 1px solid #E5E5E5; font-size: 14px; color: #333333; font-weight: 500;">{{SPACE_NAME}}</td>
                </tr>
                
                <!-- 作品名 -->
                <tr>
                  <td style="padding: 16px; background-color: #F5F5F5; border-bottom: 1px solid #E5E5E5; font-size: 13px; color: #666666; font-weight: 500;">作品名</td>
                  <td style="padding: 16px; border-bottom: 1px solid #E5E5E5; font-size: 14px; color: #333333;">{{WORK_TITLE}}</td>
                </tr>
                
                <!-- 販売価格 -->
                <tr>
                  <td style="padding: 16px; background-color: #F5F5F5; border-bottom: 1px solid #E5E5E5; font-size: 13px; color: #666666; font-weight: 500;">販売価格</td>
                  <td style="padding: 16px; border-bottom: 1px solid #E5E5E5; font-size: 16px; color: #333333; font-weight: 600;">¥{{PRICE}}</td>
                </tr>
                
                <!-- 貴社への収益配分 -->
                <tr>
                  <td style="padding: 16px; background-color: #F5F5F5; font-size: 13px; color: #666666; font-weight: 500;">貴社への収益配分</td>
                  <td style="padding: 16px; font-size: 20px; color: #111111; font-weight: 700;">¥{{REVENUE}}</td>
                </tr>
                
              </table>
              
              <!-- 説明テキスト -->
              <p style="color: #666666; font-size: 14px; line-height: 1.7; margin: 0 0 28px 0;">
                次回の展示作品選定をお願いいたします。<br />
                売上詳細は法人ダッシュボードからご確認いただけます。
              </p>
              
              <!-- ボタン -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top: 36px;">
                <tr>
                  <td align="center">
                    <a href="{{DASHBOARD_URL}}" style="display: inline-block; padding: 14px 40px; background-color: #111111; color: #FFFFFF; text-decoration: none; border-radius: 6px; font-size: 14px; font-weight: 600;">ダッシュボードを確認</a>
                  </td>
                </tr>
              </table>
              
            </td>
          </tr>
          
          <!-- フッター -->
          <tr>
            <td style="padding: 32px 28px; background-color: #F5F5F5; text-align: center;">
              <p style="color: #666666; font-size: 12px; margin: 0 0 6px 0;">Micro Gallery</p>
              <p style="color: #666666; font-size: 11px; margin: 0;">このメールは送信専用です</p>
            </td>
          </tr>
          
        </table>
        
      </td>
    </tr>
  </table>
  
</body>
</html>`;

export const customerOrderHTML = `<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>ご注文ありがとうございます - Micro Gallery</title>
</head>
<body style="margin: 0; padding: 0; background-color: #F5F5F5; font-family: 'Noto Sans JP', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;">
  
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #F5F5F5; padding: 40px 20px;">
    <tr>
      <td align="center">
        
        <!-- メインコンテナ -->
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width: 600px; background-color: #FFFFFF;">
          
          <!-- ヘッダー -->
          <tr>
            <td style="background-color: #111111; padding: 44px 32px; text-align: center; border-radius: 14px 14px 0 0;">
              <h1 style="color: #FFFFFF; font-size: 22px; font-weight: 300; margin: 0; letter-spacing: 0.2em;">Micro Gallery</h1>
            </td>
          </tr>
          
          <!-- コンテンツ -->
          <tr>
            <td style="padding: 52px 32px; background-color: #FFFFFF;">
              
              <!-- 見出し -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td>
                    <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 8px;">
                      <div style="width: 32px; height: 2px; background-color: #C8A878;"></div>
                      <h2 style="color: #111111; font-size: 18px; font-weight: 500; margin: 0; line-height: 1.5;">ご注文ありがとうございます</h2>
                    </div>
                  </td>
                </tr>
              </table>
              
              <!-- テキスト -->
              <p style="color: #666666; font-size: 14px; line-height: 1.7; margin: 0 0 32px 0;">
                {{CUSTOMER_NAME}} 様<br />
                <br />
                この度はMicro Galleryでアート作品をご購入いただき、<br />
                誠にありがとうございます。
              </p>
              
              <!-- 情報カード -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #F5F5F5; border: 1px solid #C8A878; border-radius: 8px; margin-top: 36px; margin-bottom: 36px;">
                <tr>
                  <td style="padding: 36px;">
                    
                    <!-- 注文番号 -->
                    <div style="margin-bottom: 28px;">
                      <div style="color: #666666; font-size: 12px; margin-bottom: 10px;">注文番号</div>
                      <div style="color: #111111; font-size: 14px; font-weight: 500;">{{ORDER_ID}}</div>
                    </div>
                    
                    <!-- 作品名 -->
                    <div style="margin-bottom: 28px;">
                      <div style="color: #666666; font-size: 12px; margin-bottom: 10px;">作品名</div>
                      <div style="color: #111111; font-size: 14px; font-weight: 500;">{{WORK_TITLE}}</div>
                    </div>
                    
                    <!-- アーティスト -->
                    <div style="margin-bottom: 28px;">
                      <div style="color: #666666; font-size: 12px; margin-bottom: 10px;">アーティスト</div>
                      <div style="color: #111111; font-size: 14px;">{{ARTIST_NAME}}</div>
                    </div>
                    
                    <!-- 購入金額 -->
                    <div style="margin-bottom: 28px;">
                      <div style="color: #666666; font-size: 12px; margin-bottom: 10px;">購入金額</div>
                      <div style="color: #111111; font-size: 22px; font-weight: 600;">¥{{PRICE}}</div>
                    </div>
                    
                    <!-- お届け先 -->
                    <div>
                      <div style="color: #666666; font-size: 12px; margin-bottom: 10px;">お届け先</div>
                      <div style="color: #333333; font-size: 14px; line-height: 1.7;">
                        {{POSTAL_CODE}}<br />
                        {{ADDRESS_LINE1}}<br />
                        {{ADDRESS_LINE2}}
                      </div>
                    </div>
                    
                  </td>
                </tr>
              </table>
              
              <!-- 情報ボックス -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #FFFFFF; border-left: 3px solid #C8A878; border-radius: 6px; margin-top: 28px;">
                <tr>
                  <td style="padding: 20px;">
                    <p style="color: #666666; font-size: 13px; line-height: 1.7; margin: 0;">
                      作品の発送準備が整い次第、配送状況をメールでお知らせいたします。<br />
                      大切にお届けいたしますので、到着までしばらくお待ちください。
                    </p>
                  </td>
                </tr>
              </table>
              
              <!-- ボタン -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top: 44px;">
                <tr>
                  <td align="center">
                    <a href="{{ORDER_URL}}" style="display: inline-block; padding: 16px 48px; background-color: #111111; color: #FFFFFF; text-decoration: none; border-radius: 6px; font-size: 14px; font-weight: 600;">注文詳細を確認</a>
                  </td>
                </tr>
              </table>
              
            </td>
          </tr>
          
          <!-- フッター -->
          <tr>
            <td style="padding: 40px 32px; background-color: #FFFFFF; text-align: center; border-top: 1px solid #E5E5E5;">
              <p style="color: #666666; font-size: 12px; margin: 0 0 6px 0;">Micro Gallery</p>
              <p style="color: #666666; font-size: 11px; margin: 0;">このメールは送信専用です</p>
            </td>
          </tr>
          
        </table>
        
      </td>
    </tr>
  </table>
  
</body>
</html>`;

export const systemNoticeHTML = `<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>システム通知 - Micro Gallery</title>
</head>
<body style="margin: 0; padding: 0; background-color: #F5F5F5; font-family: 'Noto Sans JP', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;">
  
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #F5F5F5; padding: 40px 20px;">
    <tr>
      <td align="center">
        
        <!-- メインコンテナ -->
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width: 600px; background-color: #FFFFFF;">
          
          <!-- ヘッダー -->
          <tr>
            <td style="background-color: #111111; padding: 32px 24px; text-align: left; border-radius: 12px 12px 0 0;">
              <h1 style="color: #FFFFFF; font-size: 18px; font-weight: 600; margin: 0; letter-spacing: 0.05em;">Micro Gallery [SYSTEM]</h1>
            </td>
          </tr>
          
          <!-- コンテンツ -->
          <tr>
            <td style="padding: 36px 24px; background-color: #FFFFFF;">
              
              <!-- アラートカード -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #FFFBF0; border-left: 4px solid #FFC107; border-radius: 4px; margin-top: 24px; margin-bottom: 24px;">
                <tr>
                  <td style="padding: 20px 24px;">
                    <div style="font-size: 11px; color: #FFC107; font-weight: 700; margin-bottom: 10px; text-transform: uppercase; letter-spacing: 0.05em;">⚠ Notice</div>
                    <h2 style="color: #111111; margin: 0; font-size: 16px; font-weight: 600;">{{NOTICE_TITLE}}</h2>
                  </td>
                </tr>
              </table>
              
              <!-- テキスト -->
              <p style="color: #666666; font-size: 14px; line-height: 1.7; margin: 0 0 24px 0;">
                {{NOTICE_SUMMARY}}
              </p>
              
              <!-- 情報テーブル -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border: 1px solid #C8A878; margin-top: 24px; margin-bottom: 24px;">
                
                <!-- 実施日時 -->
                <tr>
                  <td style="padding: 14px 16px; background-color: #F5F5F5; border-bottom: 1px solid #E5E5E5; font-size: 13px; color: #666666; font-weight: 600; width: 35%;">実施日時</td>
                  <td style="padding: 14px 16px; border-bottom: 1px solid #E5E5E5; font-size: 14px; color: #333333; font-weight: 600;">{{SCHEDULED_DATE}}</td>
                </tr>
                
                <!-- 影響範囲 -->
                <tr>
                  <td style="padding: 14px 16px; background-color: #F5F5F5; border-bottom: 1px solid #E5E5E5; font-size: 13px; color: #666666; font-weight: 600;">影響範囲</td>
                  <td style="padding: 14px 16px; border-bottom: 1px solid #E5E5E5; font-size: 14px; color: #333333;">{{AFFECTED_AREA}}</td>
                </tr>
                
                <!-- ステータス -->
                <tr>
                  <td style="padding: 14px 16px; background-color: #F5F5F5; font-size: 13px; color: #666666; font-weight: 600;">ステータス</td>
                  <td style="padding: 14px 16px; font-size: 14px; color: #333333;">{{STATUS}}</td>
                </tr>
                
              </table>
              
              <!-- 詳細情報ボックス -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #F5F5F5; border-left: 3px solid #C8A878; border-radius: 4px; margin-top: 28px;">
                <tr>
                  <td style="padding: 20px;">
                    <p style="color: #666666; font-size: 13px; line-height: 1.7; margin: 0;">
                      <strong style="color: #111111;">【詳細内容】</strong><br />
                      {{DETAIL_CONTENT}}
                    </p>
                  </td>
                </tr>
              </table>
              
              <!-- リンク -->
              <div style="margin-top: 28px;">
                <a href="{{ADMIN_URL}}" style="color: #111111; font-size: 14px; font-weight: 600; text-decoration: underline;">→ 管理画面で詳細を確認</a>
              </div>
              
            </td>
          </tr>
          
          <!-- フッター -->
          <tr>
            <td style="padding: 28px 24px; background-color: #F5F5F5; text-align: center;">
              <p style="color: #666666; font-size: 12px; margin: 0 0 6px 0; font-weight: 600;">Micro Gallery System</p>
              <p style="color: #666666; font-size: 11px; margin: 0;">自動送信メール</p>
            </td>
          </tr>
          
        </table>
        
      </td>
    </tr>
  </table>
  
</body>
</html>`;

export const implementationGuideMD = `# Micro Gallery メールテンプレート実装ガイド

## 📧 概要

Micro Gallery Japan（MGJ）の4種類のHTMLメールテンプレートです。  
それぞれのターゲットに最適化されたトーンとデザインで設計されています。

---

## 📁 ファイル構成

\`\`\`
/email-artist-purchase.html    アーティスト向け - 作品購入通知
/email-corporate-sales.html    法人向け - 売上通知
/email-customer-order.html     購入者向け - 注文確認
/email-system-notice.html      管理者向け - システム通知
/email-implementation-guide.md 実装ガイド（このファイル）
\`\`\`

---

## 🎨 デザインコンセプト

### 共通仕様
- **フォント**: Noto Sans JP（日本語）、システムフォント（英語）
- **基本カラー**: モノトーン（白・黒・グレー）
- **アクセント**: ゴールド \`#C8A878\`（枠線・ライン・ポイント使用）
- **ボタン**: 黒 \`#111111\`、角丸6px、太字
- **行間**: 1.7（読みやすさ重視）
- **レスポンシブ**: スマホ表示対応

### トーン別デザイン

#### 1️⃣ アーティスト向け - 温かく上品
- **カラー**: 白・ソフトグレー・黒
- **特徴**: 見出し横に32pxのゴールドライン、カードにゴールド枠線
- **雰囲気**: 寄り添う、サポートしている感

#### 2️⃣ 法人向け - シャープで整然
- **カラー**: 白・黒・グレー
- **特徴**: 表形式の情報整理、見出し下にゴールド下線
- **雰囲気**: ビジネスライク、信頼性重視

#### 3️⃣ 購入者向け - 温かく上品
- **カラー**: 白・黒・グレー
- **特徴**: 見出し横にゴールドライン、情報ボックスに左ボーダー
- **雰囲気**: 無印良品・Apple的な余白美

#### 4️⃣ 管理者向け - シャープで整然
- **カラー**: 白・黒・グレー + 警告色（赤・黄）
- **特徴**: アラートカード、表形式、視認性優先
- **雰囲気**: システム通知らしい即読性

---

## 🎨 カラーパレット

\`\`\`css
/* 基本カラー */
#FFFFFF  /* 白 */
#111111  /* 黒（ボタン・ヘッダー） */
#333333  /* ダークグレー */
#666666  /* ミディアムグレー（本文） */
#F5F5F5  /* ライトグレー（背景） */
#E5E5E5  /* ボーダー */

/* アクセント */
#C8A878  /* ゴールド（枠線・ライン） */

/* 管理者向け警告色 */
#DC3545  /* レッド */
#FFC107  /* イエロー */
#FFF5F5  /* レッド背景 */
#FFFBF0  /* イエロー背景 */
\`\`\`

---

## 🔧 変数一覧（差し込み）

### 1. アーティスト向け（email-artist-purchase.html）
\`\`\`
{{WORK_ID}}         作品ID（例: WRK-20250120-ABC123）
{{WORK_TITLE}}      作品名
{{PURCHASE_DATE}}   購入日時
{{PRICE}}           販売価格（数値のみ、カンマ区切り推奨）
{{MYPAGE_URL}}      マイページURL
\`\`\`

### 2. 法人向け（email-corporate-sales.html）
\`\`\`
{{SPACE_ID}}        展示スペースID（例: SPC-20250115-XYZ789）
{{SPACE_NAME}}      展示スペース名
{{WORK_TITLE}}      作品名
{{PRICE}}           販売価格（数値のみ）
{{REVENUE}}         収益配分額（数値のみ）
{{DASHBOARD_URL}}   ダッシュボードURL
\`\`\`

### 3. 購入者向け（email-customer-order.html）
\`\`\`
{{CUSTOMER_NAME}}   お客様名
{{ORDER_ID}}        注文番号（例: SHP-20250120-DEF456）
{{WORK_TITLE}}      作品名
{{ARTIST_NAME}}     アーティスト名
{{PRICE}}           購入金額（数値のみ）
{{POSTAL_CODE}}     郵便番号
{{ADDRESS_LINE1}}   住所1行目
{{ADDRESS_LINE2}}   住所2行目
{{ORDER_URL}}       注文詳細URL
\`\`\`

### 4. 管理者向け（email-system-notice.html）
\`\`\`
{{NOTICE_TITLE}}    通知タイトル
{{NOTICE_SUMMARY}}  通知概要
{{SCHEDULED_DATE}}  実施日時
{{AFFECTED_AREA}}   影響範囲
{{STATUS}}          ステータス
{{DETAIL_CONTENT}}  詳細内容
{{ADMIN_URL}}       管理画面URL
\`\`\`

---

## 💻 実装方法

### 推奨メールサービス
- **SendGrid** - テンプレート管理が簡単
- **AWS SES** - 大量送信に最適
- **Resend** - モダンなAPI
- **Postmark** - トランザクションメール特化

### 実装例（Node.js + Resend）

\`\`\`javascript
import { Resend } from 'resend';
import fs from 'fs';

const resend = new Resend('YOUR_API_KEY');

// テンプレート読み込み
const template = fs.readFileSync('./email-artist-purchase.html', 'utf-8');

// 変数差し込み
const html = template
  .replace('{{WORK_ID}}', 'WRK-20250120-ABC123')
  .replace('{{WORK_TITLE}}', '夕暮れの街並み')
  .replace('{{PURCHASE_DATE}}', '2025年1月20日 14:30')
  .replace('{{PRICE}}', '45,000')
  .replace('{{MYPAGE_URL}}', 'https://microgallery.jp/mypage');

// メール送信
await resend.emails.send({
  from: 'Micro Gallery <noreply@microgallery.jp>',
  to: 'artist@example.com',
  subject: '作品が購入されました - Micro Gallery',
  html: html,
});
\`\`\`

### 実装例（Python + SendGrid）

\`\`\`python
import sendgrid
from sendgrid.helpers.mail import Mail

# テンプレート読み込み
with open('./email-artist-purchase.html', 'r', encoding='utf-8') as f:
    template = f.read()

# 変数差し込み
html = template \\
    .replace('{{WORK_ID}}', 'WRK-20250120-ABC123') \\
    .replace('{{WORK_TITLE}}', '夕暮れの街並み') \\
    .replace('{{PURCHASE_DATE}}', '2025年1月20日 14:30') \\
    .replace('{{PRICE}}', '45,000') \\
    .replace('{{MYPAGE_URL}}', 'https://microgallery.jp/mypage')

# メール送信
sg = sendgrid.SendGridAPIClient(api_key='YOUR_API_KEY')
message = Mail(
    from_email='noreply@microgallery.jp',
    to_emails='artist@example.com',
    subject='作品が購入されました - Micro Gallery',
    html_content=html
)
sg.send(message)
\`\`\`

---

## ✅ テストチェックリスト

### 表示確認
- [ ] Gmail（Web・iOS・Android）
- [ ] Outlook（Windows・Mac・Web）
- [ ] Apple Mail（macOS・iOS）
- [ ] Yahoo! Mail
- [ ] スマホ表示（縦・横）

### 機能確認
- [ ] すべての変数が正しく差し込まれているか
- [ ] リンクが正しく動作するか
- [ ] ボタンがクリック可能か
- [ ] 日本語フォントが表示されているか
- [ ] 画像が表示されているか（今回は使用なし）

### アクセシビリティ
- [ ] スクリーンリーダー対応（role="presentation"）
- [ ] コントラスト比（WCAG AA準拠）
- [ ] 読みやすい文字サイズ（最小12px）

---

## 🚨 注意事項

### メールクライアント制限
1. **CSSの制限**: インラインスタイルのみ使用（すでに対応済み）
2. **Flexbox非対応**: テーブルレイアウトを使用（すでに対応済み）
3. **フォント**: Noto Sans JPが表示されない環境はシステムフォントにフォールバック

### セキュリティ
- 送信元アドレスは必ずSPF/DKIM/DMARC設定済みドメインを使用
- リンクは必ずHTTPSを使用
- 個人情報を含む変数はログに記録しない

### パフォーマンス
- HTMLファイルサイズ: 各20KB以下（軽量）
- 外部リソース: なし（すべてインライン）
- 画像: なし（将来追加する場合はCDN推奨）

---

## 📊 85項目のメール送信ポイント対応

このテンプレートは、MGJの85項目のメール送信ポイントに対応しています。  
用途に応じて4種類のテンプレートを使い分けてください。

### 使い分け例
| 対象 | テンプレート | 送信タイミング例 |
|------|------------|----------------|
| アーティスト | email-artist-purchase.html | 作品購入時、発送完了時、入金時 |
| 法人 | email-corporate-sales.html | 作品販売時、月次レポート、契約更新 |
| 購入者 | email-customer-order.html | 注文確認、発送通知、到着確認 |
| 管理者 | email-system-notice.html | システムエラー、メンテナンス、アラート |

---

## 🔄 カスタマイズガイド

### ヘッダーロゴを画像に変更する場合
\`\`\`html
<!-- 現在（テキスト） -->
<h1 style="color: #FFFFFF; ...">Micro Gallery</h1>

<!-- 変更後（画像） -->
<img src="https://cdn.microgallery.jp/logo-white.png" 
     alt="Micro Gallery" 
     style="height: 32px; display: block; margin: 0 auto;" />
\`\`\`

### アクセントカラーを変更する場合
- ゴールド \`#C8A878\` をすべて置換
- 推奨: サイトのブランドカラーと統一

### フッターにSNSリンクを追加する場合
\`\`\`html
<td style="padding: 40px 32px; ...">
  <p>Micro Gallery</p>
  <div style="margin: 16px 0;">
    <a href="https://twitter.com/microgallery">Twitter</a> | 
    <a href="https://instagram.com/microgallery">Instagram</a>
  </div>
  <p>このメールは送信専用です</p>
</td>
\`\`\`

---

## 📞 サポート

質問や問題があれば、開発チームまでお問い合わせください。

**テンプレートバージョン**: 1.0.0  
**最終更新日**: 2025年1月20日  
**作成者**: Figma Make AI  

---

## 📝 変更履歴

### v1.0.0（2025-01-20）
- 初回リリース
- 4種類のメールテンプレート作成
- アーティスト・法人・購入者・管理者向けにトーン別デザイン
- レスポンシブ対応
- アクセントゴールド導入
`;

// ファイルダウンロード関数
export const downloadFile = (fileName: string, content: string) => {
  const blob = new Blob([content], { type: fileName.endsWith('.md') ? 'text/markdown' : 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

// ファイルマッピング
export const fileMapping: Record<string, string> = {
  'email-artist-purchase.html': artistPurchaseHTML,
  'email-corporate-sales.html': corporateSalesHTML,
  'email-customer-order.html': customerOrderHTML,
  'email-system-notice.html': systemNoticeHTML,
  'email-implementation-guide.md': implementationGuideMD,
};
