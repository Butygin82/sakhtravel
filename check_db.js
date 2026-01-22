const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const ratings = await prisma.rating.findMany();
  console.log('Current ratings in database:');
  console.log(JSON.stringify(ratings, null, 2));
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
