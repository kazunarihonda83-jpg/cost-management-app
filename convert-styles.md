# スタイル変換ガイド

## 主要な置換パターン

### ヘッダー
- `background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'` → `bg-gradient-to-br from-accent-purple to-accent-indigo`
- `style={{ color: 'white', padding: '1.5rem' }}` → `className="text-white p-6"`

### カード
- `style={{ backgroundColor: 'white', borderRadius: '1rem', padding: '1.5rem', boxShadow: '0 4px 6px ...' }}` → `className="card"`

### ボタン
- Primary: `className="btn-primary"`
- Secondary: `className="btn-secondary"`  
- Danger: `className="btn-danger"`
- Outline: `className="btn-outline"`

### テキスト
- 見出し1: `className="text-3xl font-bold text-gray-900"`
- 見出し2: `className="text-2xl font-bold text-gray-900"`
- 本文: `className="text-base text-gray-700"`
