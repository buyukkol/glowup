import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting database seed...');

  // Clear existing data in the right order
  await prisma.like.deleteMany({});
  await prisma.report.deleteMany({});
  await prisma.comment.deleteMany({});
  await prisma.post.deleteMany({});
  await prisma.profile.deleteMany({});
  await prisma.user.deleteMany({});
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

  // Create admin user
  const hashedAdminPassword = await bcrypt.hash('admin123', 10);
  const adminUser = await prisma.user.create({
    data: {
      email: 'admin@example.com',
      password: hashedAdminPassword,
      role: 'admin',
      profile: {
        create: {
          username: 'admin'
        }
      }
    }
  });
  console.log(`Created admin user: ${adminUser.email}`);

  // Create regular user
  const hashedPassword = await bcrypt.hash('password123', 10);
  const user = await prisma.user.create({
    data: {
      email: 'user@example.com',
      password: hashedPassword,
      role: 'user',
      profile: {
        create: {
          username: 'testuser'
        }
      }
    }
  });
  console.log(`Created user: ${user.email}`);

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
