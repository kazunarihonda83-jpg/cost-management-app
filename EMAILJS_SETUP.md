# EmailJS設定ガイド

このアプリケーションで実際にメールを送信するには、EmailJSの設定が必要です。

## 🚀 クイックスタート（5分で完了）

### 1. EmailJSアカウント作成（無料）

1. [EmailJS公式サイト](https://www.emailjs.com/)にアクセス
2. 「Sign Up」からアカウント作成
3. メールアドレス認証を完了

**料金**: 無料プランで月200通まで送信可能

---

### 2. Email Service追加

1. EmailJSダッシュボードにログイン
2. 左メニューから「**Email Services**」を選択
3. 「**Add New Service**」をクリック
4. 使用するメールサービスを選択：
   - **Gmail** - 個人用（おすすめ）
   - **Outlook** - Microsoftアカウント
   - **その他** - SMTP設定が可能
5. 接続を許可し、Service IDをコピー

**重要**: Gmailを使用する場合、アプリパスワードの設定が必要な場合があります。

---

### 3. Email Template作成

1. 左メニューから「**Email Templates**」を選択
2. 「**Create New Template**」をクリック
3. 以下の内容でテンプレートを作成：

#### テンプレート例：

**Subject（件名）**:
```
【発注依頼】{{ingredient_name}} {{quantity}}{{unit}}
```

**Content（本文）**:
```
{{to_name}} {{to_contact}}様

いつもお世話になっております。
下記の通り発注をお願いいたします。

━━━━━━━━━━━━━━━━━━━━
【発注内容】
━━━━━━━━━━━━━━━━━━━━

■ 発注番号: {{order_id}}
■ 発注日: {{order_date}}
■ 配達希望日: {{delivery_date}}

【商品情報】
・商品名: {{ingredient_name}}
・数量: {{quantity}}{{unit}}
・単価: ¥{{unit_price}}
・合計金額: ¥{{total_cost}}

━━━━━━━━━━━━━━━━━━━━

配達確認後、受領のご連絡をさせていただきます。
ご不明な点がございましたら、お気軽にお問い合わせください。

よろしくお願いいたします。

━━━━━━━━━━━━━━━━━━━━
{{from_name}}
担当: {{from_contact_person}}
TEL: {{from_phone}}
Email: {{from_email}}
━━━━━━━━━━━━━━━━━━━━
```

**To Email**:
```
{{to_email}}
```

4. 「**Save**」してTemplate IDをコピー

---

### 4. Public Key取得

1. 左メニューから「**Account**」→「**General**」を選択
2. 「**Public Key**」をコピー

---

### 5. アプリケーションに設定

1. アプリケーションの「**⚙️ 設定**」タブを開く
2. 「**📧 EmailJS設定**」セクションで以下を入力：
   - **Service ID**: `service_xxxxxxx`
   - **Template ID**: `template_xxxxxxx`
   - **Public Key**: `xxxxxxxxxxxxxxxx`
3. 「**💾 設定を保存**」をクリック

**設定完了！** ✅ EmailJS設定完了と表示されればOKです。

---

## 📧 使用可能な変数リスト

EmailJSテンプレートで使用できる変数：

### 送信先情報
- `{{to_email}}` - 仕入先メールアドレス
- `{{to_name}}` - 仕入先名
- `{{to_contact}}` - 仕入先担当者名

### 送信元情報
- `{{from_name}}` - レストラン名
- `{{from_email}}` - レストランメールアドレス
- `{{from_phone}}` - レストラン電話番号
- `{{from_contact_person}}` - レストラン担当者名

### 発注情報
- `{{order_id}}` - 発注番号
- `{{order_date}}` - 発注日
- `{{delivery_date}}` - 配達希望日
- `{{ingredient_name}}` - 食材名
- `{{quantity}}` - 数量
- `{{unit}}` - 単位
- `{{unit_price}}` - 単価
- `{{total_cost}}` - 合計金額

---

## 🔧 トラブルシューティング

### メールが送信されない場合

1. **EmailJS設定を確認**
   - Service ID、Template ID、Public Keyが正しく入力されているか確認
   - アプリの設定画面で「✅ EmailJS設定完了」と表示されているか確認

2. **EmailJSダッシュボードで確認**
   - [EmailJS Dashboard](https://dashboard.emailjs.com/)にログイン
   - 「Usage」から送信履歴を確認
   - エラーログをチェック

3. **Gmail使用時の注意**
   - 2段階認証を有効にしている場合、アプリパスワードが必要
   - [Googleアカウント](https://myaccount.google.com/) → セキュリティ → 2段階認証 → アプリパスワード

4. **ブラウザコンソールを確認**
   - F12キーを押して開発者ツールを開く
   - Consoleタブでエラーメッセージを確認

### よくあるエラー

**"EmailJS設定が未完了です"**
- 設定タブでEmailJS情報を入力してください

**"Failed to send email"**
- Service IDまたはTemplate IDが間違っている可能性があります
- EmailJSダッシュボードで再確認してください

**"Invalid public key"**
- Public Keyが間違っている、または期限切れの可能性があります
- EmailJSダッシュボードで最新のPublic Keyを取得してください

---

## 📊 料金プラン

### 無料プラン
- 月200通まで
- 基本機能すべて利用可能
- 個人プロジェクト・小規模店舗に最適

### 有料プラン
月200通以上必要な場合は、[EmailJS料金ページ](https://www.emailjs.com/pricing/)を確認してください。

---

## 🔒 セキュリティ注意事項

- **Public Keyのみ使用**: クライアントサイドではPublic Keyのみを使用（安全）
- **Private Keyは非公開**: Private Keyは絶対にコードに含めないでください
- **メール送信制限**: EmailJS側で送信制限が設定可能（スパム防止）

---

## 📞 サポート

EmailJSの詳細なドキュメント:
- [公式ドキュメント](https://www.emailjs.com/docs/)
- [FAQ](https://www.emailjs.com/docs/faq/)
- [サポート](https://www.emailjs.com/support/)

---

**設定に成功したら、発注管理画面から実際にテストメールを送信してみましょう！** 🎉
