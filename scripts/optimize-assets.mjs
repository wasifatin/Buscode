import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ARTIFACT_DIR = 'C:/Users/USER/.gemini/antigravity/brain/ea4498d3-81be-4bc2-91eb-66e065e59e3b';
const OUT_DIR = path.resolve('src/assets/images');

const ASSETS = [
  {
    src: 'hero_arrival_1795934395287.jpg',
    out: 'hero-arrival.webp',
    width: 1440,
    quality: 82,
  },
  {
    src: 'alien_guide_v2_1795934410260.jpg',
    out: 'alien-guide.webp',
    width: 640,
    quality: 85,
  },
  {
    src: 'dhaka_bus_stop_1795934395712.jpg',
    out: 'dhaka-bus-stop.webp',
    width: 1280,
    quality: 82,
  },
  {
    src: 'bus_interior_1795934398626.jpg',
    out: 'bus-interior.webp',
    width: 1280,
    quality: 82,
  },
  {
    src: 'cultural_center_1795934401267.jpg',
    out: 'cultural-center.webp',
    width: 1280,
    quality: 82,
  },
];

async function run() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  for (const item of ASSETS) {
    const inputPath = path.join(ARTIFACT_DIR, item.src);
    const outputPath = path.join(OUT_DIR, item.out);
    await sharp(inputPath)
      .resize({ width: item.width, withoutEnlargement: true })
      .webp({ quality: item.quality })
      .toFile(outputPath);
    const stat = await fs.stat(outputPath);
    console.log(`Optimized ${item.out}: ${(stat.size / 1024).toFixed(1)} KB`);
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
