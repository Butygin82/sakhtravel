require('dotenv').config();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function updateRatings() {
  try {
    // Update Yandex
    await prisma.rating.update({
      where: { platform: 'yandex' },
      data: {
        rating: 5.0,
        reviewCount: 329,
        lastUpdated: new Date()
      }
    });
    console.log('✓ Yandex rating updated: 5.0, 329 reviews');
    
    // Update 2GIS
    await prisma.rating.update({
      where: { platform: '2gis' },
      data: {
        rating: 5.0,
        reviewCount: 171,
        lastUpdated: new Date()
      }
    });
    console.log('✓ 2GIS rating updated: 5.0, 171 reviews');
    
    // Verify updates
    const ratings = await prisma.rating.findMany();
    console.log('\nCurrent database state:');
    console.log(JSON.stringify(ratings, null, 2));
    
    await prisma.$disconnect();
    return { success: true, yandex: { rating: 5.0, reviews: 329 }, dgis: { rating: 5.0, reviews: 171 } };
  } catch (error) {
    console.error('Error updating ratings:', error);
    await prisma.$disconnect();
    return { success: false, error: error.message };
  }
}

updateRatings()
  .then(result => {
    console.log('\nResult:', JSON.stringify(result));
    process.exit(result.success ? 0 : 1);
  });
