const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'src/app/console');

const replacements = [
  { from: /bg-ink-950/g, to: 'bg-white shadow-soft' },
  { from: /bg-ink-900\/50/g, to: 'bg-white shadow-sm' },
  { from: /bg-ink-900/g, to: 'bg-white shadow-sm' },
  { from: /border-ink-800/g, to: 'border-black/5' },
  { from: /text-white/g, to: 'text-ink-900' },
  { from: /text-ink-300/g, to: 'text-ink-700' },
  { from: /text-ink-400/g, to: 'text-ink-500' },
  { from: /hover:bg-white\/5/g, to: 'hover:bg-black/5' },
  { from: /hover:text-white/g, to: 'hover:text-ink-900' },
  { from: /bg-white\/5/g, to: 'bg-black/5' },
  
  // Specific Recharts coloring fixes
  { from: /stroke="#ffffff10"/g, to: 'stroke="#0000000a"' },
  { from: /stroke="#ffffff40"/g, to: 'stroke="#00000040"' },
  { from: /itemStyle={{ color: '#fff' }}/g, to: "itemStyle={{ color: '#0b0b0c' }}" },
  { from: /backgroundColor: '#0a0a0a', borderColor: '#333'/g, to: "backgroundColor: '#ffffff', borderColor: '#e5e5e9', boxShadow: '0 8px 24px -8px rgba(0,0,0,.12)'" },
];

function processDirectory(directory) {
  const files = fs.readdirSync(directory);
  for (const file of files) {
    const fullPath = path.join(directory, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      processDirectory(fullPath);
    } else if (file.endsWith('.tsx') || file.endsWith('.ts')) {
      if (file === 'layout.tsx') continue; // layout already done manually

      let content = fs.readFileSync(fullPath, 'utf8');
      for (const { from, to } of replacements) {
        content = content.replace(from, to);
      }
      fs.writeFileSync(fullPath, content, 'utf8');
      console.log(`Updated ${fullPath}`);
    }
  }
}

processDirectory(dir);
console.log('Done!');
