import { PrismaClient } from '@prisma/client';
import { hashPassword } from '../src/utils/password';

const prisma = new PrismaClient();

async function seed() {
  console.log('🌱 Seeding database...');

  // Create demo user
  const hashedPassword = await hashPassword('Demo@1234');
  const user = await prisma.user.upsert({
    where: { email: 'demo@taskmanager.com' },
    update: {},
    create: {
      name: 'Demo User',
      email: 'demo@taskmanager.com',
      password: hashedPassword,
    },
  });

  console.log(`✅ Created user: ${user.email}`);

  // Create sample tasks
  const tasks = [
    { title: 'Set up project architecture', status: 'COMPLETED' as const, priority: 'HIGH' as const, description: 'Initialize the project with proper folder structure and tooling' },
    { title: 'Design database schema', status: 'COMPLETED' as const, priority: 'HIGH' as const, description: 'Create ERD and finalize the schema for Prisma' },
    { title: 'Implement authentication API', status: 'IN_PROGRESS' as const, priority: 'HIGH' as const, description: 'JWT tokens, bcrypt hashing, refresh token rotation' },
    { title: 'Build task CRUD endpoints', status: 'IN_PROGRESS' as const, priority: 'MEDIUM' as const, description: 'POST, GET, PATCH, DELETE for tasks' },
    { title: 'Write API documentation', status: 'PENDING' as const, priority: 'MEDIUM' as const, description: 'Document all endpoints with examples' },
    { title: 'Add unit tests', status: 'PENDING' as const, priority: 'LOW' as const, description: 'Cover services and controllers with Jest' },
    { title: 'Deploy to production', status: 'PENDING' as const, priority: 'HIGH' as const, description: 'Set up CI/CD pipeline and deploy to cloud' },
  ];

  for (const task of tasks) {
    await prisma.task.create({
      data: { ...task, userId: user.id },
    });
  }

  console.log(`✅ Created ${tasks.length} sample tasks`);
  console.log('\n🎉 Seed completed!');
  console.log('📧 Login with: demo@taskmanager.com / Demo@1234');
}

seed()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
