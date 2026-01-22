require('dotenv').config();
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  const ratings = await prisma.ratings.findMany();
  console.log(JSON.stringify(ratings, null, 2));
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
