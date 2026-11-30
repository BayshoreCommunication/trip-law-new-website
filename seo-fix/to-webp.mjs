import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const files = process.argv.slice(2);
for (const f of files) {
  const out = f.replace(/\.(png|jpe?g)$/i, '.webp');
  const meta = await sharp(f, { animated: false })
    .webp({ quality: 78, effort: 5 })
    .toFile(out);
  const before = fs.statSync(f).size;
  console.log(`${path.basename(f)}: ${(before/1024).toFixed(0)}KB -> ${path.basename(out)}: ${(meta.size/1024).toFixed(0)}KB (${meta.width}x${meta.height})`);
}
