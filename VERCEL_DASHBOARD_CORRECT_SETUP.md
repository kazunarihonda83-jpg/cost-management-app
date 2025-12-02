# ✅ Vercel Dashboard での正しい Root Directory 設定方法

## 🎯 重要: Root Directory の正しい設定手順

---

## 📋 前提確認

### あなたのGitHubリポジトリ構造を確認してください

```bash
cd /home/user/webapp/cost-management-app
git remote -v
```

**出力例**:
```
origin  https://github.com/yourname/リポジトリ名.git (fetch)
origin  https://github.com/yourname/リポジトリ名.git (push)
```

---

## 🌐 Vercel Dashboard での正しい設定方法

### ステップ1: Import Project 画面

1. **https://vercel.com にログイン**

2. **「Add New」→「Project」をクリック**

3. **「Import Git Repository」でGitHubリポジトリを選択**

4. **「Import」をクリック**

---

### ステップ2: Configure Project 画面（重要！）

この画面で Root Directory を設定します。

```
┌─────────────────────────────────────────────┐
│ Configure Project                           │
├─────────────────────────────────────────────┤
│                                             │
│ Project Name                                │
│ cost-management-app                         │
│                                             │
│ Framework Preset                            │
│ Vite                                  ▼     │
│                                             │
│ Root Directory (optional)      [Edit] ✏️    │ ← ここをクリック
│ ./                                          │
│                                             │
└─────────────────────────────────────────────┘
```

---

### ステップ3: Root Directory の編集

#### [Edit] をクリックすると展開されます

```
┌─────────────────────────────────────────────┐
│ Root Directory                              │
├─────────────────────────────────────────────┤
│                                             │
│ The directory within your project, in case │
│ your project is not located in the root.   │
│                                             │
│ 📁 Include source files outside of the     │
│    Root Directory in the Build Step        │
│                                             │
│ ┌─────────────────────────────────────────┐ │
│ │                                         │ │ ← ここに入力
│ │ cost-management-app                     │ │
│ │                                         │ │
│ └─────────────────────────────────────────┘ │
│                                             │
│         [Cancel]          [Save]            │
│                                             │
└─────────────────────────────────────────────┘
```

**入力する値**:
- リポジトリ全体を push した場合: `cost-management-app`
- cost-management-app だけを push した場合: 空欄のまま

**[Save] をクリック**

---

### ステップ4: Build and Output Settings

Root Directory を設定後、以下が自動で設定されます:

```
Build Command:        npm run build
Output Directory:     dist
Install Command:      npm install
Development Command:  npm run dev
```

**そのまま「Deploy」をクリック**

---

## 🔧 Root Directory が入力できない場合の対処法

### 対処法1: GitHubリポジトリを確認

```bash
cd /home/user/webapp/cost-management-app
git remote -v
```

**リポジトリがない場合**:
```bash
# 新しいGitHubリポジトリを作成後
git remote add origin https://github.com/yourname/cost-management-app.git
git branch -M main
git push -u origin main
```

---

### 対処法2: リポジトリ構造を確認

#### パターンA: cost-management-app だけをリポジトリにした場合

**GitHubリポジトリ構造**:
```
リポジトリルート/
├── package.json        ← ルートにある
├── vite.config.ts
├── src/
└── vercel.json
```

**Root Directory の設定**:
```
空欄のまま（または ./）
```

**これが最も簡単です！推奨！**

---

#### パターンB: webapp フォルダ全体をリポジトリにした場合

**GitHubリポジトリ構造**:
```
リポジトリルート/
├── business-plan-generator/
└── cost-management-app/    ← これをデプロイ
    ├── package.json
    └── vite.config.ts
```

**Root Directory の設定**:
```
cost-management-app
```

---

## ✅ 推奨: 正しいGitリポジトリ設定

### 最も確実な方法

```bash
# 1. cost-management-app ディレクトリに移動
cd /home/user/webapp/cost-management-app

# 2. 現在のリモートを確認
git remote -v

# 3a. リモートがない場合 → 新しく追加
# GitHubで新しいリポジトリを作成: cost-management-app
git remote add origin https://github.com/yourname/cost-management-app.git
git branch -M main
git push -u origin main

# 3b. リモートがある場合 → そのまま push
git push

# 4. Vercel Dashboard で Import
# Root Directory: 空欄のまま
# Framework Preset: Vite
# Deploy をクリック
```

---

## 🚨 よくある間違い

### ❌ 間違い1: webapp フォルダ全体を一つのリポジトリに

```bash
cd /home/user/webapp  # ← これは避ける
git init
git add .
```

**問題点**: 
- 2つのプロジェクトが混在
- Root Directory の設定が必要
- 複雑になる

---

### ✅ 正解: cost-management-app だけをリポジトリに

```bash
cd /home/user/webapp/cost-management-app  # ← これが正解
git remote add origin https://github.com/yourname/cost-management-app.git
git push -u origin main
```

**メリット**:
- Root Directory の設定不要
- シンプル
- デプロイが確実

---

## 📝 Vercel Dashboard での設定値まとめ

### あなたのプロジェクトの正しい設定

| 項目 | 値 |
|------|-----|
| **Project Name** | cost-management-app |
| **Framework Preset** | Vite |
| **Root Directory** | 空欄（または ./） |
| **Build Command** | npm run build |
| **Output Directory** | dist |
| **Install Command** | npm install |

---

## 🎯 今すぐ実行すべき手順

### ステップ1: GitHubリポジトリの準備

```bash
cd /home/user/webapp/cost-management-app
git remote -v
```

**何も表示されない場合**:
```bash
# GitHubで新しいリポジトリ「cost-management-app」を作成

git remote add origin https://github.com/yourname/cost-management-app.git
git branch -M main
git push -u origin main
```

**既にリモートがある場合**:
```bash
git push
```

---

### ステップ2: Vercel でインポート

1. **https://vercel.com/new にアクセス**

2. **GitHubリポジトリ「cost-management-app」を選択**

3. **Import をクリック**

4. **Configure Project 画面**:
   - Project Name: cost-management-app
   - Framework Preset: Vite（自動検出）
   - Root Directory: **空欄のまま**
   - Build Command: npm run build（自動設定）
   - Output Directory: dist（自動設定）

5. **Deploy をクリック**

---

## 🔄 既にデプロイ済みで失敗している場合

### プロジェクトを削除して再デプロイ

1. **Vercel Dashboard → Settings → General**

2. **一番下の「Delete Project」**

3. **プロジェクト名を入力して削除**

4. **上記の手順で再度デプロイ**

---

## 💡 まとめ

### Root Directory が入力できない・反映されない原因

**原因**: GitHubリポジトリの構造が想定と違う

**解決策**: 
1. **cost-management-app だけを独立したGitHubリポジトリにする**
2. **Root Directory は空欄のまま**
3. **Vercel Dashboard でインポート**

これが最も確実で簡単な方法です！

---

## 📞 次のステップ

現在のGitHubリポジトリの状態を教えてください：

```bash
cd /home/user/webapp/cost-management-app
git remote -v
```

この出力結果に基づいて、具体的な手順をご案内します。

