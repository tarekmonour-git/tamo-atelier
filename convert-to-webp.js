import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const assetDirs = [
  './public/assets/products',
  './public/assets/hero',
  './public/assets/brand'
];

async function convertDir(dir) {
  const files = fs.readdirSync(dir);
  let totalOriginalSize = 0;
  let totalWebpSize = 0;

  for (const file of files) {
    if (file.match(/\.(jpg|jpeg|png)$/i)) {
      const filePath = path.join(dir, file);
      const fileName = path.parse(file).name;
      const outputPath = path.join(dir, `${fileName}.webp`);

      const stats = fs.statSync(filePath);
      totalOriginalSize += stats.size;

      try {
        await sharp(filePath)
          .webp({ quality: 82 })
          .toFile(outputPath);

        const webpStats = fs.statSync(outputPath);
        totalWebpSize += webpStats.size;
        console.log(`Converted: ${file} (${(stats.size / 1024).toFixed(2)}KB -> ${(webpStats.size / 1024).toFixed(2)}KB)`);
      } catch (err) {
        console.error(`Error converting ${file}:`, err);
      }
    }
  }
  return { totalOriginalSize, totalWebpSize };
}

async function run() {
  let grandOriginal = 0;
  let grandWebp = 0;

  for (const dir of assetDirs) {
    if (fs.existsSync(dir)) {
      console.log(`\nProcessing ${dir}...`);
      const { totalOriginalSize, totalWebpSize } = await convertDir(dir);
      grandOriginal += totalOriginalSize;
      grandWebp += totalWebpSize;
    }
  }

  console.log(`\n--- SUMMARY ---`);
  console.log(`Original Total: ${(grandOriginal / 1024 / 1024).toFixed(2)} MB`);
  console.log(`WebP Total: ${(grandWebp / 1024 / 1024).toFixed(2)} MB`);
  console.log(`Reduction: ${((1 - grandWebp / grandOriginal) * 100).toFixed(2)}%`);
}

run();
