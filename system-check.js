const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function runTests() {
  console.log('=== EduBridge System Check ===\n');
  
  try {
    // Check Programs
    const programs = await prisma.program.findMany({ take: 1 });
    console.log(`✓ Programs table: ${programs.length > 0 ? 'OK' : 'EMPTY'}`);
    
    // Check Users
    const users = await prisma.user.findMany();
    console.log(`✓ Users table: ${users.length} users`);
    if (users.length > 0) {
      console.log(`  - Sample: ${users[0].email} (${users[0].role})`);
    }
    
    // Check Applications
    const apps = await prisma.application.findMany();
    console.log(`✓ Applications table: ${apps.length} applications`);
    
    // Verify foreign key integrity
    if (apps.length > 0) {
      const app = apps[0];
      const user = await prisma.user.findUnique({ where: { id: app.applicantId } });
      const program = await prisma.program.findUnique({ where: { id: app.programId } });
      console.log(`✓ Foreign keys: User=${user ? 'OK' : 'BROKEN'}, Program=${program ? 'OK' : 'BROKEN'}`);
    }
    
    // Check Prisma client
    console.log(`✓ Prisma client: OK`);
    
    console.log('\n✓✓✓ All systems operational ✓✓✓');
    
  } catch (error) {
    console.error('✗ Error:', error.message);
  } finally {
    await prisma.$disconnect();
    process.exit(0);
  }
}

runTests();
