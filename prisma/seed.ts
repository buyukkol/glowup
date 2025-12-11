import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting database seed...');

  // Clear existing categories
  await prisma.category.deleteMany({});

  const categories = [
    { name: 'Technology', slug: 'technology' },
    { name: 'Business', slug: 'business' },
    { name: 'Lifestyle', slug: 'lifestyle' },
    { name: 'Health', slug: 'health' },
    { name: 'Education', slug: 'education' },
    { name: 'Entertainment', slug: 'entertainment' },
    { name: 'News', slug: 'news' },
    { name: 'Sports', slug: 'sports' }
  ];

  for (const category of categories) {
    await prisma.category.create({
      data: category
    });
    console.log(`Created category: ${category.name}`);
  }

  console.log('Database seed completed successfully');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
