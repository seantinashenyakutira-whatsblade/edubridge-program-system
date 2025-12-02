import { prisma } from '../lib/db/prisma'
import { courses } from '../lib/data/courses'

async function main() {
  console.log('Seeding programs...')
  
  for (const course of courses) {
    // Check if program already exists
    const existing = await prisma.program.findUnique({
      where: { id: course.id }
    })
    
    if (!existing) {
      await prisma.program.create({
        data: {
          id: course.id,
          title: course.title,
          slug: course.title.toLowerCase().replace(/\s+/g, '-'),
          description: course.description,
          category: course.department,
          duration: course.duration,
          tuition: course.tuition,
          intakeDates: 'January, April, July, October',
          requirements: 'High school diploma or equivalent'
        }
      })
      console.log(`✓ Created program: ${course.title}`)
    } else {
      console.log(`✓ Program already exists: ${course.title}`)
    }
  }
  
  console.log('Seeding complete!')
}

main()
  .catch(e => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
