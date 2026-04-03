require('dotenv').config();
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  const hash = await bcrypt.hash('Demo@1234', 12);
  const user = await prisma.user.upsert({
    where: { email: 'demo@taskmanager.com' },
    update: {},
    create: { name: 'Demo User', email: 'demo@taskmanager.com', password: hash },
  });
  console.log('Created user:', user.email);

  const tasks = [
    { title: 'Set up project architecture', status: 'COMPLETED', priority: 'HIGH', description: 'Initialize project with folder structure and tooling' },
    { title: 'Design database schema', status: 'COMPLETED', priority: 'HIGH', description: 'Create ERD and finalize schema' },
    { title: 'Implement authentication API', status: 'IN_PROGRESS', priority: 'HIGH', description: 'JWT, bcrypt, refresh token rotation' },
    { title: 'Build task CRUD endpoints', status: 'IN_PROGRESS', priority: 'MEDIUM', description: 'POST, GET, PATCH, DELETE for tasks' },
    { title: 'Write API documentation', status: 'PENDING', priority: 'MEDIUM', description: 'Document all endpoints with examples' },
    { title: 'Add unit tests', status: 'PENDING', priority: 'LOW', description: 'Cover services and controllers with Jest' },
    { title: 'Deploy to production', status: 'PENDING', priority: 'HIGH', description: 'Set up CI/CD pipeline and deploy to cloud' },
  ];

  for (const t of tasks) {
    await prisma.task.create({ data: { ...t, userId: user.id } });
  }

  console.log('Seeded', tasks.length, 'tasks');
  console.log('Login: demo@taskmanager.com / Demo@1234');
}

main().catch(console.error).finally(() => prisma.$disconnect());
