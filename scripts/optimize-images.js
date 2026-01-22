const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, '../public');

// Directories to optimize
const dirsToOptimize = [
  'travel-styles',
  'hero-fullscreen',
  'gallery',
  'blog',
  'hero-slides',
  'experts',
  'season-offers'
];

// File to optimize individually
const filesToOptimize = [
  'logo.png',
  'team-photo.jpg'
];

async function optimizeImage(inputPath, outputPath, options = {}) {
  try {
    const { width, quality = 85 } = options;
    
    let pipeline = sharp(inputPath);
    
    if (width) {
      pipeline = pipeline.resize(width, null, {
        withoutEnlargement: true,
        fit: 'inside'
      });
    }
    
    // Convert to WebP
    await pipeline
      .webp({ quality })
      .toFile(outputPath);
    
    const inputSize = fs.statSync(inputPath).size;
    const outputSize = fs.statSync(outputPath).size;
    const savings = ((inputSize - outputSize) / inputSize * 100).toFixed(1);
    
    console.log(`✓ ${path.basename(inputPath)} → ${path.basename(outputPath)} (${savings}% smaller)`);
  } catch (error) {
    console.error(`✗ Error optimizing ${inputPath}:`, error.message);
  }
}

async function optimizeDirectory(dirName) {
  const dirPath = path.join(publicDir, dirName);
  
  if (!fs.existsSync(dirPath)) {
    console.log(`Skipping ${dirName} (directory not found)`);
    return;
  }
  
  console.log(`\n📁 Optimizing ${dirName}/...`);
  
  const files = fs.readdirSync(dirPath);
  
  for (const file of files) {
    if (!/\.(jpg|jpeg|png)$/i.test(file)) continue;
    
    const inputPath = path.join(dirPath, file);
    const outputPath = path.join(dirPath, file.replace(/\.(jpg|jpeg|png)$/i, '.webp'));
    
    // Skip if WebP already exists and is newer
    if (fs.existsSync(outputPath)) {
      const inputTime = fs.statSync(inputPath).mtime;
      const outputTime = fs.statSync(outputPath).mtime;
      if (outputTime > inputTime) {
        console.log(`⏭ Skipping ${file} (WebP already exists)`);
        continue;
      }
    }
    
    await optimizeImage(inputPath, outputPath, { quality: 85 });
  }
}

async function optimizeSpecificFiles() {
  console.log('\n📄 Optimizing specific files...');
  
  // Optimize logo
  const logoPath = path.join(publicDir, 'logo.png');
  if (fs.existsSync(logoPath)) {
    const logoOutputPath = path.join(publicDir, 'logo.webp');
    await optimizeImage(logoPath, logoOutputPath, { width: 300, quality: 90 });
  }
  
  // Optimize team photo
  const teamPhotoPath = path.join(publicDir, 'team-photo.jpg');
  if (fs.existsSync(teamPhotoPath)) {
    const teamPhotoOutputPath = path.join(publicDir, 'team-photo.webp');
    await optimizeImage(teamPhotoPath, teamPhotoOutputPath, { quality: 85 });
  }
}

async function main() {
  console.log('🚀 Starting image optimization...');
  
  // Optimize directories
  for (const dir of dirsToOptimize) {
    await optimizeDirectory(dir);
  }
  
  // Optimize specific files
  await optimizeSpecificFiles();
  
  console.log('\n✅ Image optimization complete!');
}

main().catch(console.error);
