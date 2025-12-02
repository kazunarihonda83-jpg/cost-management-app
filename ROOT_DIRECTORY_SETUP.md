# 📁 Vercel Root Directory 設定ガイド

## 🎯 重要: Root Directory の設定

あなたのプロジェクト構造:
```
/home/user/webapp/
├── business-plan-generator/
└── cost-management-app/  ← このディレクトリがデプロイ対象
```

---

## 🚀 デプロイ方法別の Root Directory 設定

### 方法1: Vercel CLI でデプロイ（推奨）

#### ✅ 正しい方法
```bash
# cost-management-app ディレクトリに移動してから実行
cd /home/user/webapp/cost-management-app
npx vercel login
npx vercel
npx vercel --prod
```

**Root Directory**: 自動的に現在のディレクトリ（`.`）が使用されます

---

### 方法2: GitHub 連携でデプロイ

#### GitHubリポジトリの構造によって異なります

#### パターンA: リポジトリ全体を使う場合
```bash
cd /home/user/webapp
git init  # webappディレクトリ全体をリポジトリに
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/webapp.git
git push -u origin main
```

**Vercel設定**:
- Root Directory: `cost-management-app` ← **重要！これを指定**
- Framework Preset: Vite
- Build Command: `npm run build`
- Output Directory: `dist`

#### パターンB: cost-management-appだけをリポジトリに（推奨）
```bash
cd /home/user/webapp/cost-management-app
# このディレクトリは既にgit管理されている場合
git remote add origin https://github.com/yourusername/cost-management-app.git
git push -u origin main
```

**Vercel設定**:
- Root Directory: `.` または空欄（デフォルト）
- Framework Preset: Vite
- Build Command: `npm run build`
- Output Directory: `dist`

---

### 方法3: Vercel Dashboard から手動デプロイ

#### オプションA: プロジェクトフォルダだけをアップロード（推奨）
```bash
cd /home/user/webapp
tar -czf cost-management-app.tar.gz cost-management-app/
```

Vercel Dashboard:
- Root Directory: `.` または空欄

#### オプションB: webappフォルダ全体をアップロード
```bash
cd /home/user/webapp
tar -czf webapp.tar.gz .
```

Vercel Dashboard:
- Root Directory: `cost-management-app` ← **必須！**

---

## ⚙️ Vercel Dashboard での Root Directory 設定手順

### GitHub連携の場合

1. https://vercel.com にアクセス
2. 「New Project」をクリック
3. GitHubリポジトリを選択
4. **「Root Directory」セクションで設定**:
   ```
   Root Directory: cost-management-app
   ```
   または、リポジトリがcost-management-appのみの場合は空欄

5. 「Framework Preset」で **Vite** を選択（自動検出される）
6. 「Build Command」: `npm run build`（自動設定）
7. 「Output Directory」: `dist`（自動設定）

---

## 🎯 現在のプロジェクト状態の推奨設定

あなたのケースでは、**`cost-management-app` ディレクトリに既にgitリポジトリが存在**します。

### 推奨デプロイ方法

```bash
cd /home/user/webapp/cost-management-app

# Vercel CLI でデプロイ（最も簡単）
npx vercel login
npx vercel --prod
```

**この方法なら Root Directory の設定は不要です！**

---

## 📋 チェックリスト

デプロイ前に確認:

- [ ] プロジェクトディレクトリ（`cost-management-app`）に `package.json` がある
- [ ] プロジェクトディレクトリに `vite.config.ts` がある  
- [ ] プロジェクトディレクトリに `vercel.json` がある
- [ ] `npm run build` が成功する

```bash
# 確認コマンド
cd /home/user/webapp/cost-management-app
ls -la package.json vite.config.ts vercel.json
npm run build
```

---

## 🔧 トラブルシューティング

### エラー: "No package.json found"

**原因**: Root Directory が間違っている

**解決方法**:
- Vercel Dashboard → Project Settings → General
- Root Directory を `cost-management-app` に変更

### エラー: "Build failed"

**原因**: Root Directory内でビルドコマンドが実行できない

**確認**:
```bash
cd /home/user/webapp/cost-management-app
npm install
npm run build
```

---

## ✅ 推奨デプロイフロー

### 最もシンプルな方法（推奨）

```bash
# 1. プロジェクトディレクトリに移動
cd /home/user/webapp/cost-management-app

# 2. Vercel CLI でデプロイ
npx vercel login

# 3. プレビューデプロイ
npx vercel

# 4. 本番デプロイ
npx vercel --prod
```

**Root Directory の設定は一切不要です！**

---

## 🌐 まとめ

| デプロイ方法 | Root Directory 設定 |
|-------------|-------------------|
| **Vercel CLI** | **不要**（自動的に現在のディレクトリ） |
| **GitHub（リポジトリ全体）** | `cost-management-app` を指定 |
| **GitHub（プロジェクトのみ）** | `.` または空欄 |
| **手動アップロード（プロジェクトのみ）** | `.` または空欄 |
| **手動アップロード（webappフォルダ全体）** | `cost-management-app` を指定 |

---

## 🎉 今すぐデプロイ！

```bash
cd /home/user/webapp/cost-management-app
npx vercel login
npx vercel --prod
```

**Root Directory の心配は不要です！** 🚀

