# Vercel デプロイメントガイド

## 🚀 デプロイ方法

### 方法1: Vercel CLI でデプロイ（推奨）

#### ステップ1: Vercel にログイン
```bash
npx vercel login
```

#### ステップ2: プロジェクトをデプロイ
```bash
npx vercel
```

初回デプロイ時の質問に答えます：
- Set up and deploy "~/cost-management-app"? → **Y**
- Which scope do you want to deploy to? → **あなたのアカウント選択**
- Link to existing project? → **N**
- What's your project's name? → **cost-management-app** (または任意の名前)
- In which directory is your code located? → **./** (Enterを押す)

#### ステップ3: 本番デプロイ
```bash
npx vercel --prod
```

---

### 方法2: GitHub連携でデプロイ（最も簡単）

#### ステップ1: GitHubにリポジトリをプッシュ
```bash
# GitHubで新しいリポジトリを作成後
git remote add origin https://github.com/あなたのユーザー名/cost-management-app.git
git branch -M main
git push -u origin main
```

#### ステップ2: Vercel でインポート
1. https://vercel.com にアクセス
2. 「New Project」をクリック
3. GitHubリポジトリを選択
4. 「Import」をクリック
5. 設定はデフォルトのまま「Deploy」をクリック

**自動設定される内容:**
- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

---

### 方法3: Vercel Dashboard から手動デプロイ

#### ステップ1: プロジェクトをZIPに圧縮
```bash
cd /home/user/webapp
tar -czf cost-management-app.tar.gz cost-management-app/
```

#### ステップ2: Vercel Dashboard でアップロード
1. https://vercel.com/new にアクセス
2. 「Deploy from Git」ではなく「Import Third-Party Git Repository」を選択
3. ZIPファイルをアップロード

---

## ⚙️ 環境変数の設定（必要な場合）

### EmailJS の設定
Vercel Dashboard → Settings → Environment Variables

```
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

---

## 📦 ビルド設定

### vercel.json
プロジェクトルートに `vercel.json` が設定済みです：

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "devCommand": "npm run dev",
  "installCommand": "npm install",
  "framework": "vite",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

---

## ✅ デプロイ前チェックリスト

- [x] ビルドが成功する (`npm run build`)
- [x] `vercel.json` が存在する
- [x] `package.json` に正しいスクリプトがある
- [x] Tailwind CSS が正しく設定されている
- [x] TypeScript エラーがない
- [x] 依存関係がすべてインストールされている

---

## 🔧 トラブルシューティング

### ビルドエラーが発生する場合
```bash
# ローカルでビルドを確認
npm run build

# node_modules を再インストール
rm -rf node_modules package-lock.json
npm install
npm run build
```

### デプロイ後に404エラーが出る場合
→ `vercel.json` の rewrites 設定を確認してください（既に設定済み）

### Tailwind CSSが適用されない場合
→ `postcss.config.js` と `tailwind.config.js` が正しく設定されていることを確認（既に設定済み）

---

## 📊 デプロイ後の確認

デプロイ成功後、以下を確認してください：

1. ✅ ページが正常に表示される
2. ✅ Tailwind CSS が適用されている
3. ✅ 全12タブが動作する
4. ✅ データ入力・保存が機能する
5. ✅ レスポンシブデザインが動作する

---

## 🌐 カスタムドメインの設定

Vercel Dashboard → Settings → Domains から独自ドメインを追加できます。

---

## 📝 継続的デプロイ（CD）

GitHub連携を使用している場合：
- `main` ブランチへのプッシュで**自動的に本番環境にデプロイ**
- その他のブランチへのプッシュで**プレビューデプロイ**

---

## 🎉 デプロイ完了！

デプロイが完了すると、以下のようなURLが発行されます：
```
https://cost-management-app.vercel.app
```

または

```
https://cost-management-app-あなたのユーザー名.vercel.app
```

---

## 📞 サポート

- Vercel ドキュメント: https://vercel.com/docs
- Vite ドキュメント: https://vitejs.dev/guide/
- このプロジェクトの問題: GitHub Issues

