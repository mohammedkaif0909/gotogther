import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient({
  datasources: {
    db: {
      url: 'postgresql://postgres:Hayath%408095855724@db.nqkteqjlslygjgsllgrk.supabase.co:5432/postgres?sslmode=require&connect_timeout=30',
    },
  },
});

async function run() {
  try {
    const userCount = await prisma.user.count();
    console.log('Success! Users in database:', userCount);
  } catch (err) {
    console.error('Prisma Error:', err.message);
  } finally {
    await prisma.$disconnect();
  }
}

run();
