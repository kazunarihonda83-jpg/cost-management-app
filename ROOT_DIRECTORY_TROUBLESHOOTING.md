# 🔧 Root Directory 設定トラブルシューティング

## 🎯 問題: Root Directoryに反映されない

---

## 📋 状況確認

### あなたのプロジェクト構造
```
/home/user/webapp/
├── business-plan-generator/
└── cost-management-app/
    ├── package.json
    ├── vite.config.ts
    ├── src/
    └── vercel.json
```

### 質問
どの方法でデプロイしようとしていますか？

1. **Vercel CLI** (`npx vercel`)
2. **GitHub連携** (Vercel Dashboard)
3. **手動アップロード**

---

## 🚀 解決方法 A: Vercel CLI を使う（最も簡単）

### Root Directory の設定は不要です！

```bash
# 正しいディレクトリに移動
cd /home/user/webapp/cost-management-app

# 現在のディレクトリを確認
pwd
# 出力: /home/user/webapp/cost-management-app

# デプロイ
npx vercel login
npx vercel --prod
```

### 質問への回答
```
? In which directory is your code located? (./)
→ そのまま Enter を押す
```

**この方法なら Root Directory の設定は一切不要です！**

---

## 🌐 解決方法 B: Vercel Dashboard（GitHub連携）の場合

### シナリオ1: リポジトリ全体 (webapp) をプッシュした場合

#### GitHubリポジトリ構造
```
webapp/  (リポジトリルート)
├── business-plan-generator/
└── cost-management-app/  ← これをデプロイしたい
    ├── package.json
    └── vite.config.ts
```

#### Vercel Dashboard 設定手順

1. **https://vercel.com にアクセス**

2. **New Project をクリック**

3. **GitHubリポジトリを選択**

4. **「Configure Project」画面で設定**

```
┌─────────────────────────────────────────────┐
│ Configure Project                           │
├─────────────────────────────────────────────┤
│                                             │
│ Framework Preset                            │
│ ┌─────────────────────────────────────────┐ │
│ │ Other                            ▼      │ │ ← まず「Other」を選択
│ └─────────────────────────────────────────┘ │
│                                             │
│ Root Directory                   [Edit]    │ ← ここをクリック
│ ┌─────────────────────────────────────────┐ │
│ │ cost-management-app                     │ │ ← これを入力
│ └─────────────────────────────────────────┘ │
│                                             │
│ Build and Output Settings                  │
│                                             │
│ Framework Preset                            │
│ ┌─────────────────────────────────────────┐ │
│ │ Vite                             ▼      │ │ ← これを選択
│ └─────────────────────────────────────────┘ │
│                                             │
│ Build Command                               │
│ ┌─────────────────────────────────────────┐ │
│ │ npm run build                           │ │
│ └─────────────────────────────────────────┘ │
│                                             │
│ Output Directory                            │
│ ┌─────────────────────────────────────────┐ │
│ │ dist                                    │ │
│ └─────────────────────────────────────────┘ │
│                                             │
│ Install Command                             │
│ ┌─────────────────────────────────────────┐ │
│ │ npm install                             │ │
│ └─────────────────────────────────────────┘ │
│                                             │
│              [Deploy]                       │
└─────────────────────────────────────────────┘
```

5. **Root Directory を設定**
   - 「Root Directory」の横の **[Edit]** をクリック
   - `cost-management-app` と入力
   - ✅ チェックマークをクリックして確定

6. **Framework Preset を設定**
   - `Vite` を選択

7. **Deploy をクリック**

---

### シナリオ2: cost-management-app だけをリポジトリにした場合（推奨）

#### GitHubリポジトリ構造
```
cost-management-app/  (リポジトリルート)
├── package.json
├── vite.config.ts
└── src/
```

#### Git設定
```bash
cd /home/user/webapp/cost-management-app

# リモートリポジトリを確認
git remote -v

# もし何も表示されない場合、GitHubでリポジトリを作成して:
git remote add origin https://github.com/yourname/cost-management-app.git
git branch -M main
git push -u origin main
```

#### Vercel Dashboard 設定
```
Root Directory: ./  または空欄
Framework Preset: Vite
```

**この方が簡単です！**

---

## 🔧 解決方法 C: 既にデプロイ済みの場合

### Vercel Dashboard で Root Directory を変更

1. **https://vercel.com/dashboard にアクセス**

2. **プロジェクトを選択**

3. **Settings タブをクリック**

4. **General セクション**

5. **Root Directory を編集**
   ```
   Root Directory: cost-management-app
   ```

6. **Save をクリック**

7. **Deployments タブに戻る**

8. **Redeploy をクリック**

---

## 📝 デプロイ失敗時のチェックリスト

### エラー: "No package.json found"

**原因**: Root Directory が間違っている

**確認事項**:
```bash
# GitHubリポジトリのどこに package.json があるか確認
# 例: リポジトリルートから見て
webapp/cost-management-app/package.json

# なら Root Directory は:
cost-management-app
```

### エラー: "Build Command failed"

**原因**: Root Directory は正しいが、他の設定が間違っている

**正しい設定**:
- Framework Preset: `Vite`
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`

---

## ✅ 推奨解決策（最も確実）

### オプション1: Vercel CLI を使う（最も簡単）

```bash
cd /home/user/webapp/cost-management-app
npx vercel --prod
```

**Root Directory の設定不要！**

---

### オプション2: cost-management-app だけを新しいGitHubリポジトリに

```bash
# 1. GitHubで新しいリポジトリ作成
# 例: https://github.com/yourname/cost-management-app

# 2. プロジェクトディレクトリに移動
cd /home/user/webapp/cost-management-app

# 3. リモートを追加（既存のリモートがある場合はスキップ）
git remote add origin https://github.com/yourname/cost-management-app.git

# 4. プッシュ
git branch -M main
git push -u origin main

# 5. Vercel でインポート
# Root Directory: ./ または空欄
```

---

### オプション3: モノレポとして管理（上級）

```bash
# 1. webappフォルダ全体をリポジトリに
cd /home/user/webapp
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourname/webapp-monorepo.git
git push -u origin main

# 2. Vercel Dashboard で
# Root Directory: cost-management-app
```

---

## 🎯 今すぐ試すべき方法

### 最も簡単な方法（5分で完了）

```bash
cd /home/user/webapp/cost-management-app
npx vercel login
npx vercel --prod
```

**全ての質問で Enter を押すだけ！**

デプロイ完了後のURL:
```
https://cost-management-app-xxxxx.vercel.app
```

---

## 💡 まだ Root Directory が反映されない場合

### 詳細情報を教えてください

1. **どの方法でデプロイしていますか？**
   - [ ] Vercel CLI
   - [ ] GitHub連携
   - [ ] 手動アップロード

2. **GitHubリポジトリの構造は？**
   ```
   リポジトリ名: _____________
   
   構造:
   [ ] webapp/ 全体がリポジトリ
   [ ] cost-management-app/ だけがリポジトリ
   ```

3. **エラーメッセージは？**
   ```
   エラー内容: _____________
   ```

---

## 📞 サポート

この情報を元に、具体的な状況を教えてください。
最適な解決方法をご案内します！

