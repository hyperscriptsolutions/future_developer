import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const GENERATED_DIR = path.join(ROOT, 'assets', 'generated');
const ORIGINAL_DIR = path.join(ROOT, 'assets', 'photos-original');
const OUT_HERO = path.join(ROOT, 'public', 'images', 'hero');
const OUT_GALLERY = path.join(ROOT, 'public', 'images', 'gallery');

const MAX_BYTES = 250 * 1024; // 250 KB hard cap per image

async function ensureDir(dir) {
  await fs.mkdir(dir, { recursive: true });
}

/**
 * Encode image buffer trying descending quality until <= MAX_BYTES.
 */
async function writeUnderLimit(pipelineFactory, format, outPath) {
  const qualities = format === 'avif' ? [56, 48, 40, 34] : [80, 72, 64, 54];
  for (const quality of qualities) {
    const buf = await pipelineFactory()[format]({ quality, effort: format === 'avif' ? 4 : undefined }).toBuffer();
    if (buf.length <= MAX_BYTES || quality === qualities[qualities.length - 1]) {
      await fs.writeFile(outPath, buf);
      return buf.length;
    }
  }
  return 0;
}

async function processHeroSlide(baseDir, filename, baseName, position = 'right') {
  const inputPath = path.join(baseDir, filename);
  const widths = [640, 1280, 1920];
  const results = [];

  for (const w of widths) {
    const h = Math.round((w * 9) / 16);
    for (const fmt of ['avif', 'webp', 'jpeg']) {
      const ext = fmt === 'jpeg' ? 'jpg' : fmt;
      const outPath = path.join(OUT_HERO, `${baseName}-${w}.${ext}`);
      const size = await writeUnderLimit(
        () =>
          sharp(inputPath)
            .resize(w, h, { fit: 'cover', position }),
        fmt,
        outPath
      );
      results.push({ file: path.basename(outPath), bytes: size });
    }
  }

  // Mobile 4:5 portrait crop (800x1000) biased to the right half where subject sits
  const meta = await sharp(inputPath).metadata();
  const srcW = meta.width || 1408;
  const srcH = meta.height || 768;
  // Crop a 4:5 region from the right half (keeping subject clear)
  const cropW = Math.min(srcW, Math.round(srcH * 0.8));
  const left = Math.max(0, srcW - cropW - Math.round(srcW * 0.04));

  for (const fmt of ['avif', 'webp', 'jpeg']) {
    const ext = fmt === 'jpeg' ? 'jpg' : fmt;
    const outPath = path.join(OUT_HERO, `${baseName}-mobile.${ext}`);
    const size = await writeUnderLimit(
      () =>
        sharp(inputPath)
          .extract({ left, top: 0, width: cropW, height: srcH })
          .resize(800, 1000, { fit: 'cover', position: 'center' }),
      fmt,
      outPath
    );
    results.push({ file: path.basename(outPath), bytes: size });
  }

  return results;
}

async function processGalleryPhoto(filename, baseName) {
  const inputPath = path.join(ORIGINAL_DIR, filename);
  const widths = [640, 1280];
  const results = [];
  const meta = await sharp(inputPath).metadata();

  for (const w of widths) {
    const targetW = Math.min(w, meta.width || w);
    for (const fmt of ['avif', 'webp', 'jpeg']) {
      const ext = fmt === 'jpeg' ? 'jpg' : fmt;
      const outPath = path.join(OUT_GALLERY, `${baseName}-${w}.${ext}`);
      const size = await writeUnderLimit(
        () => sharp(inputPath).resize(targetW, null, { withoutEnlargement: false }),
        fmt,
        outPath
      );
      results.push({ file: path.basename(outPath), bytes: size });
    }
  }
  return results;
}

async function main() {
  await ensureDir(OUT_HERO);
  await ensureDir(OUT_GALLERY);

  const heroMap = [
    [ORIGINAL_DIR, 'hero-journey-banner.jpg', 'hero-journey-banner', 'center'],
    [GENERATED_DIR, 'hero-1-jee-neet.jpg', 'hero-1-jee-neet', 'right'],
    [GENERATED_DIR, 'hero-2-neet-bio.jpg', 'hero-2-neet-bio', 'right'],
    [GENERATED_DIR, 'hero-3-sainik-rimc.jpg', 'hero-3-sainik-rimc', 'right'],
    [GENERATED_DIR, 'hero-4-nda-defence.jpg', 'hero-4-nda-defence', 'right'],
    [GENERATED_DIR, 'hero-5-super30.jpg', 'hero-5-super30', 'right'],
  ];

  const allStats = [];
  for (const [dir, src, base, pos] of heroMap) {
    const stats = await processHeroSlide(dir, src, base, pos);
    allStats.push(...stats);
  }

  for (let i = 1; i <= 7; i++) {
    const stats = await processGalleryPhoto(`r${i}.jpg`, `rtse-2019-${i}`);
    allStats.push(...stats);
  }

  const over = allStats.filter((s) => s.bytes > MAX_BYTES);
  console.log(`Processed ${allStats.length} optimized image variants.`);
  if (over.length > 0) {
    console.error('WARNING: Images over 250KB:', over);
    process.exitCode = 1;
  } else {
    const maxBytes = Math.max(...allStats.map((s) => s.bytes));
    console.log(`All images under 250KB! Largest file: ${(maxBytes / 1024).toFixed(1)} KB`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
