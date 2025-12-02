# 📝 Vercel CLI デプロイ時の入力項目ガイド

## 🚀 デプロイコマンド実行時の質問と回答

### コマンド
```bash
cd /home/user/webapp/cost-management-app
npx vercel
```

---

## 📋 質問1: Vercel CLI のセットアップ

### 質問
```
Vercel CLI 33.0.0
? Set up and deploy "~/cost-management-app"? [Y/n]
```

### 回答
```
Y
```
または `Enter` を押す

**説明**: このディレクトリをVercelプロジェクトとしてセットアップするか確認

---

## 📋 質問2: デプロイ先スコープ

### 質問
```
? Which scope do you want to deploy to?
  ❯ Your Name (personal)
    your-team-name (team)
```

### 回答
**矢印キー** で選択して `Enter`

**通常は**: 個人アカウント（一番上）を選択

**説明**: 
- Personal: 個人アカウント
- Team: チームアカウント（有料プラン）

---

## 📋 質問3: 既存プロジェクトへのリンク

### 質問
```
? Link to existing project? [y/N]
```

### 回答
```
N
```
または `Enter` を押す

**説明**: 
- `N`: 新規プロジェクトを作成
- `Y`: 既存のVercelプロジェクトにリンク（2回目以降のデプロイ時）

---

## 📋 質問4: プロジェクト名

### 質問
```
? What's your project's name? (cost-management-app)
```

### 回答例
```
cost-management-app
```
または `Enter` でデフォルト名を使用

**説明**: 
- Vercelダッシュボードに表示される名前
- URL に使用される: `https://プロジェクト名.vercel.app`
- 小文字・数字・ハイフンのみ使用可能
- 既に使われている名前は使えません

**おすすめ名前**:
- `cost-management-app`
- `restaurant-cost-manager`
- `genka-kanri-system`

---

## 📋 質問5: コードのディレクトリ

### 質問
```
? In which directory is your code located? ./
```

### 回答
```
./
```
または `Enter` でデフォルトを使用

**説明**: 
- `./`: 現在のディレクトリ（推奨）
- 通常は変更不要

---

## 📋 質問6: プロジェクト設定の上書き（Vite検出時）

### 質問
```
Auto-detected Project Settings (Vite):
- Build Command: npm run build
- Output Directory: dist
- Development Command: npm run dev

? Want to override the settings? [y/N]
```

### 回答
```
N
```
または `Enter` を押す

**説明**: 
- `N`: 自動検出された設定を使用（推奨）
- `Y`: 手動で設定を変更

**自動検出される設定**:
- ✅ Framework: Vite
- ✅ Build Command: `npm run build`
- ✅ Output Directory: `dist`
- ✅ Development Command: `npm run dev`

---

## 🎉 デプロイ開始

質問に答えた後、自動的にデプロイが始まります：

```
🔗 Linked to your-name/cost-management-app (created .vercel and added to .gitignore)
🔍 Inspect: https://vercel.com/your-name/cost-management-app/xxxxxxx [1s]
✅ Production: https://cost-management-app.vercel.app [copied to clipboard] [30s]
```

---

## 📊 デプロイプロセス

### 1. コードのアップロード
```
⏫ Uploading...
```

### 2. ビルド実行
```
🔨 Building...
Running "npm install"
Running "npm run build"
```

### 3. デプロイ完了
```
✅ Deployment complete
📝 Preview: https://cost-management-app-xxxx.vercel.app
🌐 Production: https://cost-management-app.vercel.app
```

---

## 🎯 本番デプロイ（Production）

プレビューデプロイの後、本番デプロイする場合：

### コマンド
```bash
npx vercel --prod
```

### 質問は少ない
既に `.vercel` ディレクトリが作成されているため、ほとんど質問されません：

```
? Want to override the settings? [y/N]  → N
```

即座にデプロイが開始されます！

---

## 💡 よくある質問と回答例

### Q1: プロジェクト名は後で変更できる？
**A**: はい、Vercel Dashboard → Settings → General から変更可能

### Q2: デプロイに失敗したら？
**A**: エラーメッセージを確認して、以下を試す：
```bash
cd /home/user/webapp/cost-management-app
npm install
npm run build  # ローカルでビルド確認
npx vercel --prod  # 再デプロイ
```

### Q3: 環境変数を設定したい
**A**: Vercel Dashboard → Settings → Environment Variables で追加

### Q4: カスタムドメインを使いたい
**A**: Vercel Dashboard → Settings → Domains で追加

---

## 📝 完全なデプロイフロー例

### 初回デプロイ
```bash
cd /home/user/webapp/cost-management-app
npx vercel login
# ブラウザでログイン

npx vercel
# Set up and deploy? → Y
# Which scope? → Personal (Enter)
# Link to existing project? → N
# Project name? → cost-management-app (Enter)
# Directory? → ./ (Enter)
# Override settings? → N (Enter)

# デプロイ完了！
# URL: https://cost-management-app-xxxxx.vercel.app
```

### 本番デプロイ
```bash
npx vercel --prod
# Override settings? → N (Enter)

# 本番デプロイ完了！
# URL: https://cost-management-app.vercel.app
```

---

## 🔧 トラブルシューティング

### エラー: "Project name already exists"
**解決**: 別の名前を使用
```
cost-management-app-2024
restaurant-manager-pro
genka-system
```

### エラー: "Build failed"
**解決**: ローカルでビルド確認
```bash
npm run build
```

### エラー: "No package.json found"
**解決**: 正しいディレクトリにいるか確認
```bash
pwd
# /home/user/webapp/cost-management-app であるべき
```

---

## ✅ 推奨回答まとめ

| 質問 | 推奨回答 |
|------|---------|
| Set up and deploy? | **Y** (Enter) |
| Which scope? | **Personal** (Enter) |
| Link to existing project? | **N** (Enter) |
| Project name? | **cost-management-app** (Enter) |
| Directory? | **./** (Enter) |
| Override settings? | **N** (Enter) |

---

## 🎉 デプロイ開始！

今すぐ実行できます：

```bash
cd /home/user/webapp/cost-management-app
npx vercel login
npx vercel --prod
```

全ての質問に **Enter** を押すだけで、デフォルト設定でデプロイできます！ 🚀

