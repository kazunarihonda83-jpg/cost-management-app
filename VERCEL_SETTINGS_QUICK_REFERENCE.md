# ⚙️ Vercel設定クイックリファレンス

## 🎯 Framework Preset と Root Directory の設定

---

## 📋 Framework Preset

### 設定値
```
Vite
```

### 説明
- あなたのプロジェクトは **Vite** を使用しています
- Vercelが **自動検出** します
- 手動で選択する必要はありません

### 自動検出される理由
プロジェクトに以下のファイルがあるため：
- ✅ `vite.config.ts`
- ✅ `package.json` に `"vite"` 依存関係

### 他の選択肢（参考）
- Next.js
- Create React App
- Vue.js
- Nuxt.js
- SvelteKit
- など

**あなたのプロジェクト → Vite を選択**

---

## 📁 Root Directory

### 設定値
```
./
```
または
```
(空欄)
```

### 説明
- **現在のディレクトリ**がプロジェクトのルートです
- `./` = カレントディレクトリ
- **変更不要**です

### あなたのプロジェクト構造
```
/home/user/webapp/
├── business-plan-generator/
└── cost-management-app/          ← ここでコマンド実行
    ├── package.json              ← ルートディレクトリ
    ├── vite.config.ts
    ├── src/
    ├── dist/
    └── vercel.json
```

### Root Directory の設定が必要なケース

#### ❌ 不要なケース（あなたの場合）
```bash
cd /home/user/webapp/cost-management-app
npx vercel
```
→ Root Directory: `./` (デフォルトのまま)

#### ✅ 必要なケース（モノレポ構造の場合）
```
your-repo/
├── frontend/         ← このディレクトリをデプロイしたい
│   ├── package.json
│   └── vite.config.ts
└── backend/
```

この場合のみ Root Directory: `frontend` を指定

---

## 🚀 Vercel CLI での実際の画面

### コマンド実行
```bash
cd /home/user/webapp/cost-management-app
npx vercel
```

### 表示される内容

```
Vercel CLI 33.0.0
? Set up and deploy "~/cost-management-app"? (Y/n) ▸ Y

? Which scope do you want to deploy to? 
  ❯ Your Name (personal)

? Link to existing project? (y/N) ▸ N

? What's your project's name? (cost-management-app) ▸ cost-management-app

? In which directory is your code located? (./) ▸ ./

Auto-detected Project Settings (Vite):
- Build Command: npm run build
- Output Directory: dist
- Development Command: npm run dev

? Want to override the settings? (y/N) ▸ N
```

**👆 ここで Framework Preset (Vite) と Root Directory (./) が自動設定されます！**

---

## 🌐 Vercel Dashboard（Web UI）でデプロイする場合

### GitHub連携時の設定画面

```
┌─────────────────────────────────────────┐
│ Import Git Repository                   │
├─────────────────────────────────────────┤
│                                         │
│ Configure Project                       │
│                                         │
│ Framework Preset                        │
│ ┌─────────────────────────────────────┐ │
│ │ Vite                          ▼     │ │ ← 自動検出される
│ └─────────────────────────────────────┘ │
│                                         │
│ Root Directory                          │
│ ┌─────────────────────────────────────┐ │
│ │ ./                    [Edit]        │ │ ← デフォルトのまま
│ └─────────────────────────────────────┘ │
│                                         │
│ Build and Output Settings               │
│ Build Command: npm run build           │
│ Output Directory: dist                  │
│ Install Command: npm install            │
│                                         │
│            [Deploy]                     │
└─────────────────────────────────────────┘
```

---

## ✅ あなたのプロジェクトの正しい設定

| 設定項目 | 値 | 変更必要？ |
|---------|-----|----------|
| **Framework Preset** | `Vite` | ❌ 不要（自動検出） |
| **Root Directory** | `./` または空欄 | ❌ 不要（デフォルト） |
| **Build Command** | `npm run build` | ❌ 不要（自動設定） |
| **Output Directory** | `dist` | ❌ 不要（自動設定） |
| **Install Command** | `npm install` | ❌ 不要（自動設定） |

**全て自動で正しく設定されます！**

---

## 🔧 手動設定が必要な特殊ケース

### ケース1: モノレポ（複数プロジェクト）
```
repo/
├── apps/
│   └── web/          ← これをデプロイしたい
│       ├── package.json
│       └── vite.config.ts
└── packages/
```

**設定**:
- Framework Preset: `Vite`
- Root Directory: `apps/web`

### ケース2: サブディレクトリに package.json
```
project/
├── client/           ← これをデプロイしたい
│   ├── package.json
│   └── vite.config.ts
└── server/
```

**設定**:
- Framework Preset: `Vite`
- Root Directory: `client`

### ケース3: あなたのケース（通常）
```
cost-management-app/  ← ここで npx vercel 実行
├── package.json
├── vite.config.ts
└── src/
```

**設定**:
- Framework Preset: `Vite` (自動)
- Root Directory: `./` (自動)

**→ 何も変更不要！**

---

## 📝 実際のデプロイ手順

### Vercel CLI（推奨）

```bash
cd /home/user/webapp/cost-management-app
npx vercel login
npx vercel --prod
```

**質問への回答**:
1. Set up and deploy? → `Y` (Enter)
2. Which scope? → `Personal` (Enter)
3. Link to existing? → `N` (Enter)
4. Project name? → `cost-management-app` (Enter)
5. Directory? → `./` (Enter) ← **Root Directory**
6. Override settings? → `N` (Enter) ← **Framework Preset含む**

**→ Framework Preset と Root Directory は自動設定！**

---

## 💡 よくある質問

### Q1: Framework Preset で何を選べばいい？
**A**: 何も選ばなくてOK！Vercelが自動的に **Vite** を検出します

### Q2: Root Directory は何を入力すればいい？
**A**: `./` のまま Enter を押すだけ（デフォルト値）

### Q3: 間違った設定をした場合は？
**A**: Vercel Dashboard → Settings → General で変更可能

### Q4: vercel.json で設定できる？
**A**: はい！既に設定済みです：

```json
{
  "framework": "vite",
  "buildCommand": "npm run build",
  "outputDirectory": "dist"
}
```

---

## 🎯 まとめ

### Framework Preset
- **値**: `Vite`
- **設定方法**: 自動検出（変更不要）

### Root Directory  
- **値**: `./` または空欄
- **設定方法**: デフォルトのまま（変更不要）

### 結論
**全ての質問で Enter を押すだけでOK！** 🎉

---

## 🚀 今すぐデプロイ

```bash
cd /home/user/webapp/cost-management-app
npx vercel login
npx vercel --prod
```

**全て Enter を押すだけで、正しい設定でデプロイされます！** ✨

