/**
 * Prisma Seed Script
 * 
 * Run with: npm run db:seed
 */

const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');
  
  // Create categories
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: 'technology' },
      update: {},
      create: { name: 'Technology', slug: 'technology' },
    }),
    prisma.category.upsert({
      where: { slug: 'lifestyle' },
      update: {},
      create: { name: 'Lifestyle', slug: 'lifestyle' },
    }),
    prisma.category.upsert({
      where: { slug: 'programming' },
      update: {},
      create: { name: 'Programming', slug: 'programming' },
    }),
  ]);
  
  console.log(`Created ${categories.length} categories`);
  
  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 12);
  
  const admin = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      name: 'Admin User',
      password: hashedPassword,
      role: 'ADMIN',
      profile: {
        create: {
          bio: 'System administrator',
        },
      },
    },
  });
  
  console.log(`Created admin user: ${admin.email}`);
  
  // Create regular user with posts
  const user = await prisma.user.upsert({
    where: { email: 'user@example.com' },
    update: {},
    create: {
      email: 'user@example.com',
      name: 'John Doe',
      password: hashedPassword,
      role: 'USER',
      profile: {
        create: {
          bio: 'Software developer',
          website: 'https://example.com',
        },
      },
      posts: {
        create: [
          {
            title: 'Getting Started with Prisma',
            content: 'Prisma is an amazing ORM for Node.js...',
            published: true,
            categories: {
              connect: [
                { slug: 'technology' },
                { slug: 'programming' },
              ],
            },
          },
          {
            title: 'Draft Post',
            content: 'This is a work in progress...',
            published: false,
          },
        ],
      },
    },
    include: {
      posts: true,
    },
  });
  
  console.log(`Created user: ${user.email} with ${user.posts.length} posts`);
  
  console.log('✅ Seeding completed!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
