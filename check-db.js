const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function checkDb() {
  const programs = await prisma.program.findMany();
  console.log(`Total programs: ${programs.length}`);
  if (programs.length > 0) {
    console.log('Sample programs:');
    programs.slice(0, 3).forEach(p => {
      console.log(`  - ${p.id}: ${p.title}`);
    });
  }
  
  const users = await prisma.user.findMany();
  console.log(`\nTotal users: ${users.length}`);
  
  const apps = await prisma.application.findMany();
  console.log(`Total applications: ${apps.length}`);
  
  process.exit(0);
}

checkDb().catch(e => {
  console.error('Error:', e.message);
  process.exit(1);
});
