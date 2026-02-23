import fs from 'fs';
import path from 'path';

const SRC_DIR = './';
const BOLD_NAVY = 'brand-navy';
const GOLD = 'brand-gold';
const WHITE = 'brand-white';

const replaceInFile = (filePath) => {
    let content = fs.readFileSync(filePath, 'utf8');
    let changed = false;
    
    if (content.includes('rich-burgundy')) {
        content = content.replace(/rich-burgundy/g, BOLD_NAVY);
        changed = true;
    }
    if (content.includes('warm-cream')) {
        content = content.replace(/warm-cream/g, WHITE);
        changed = true;
    }
    if (content.includes('slate-gray')) {
        content = content.replace(/slate-gray/g, GOLD);
        changed = true;
    }
    
    // Also fix the fill="#7B011E"
    if (content.includes('#7B011E')) {
        content = content.replace(/#7B011E/g, '#182845');
        changed = true;
    }

    if (changed) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Updated ${filePath}`);
    }
};

const walkSync = (dir) => {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const filePath = path.join(dir, file);
        if (fs.statSync(filePath).isDirectory()) {
            if (file === 'node_modules' || file === '.next' || file === '.git' || file === 'dist') continue;
            walkSync(filePath);
        } else {
            if (filePath.endsWith('.tsx') || filePath.endsWith('.ts') || filePath.endsWith('.html') || filePath.endsWith('.css') || filePath.endsWith('.md')) {
                replaceInFile(filePath);
            }
        }
    }
};

walkSync(SRC_DIR);
console.log('Done replacing colors.');
