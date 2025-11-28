#!/usr/bin/env python3
import re

# Read the file
with open('src/App.tsx', 'r', encoding='utf-8') as f:
    content = f.read()

# Remove inline styles and convert to Tailwind classes
conversions = [
    # Dashboard title
    (r'<h2 style=\{\{ fontSize: \'2rem\', fontWeight: \'bold\', marginBottom: \'1\.5rem\', color: \'#1e293b\' \}\}>', 
     '<h2 className="text-2xl font-bold mb-6 text-gray-900">'),
    
    # Grid containers
    (r'style=\{\{ display: \'grid\', gridTemplateColumns: \'repeat\(auto-fit, minmin\(280px, 1fr\)\)\', gap: \'1\.5rem\', marginBottom: \'2rem\' \}\}',
     'className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"'),
    
    # KPI Cards - convert gradients to simple colors
    (r'<div style=\{\{ \s*background: \'linear-gradient\(135deg, #667eea 0%, #764ba2 100%\)\',\s*padding: \'2rem\',\s*borderRadius: \'1rem\',\s*boxShadow: \'0 10px 15px -3px rgba\(0, 0, 0, 0\.1\)\',\s*color: \'white\'\s*\}\}>',
     '<div className="bg-primary text-white p-8 rounded-xl shadow-card">'),
    
    (r'<div style=\{\{ \s*background: \'linear-gradient\(135deg, #f093fb 0%, #f5576c 100%\)\',\s*padding: \'2rem\',\s*borderRadius: \'1rem\',\s*boxShadow: \'0 10px 15px -3px rgba\(0, 0, 0, 0\.1\)\',\s*color: \'white\'\s*\}\}>',
     '<div className="bg-secondary text-white p-8 rounded-xl shadow-card">'),
    
    (r'<div style=\{\{ \s*background: \'linear-gradient\(135deg, #4facfe 0%, #00f2fe 100%\)\',\s*padding: \'2rem\',\s*borderRadius: \'1rem\',\s*boxShadow: \'0 10px 15px -3px rgba\(0, 0, 0, 0\.1\)\',\s*color: \'white\'\s*\}\}>',
     '<div className="bg-accent-indigo text-white p-8 rounded-xl shadow-card">'),
    
    (r'<div style=\{\{ \s*background: \'linear-gradient\(135deg, #fa709a 0%, #fee140 100%\)\',\s*padding: \'2rem\',\s*borderRadius: \'1rem\',\s*boxShadow: \'0 10px 15px -3px rgba\(0, 0, 0, 0\.1\)\',\s*color: \'white\'\s*\}\}>',
     '<div className="bg-accent-amber text-white p-8 rounded-xl shadow-card">'),
    
    # Small text in cards
    (r'<div style=\{\{ fontSize: \'0\.875rem\', opacity: 0\.9, marginBottom: \'0\.5rem\' \}\}>',
     '<div className="text-sm opacity-90 mb-2">'),
    
    # Large numbers in cards
    (r'<div style=\{\{ fontSize: \'2\.5rem\', fontWeight: \'bold\' \}\}>',
     '<div className="text-4xl font-bold">'),
    
    # White cards
    (r'<div style=\{\{ backgroundColor: \'white\', padding: \'2rem\', borderRadius: \'1rem\', boxShadow: \'0 4px 6px -1px rgba\(0, 0, 0, 0\.1\)\' \}\}>',
     '<div className="card">'),
    
    # Card headers
    (r'<h3 style=\{\{ fontSize: \'1\.25rem\', fontWeight: \'700\', marginBottom: \'1\.5rem\', color: \'#1e293b\' \}\}>',
     '<h3 className="text-xl font-bold mb-6 text-gray-900">'),
    
    # Buttons
    (r'style=\{\{\s*padding: \'0\.5rem 1rem\',\s*backgroundColor: \'#dc2626\',\s*color: \'white\',\s*border: \'none\',\s*borderRadius: \'0\.5rem\',\s*cursor: \'pointer\',\s*fontSize: \'0\.875rem\',\s*fontWeight: \'600\'\s*\}\}',
     'className="btn-danger text-sm"'),
    
    (r'style=\{\{\s*padding: \'0\.75rem 1\.5rem\',\s*backgroundColor: \'#3b82f6\',\s*color: \'white\',\s*border: \'none\',\s*borderRadius: \'0\.5rem\',\s*cursor: \'pointer\',\s*fontWeight: \'600\'\s*\}\}',
     'className="btn-primary"'),
    
    (r'style=\{\{\s*padding: \'0\.75rem 1\.5rem\',\s*backgroundColor: \'#10b981\',\s*color: \'white\',\s*border: \'none\',\s*borderRadius: \'0\.5rem\',\s*cursor: \'pointer\',\s*fontWeight: \'600\'\s*\}\}',
     'className="btn-secondary"'),
]

# Apply conversions
for pattern, replacement in conversions:
    content = re.sub(pattern, replacement, content, flags=re.MULTILINE | re.DOTALL)

# Write back
with open('src/App.tsx', 'w', encoding='utf-8') as f:
    f.write(content)

print("Conversion completed!")
