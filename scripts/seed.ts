import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Seed initial ratings
  await prisma.ratings.upsert({
    where: { platform: 'yandex' },
    update: {},
    create: {
      id: 'yandex',
      platform: 'yandex',
      rating: 5.0,
      reviewCount: 328,
    },
  })

  await prisma.ratings.upsert({
    where: { platform: '2gis' },
    update: {},
    create: {
      id: '2gis',
      platform: '2gis',
      rating: 4.9,
      reviewCount: 168,
    },
  })

  console.log('✅ Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
