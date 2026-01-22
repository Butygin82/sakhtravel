const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  // Update 2GIS rating
  const result = await prisma.ratings.update({
    where: { platform: '2gis' },
    data: {
      rating: 5.0,
      reviewCount: 170,
      lastUpdated: new Date()
    }
  });
  
  console.log('Updated 2GIS rating:', JSON.stringify(result, null, 2));
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
