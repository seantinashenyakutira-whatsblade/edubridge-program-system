const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const courses = [
  // Technology & Computer Science (20)
  { id: 'tech-001', title: 'Full Stack Web Development', department: 'Technology & Computer Science', description: 'Learn to build complete web applications from frontend to backend', duration: '12 weeks', tuition: 2500 },
  { id: 'tech-002', title: 'Data Science & Machine Learning', department: 'Technology & Computer Science', description: 'Master data analysis and machine learning algorithms', duration: '14 weeks', tuition: 3200 },
  { id: 'tech-003', title: 'Cybersecurity Fundamentals', department: 'Technology & Computer Science', description: 'Essential security practices and threat prevention', duration: '10 weeks', tuition: 2800 },
  { id: 'tech-004', title: 'Cloud Computing with AWS', department: 'Technology & Computer Science', description: 'Deploy and manage applications on Amazon Web Services', duration: '8 weeks', tuition: 2200 },
  { id: 'tech-005', title: 'Mobile App Development (iOS/Android)', department: 'Technology & Computer Science', description: 'Build native mobile applications for both platforms', duration: '16 weeks', tuition: 3500 },
  { id: 'tech-006', title: 'Python Programming Bootcamp', department: 'Technology & Computer Science', description: 'Intensive Python training from basics to advanced', duration: '6 weeks', tuition: 1800 },
  { id: 'tech-007', title: 'Artificial Intelligence Ethics', department: 'Technology & Computer Science', description: 'Ethical considerations in AI development', duration: '8 weeks', tuition: 2400 },
  { id: 'tech-008', title: 'Blockchain & Cryptocurrency Technology', department: 'Technology & Computer Science', description: 'Understanding blockchain and cryptocurrency fundamentals', duration: '10 weeks', tuition: 2900 },
  { id: 'tech-009', title: 'UX/UI Design Principles', department: 'Technology & Computer Science', description: 'Create intuitive and beautiful user interfaces', duration: '10 weeks', tuition: 2300 },
  { id: 'tech-010', title: 'Game Development with Unity', department: 'Technology & Computer Science', description: 'Build 3D games using Unity game engine', duration: '12 weeks', tuition: 3100 },
  { id: 'tech-011', title: 'DevOps Engineering', department: 'Technology & Computer Science', description: 'Infrastructure, deployment, and continuous integration', duration: '10 weeks', tuition: 3000 },
  { id: 'tech-012', title: 'Big Data Analytics', department: 'Technology & Computer Science', description: 'Process and analyze large-scale data sets', duration: '12 weeks', tuition: 3300 },
  { id: 'tech-013', title: 'Internet of Things (IoT)', department: 'Technology & Computer Science', description: 'Connect and control devices through the internet', duration: '11 weeks', tuition: 2700 },
  { id: 'tech-014', title: 'Quantum Computing Basics', department: 'Technology & Computer Science', description: 'Introduction to quantum computing principles', duration: '8 weeks', tuition: 2600 },
  { id: 'tech-015', title: 'Software Testing & QA Automation', department: 'Technology & Computer Science', description: 'Quality assurance and automated testing practices', duration: '9 weeks', tuition: 2200 },
  { id: 'tech-016', title: 'Ethical Hacking & Penetration Testing', department: 'Technology & Computer Science', description: 'Security testing and vulnerability assessment', duration: '10 weeks', tuition: 3400 },
  { id: 'tech-017', title: 'Digital Marketing Technology', department: 'Technology & Computer Science', description: 'Marketing automation and technology tools', duration: '8 weeks', tuition: 2100 },
  { id: 'tech-018', title: 'Computer Networking Fundamentals', department: 'Technology & Computer Science', description: 'Network architecture and protocols', duration: '10 weeks', tuition: 2400 },
  { id: 'tech-019', title: 'Database Administration', department: 'Technology & Computer Science', description: 'Manage and optimize database systems', duration: '10 weeks', tuition: 2600 },
  { id: 'tech-020', title: 'AR/VR Development', department: 'Technology & Computer Science', description: 'Build augmented and virtual reality experiences', duration: '12 weeks', tuition: 3300 },
  // Business & Management (18)
  { id: 'biz-001', title: 'MBA Essentials', department: 'Business & Management', description: 'Core business concepts and management principles', duration: '16 weeks', tuition: 4500 },
  { id: 'biz-002', title: 'Digital Marketing Strategy', department: 'Business & Management', description: 'Strategic digital marketing planning and execution', duration: '8 weeks', tuition: 2200 },
  { id: 'biz-003', title: 'Project Management Professional (PMP)', department: 'Business & Management', description: 'PMP certification preparation and best practices', duration: '12 weeks', tuition: 3200 },
  { id: 'biz-004', title: 'Business Analytics', department: 'Business & Management', description: 'Data-driven decision making in business', duration: '10 weeks', tuition: 2800 },
  { id: 'biz-005', title: 'Entrepreneurship & Startup Management', department: 'Business & Management', description: 'Launch and grow your own business venture', duration: '10 weeks', tuition: 2400 },
  { id: 'biz-006', title: 'Financial Management', department: 'Business & Management', description: 'Financial planning, budgeting, and analysis', duration: '10 weeks', tuition: 2900 },
  { id: 'biz-007', title: 'Human Resources Management', department: 'Business & Management', description: 'HR strategy, recruitment, and employee relations', duration: '10 weeks', tuition: 2500 },
  { id: 'biz-008', title: 'Supply Chain & Logistics', department: 'Business & Management', description: 'Supply chain optimization and management', duration: '10 weeks', tuition: 2700 },
  { id: 'biz-009', title: 'International Business', department: 'Business & Management', description: 'Global business strategies and cultural considerations', duration: '8 weeks', tuition: 2300 },
  { id: 'biz-010', title: 'Leadership & Organizational Behavior', department: 'Business & Management', description: 'Leadership skills and organizational dynamics', duration: '8 weeks', tuition: 2200 },
  { id: 'biz-011', title: 'Marketing Management', department: 'Business & Management', description: 'Marketing strategy, branding, and customer engagement', duration: '10 weeks', tuition: 2400 },
  { id: 'biz-012', title: 'Strategic Management', department: 'Business & Management', description: 'Strategic planning and competitive advantage', duration: '10 weeks', tuition: 3000 },
  { id: 'biz-013', title: 'Risk Management', department: 'Business & Management', description: 'Identify, assess, and mitigate business risks', duration: '8 weeks', tuition: 2600 },
  { id: 'biz-014', title: 'Corporate Finance', department: 'Business & Management', description: 'Capital structure, investment decisions, and valuation', duration: '12 weeks', tuition: 3400 },
  { id: 'biz-015', title: 'Business Law & Ethics', department: 'Business & Management', description: 'Legal and ethical business practices', duration: '8 weeks', tuition: 2200 },
  { id: 'biz-016', title: 'Operations Management', department: 'Business & Management', description: 'Process improvement and operational efficiency', duration: '10 weeks', tuition: 2700 },
  { id: 'biz-017', title: 'Sales Management', department: 'Business & Management', description: 'Sales strategy, team building, and customer management', duration: '8 weeks', tuition: 2300 },
  { id: 'biz-018', title: 'Change Management', department: 'Business & Management', description: 'Managing organizational change and transformation', duration: '8 weeks', tuition: 2500 },
  // Healthcare & Medicine (15)
  { id: 'health-001', title: 'Nursing Science (BSN)', department: 'Healthcare & Medicine', description: 'Bachelor of Science in Nursing program', duration: '48 weeks', tuition: 15000 },
  { id: 'health-002', title: 'Public Health Management', department: 'Healthcare & Medicine', description: 'Public health policy, planning, and administration', duration: '12 weeks', tuition: 3200 },
  { id: 'health-003', title: 'Healthcare Administration', department: 'Healthcare & Medicine', description: 'Hospital and healthcare facility management', duration: '12 weeks', tuition: 3400 },
  { id: 'health-004', title: 'Medical Laboratory Technology', department: 'Healthcare & Medicine', description: 'Laboratory testing and diagnostic procedures', duration: '24 weeks', tuition: 8500 },
  { id: 'health-005', title: 'Pharmacy Technician', department: 'Healthcare & Medicine', description: 'Pharmaceutical preparation and patient assistance', duration: '20 weeks', tuition: 6800 },
  { id: 'health-006', title: 'Physical Therapy Assistant', department: 'Healthcare & Medicine', description: 'Patient rehabilitation and therapy techniques', duration: '18 weeks', tuition: 6200 },
  { id: 'health-007', title: 'Medical Coding & Billing', department: 'Healthcare & Medicine', description: 'Healthcare billing and medical coding systems', duration: '12 weeks', tuition: 2800 },
  { id: 'health-008', title: 'Health Informatics', department: 'Healthcare & Medicine', description: 'Healthcare IT systems and data management', duration: '12 weeks', tuition: 3100 },
  { id: 'health-009', title: 'Nutrition & Dietetics', department: 'Healthcare & Medicine', description: 'Medical nutrition and dietary counseling', duration: '12 weeks', tuition: 3000 },
  { id: 'health-010', title: 'Emergency Medical Technician (EMT)', department: 'Healthcare & Medicine', description: 'Emergency medical response and care', duration: '8 weeks', tuition: 2200 },
  { id: 'health-011', title: 'Medical Assistant', department: 'Healthcare & Medicine', description: 'Clinical and administrative medical assisting', duration: '10 weeks', tuition: 2600 },
  { id: 'health-012', title: 'Dental Hygiene', department: 'Healthcare & Medicine', description: 'Dental care, cleaning, and patient education', duration: '24 weeks', tuition: 8900 },
  { id: 'health-013', title: 'Radiologic Technology', department: 'Healthcare & Medicine', description: 'Medical imaging and radiographic techniques', duration: '20 weeks', tuition: 7200 },
  { id: 'health-014', title: 'Occupational Therapy', department: 'Healthcare & Medicine', description: 'Therapeutic activities and patient rehabilitation', duration: '16 weeks', tuition: 5800 },
  { id: 'health-015', title: 'Healthcare Data Analytics', department: 'Healthcare & Medicine', description: 'Data analysis for healthcare decision making', duration: '10 weeks', tuition: 2900 },
  // Engineering (12)
  { id: 'eng-001', title: 'Civil Engineering Technology', department: 'Engineering', description: 'Infrastructure design and construction technology', duration: '20 weeks', tuition: 7500 },
  { id: 'eng-002', title: 'Electrical Engineering Fundamentals', department: 'Engineering', description: 'Electrical circuits, power systems, and electronics', duration: '16 weeks', tuition: 6200 },
  { id: 'eng-003', title: 'Mechanical Engineering Design', department: 'Engineering', description: 'Machine design, mechanics, and CAD', duration: '16 weeks', tuition: 6500 },
  { id: 'eng-004', title: 'Environmental Engineering', department: 'Engineering', description: 'Water treatment, waste management, and pollution control', duration: '14 weeks', tuition: 5800 },
  { id: 'eng-005', title: 'Robotics Engineering', department: 'Engineering', description: 'Robot design, programming, and automation', duration: '14 weeks', tuition: 6100 },
  { id: 'eng-006', title: 'Petroleum Engineering', department: 'Engineering', description: 'Oil and gas exploration, drilling, and production', duration: '18 weeks', tuition: 7200 },
  { id: 'eng-007', title: 'Aerospace Engineering Basics', department: 'Engineering', description: 'Aircraft design and aerodynamics fundamentals', duration: '16 weeks', tuition: 6800 },
  { id: 'eng-008', title: 'Biomedical Engineering', department: 'Engineering', description: 'Medical devices and biological systems engineering', duration: '14 weeks', tuition: 5900 },
  { id: 'eng-009', title: 'Chemical Engineering Principles', department: 'Engineering', description: 'Chemical processes, reactions, and scale-up', duration: '16 weeks', tuition: 6400 },
  { id: 'eng-010', title: 'Industrial Engineering', department: 'Engineering', description: 'Process optimization and manufacturing systems', duration: '14 weeks', tuition: 5700 },
  { id: 'eng-011', title: 'Structural Engineering', department: 'Engineering', description: 'Building structures and design analysis', duration: '16 weeks', tuition: 6600 },
  { id: 'eng-012', title: 'Mechatronics', department: 'Engineering', description: 'Mechanical and electronic systems integration', duration: '14 weeks', tuition: 5800 },
  // Creative Arts (10)
  { id: 'art-001', title: 'Graphic Design Professional', department: 'Creative Arts & Design', description: 'Visual communication and brand design', duration: '12 weeks', tuition: 2800 },
  { id: 'art-002', title: 'Digital Photography', department: 'Creative Arts & Design', description: 'Photography techniques and digital editing', duration: '10 weeks', tuition: 2400 },
  { id: 'art-003', title: 'Video Production & Editing', department: 'Creative Arts & Design', description: 'Video filming, editing, and post-production', duration: '12 weeks', tuition: 3000 },
  { id: 'art-004', title: 'Animation & Motion Graphics', department: 'Creative Arts & Design', description: '2D/3D animation and motion graphics creation', duration: '14 weeks', tuition: 3200 },
  { id: 'art-005', title: 'Interior Design', department: 'Creative Arts & Design', description: 'Space planning and interior decoration', duration: '12 weeks', tuition: 3100 },
  { id: 'art-006', title: 'Fashion Design & Merchandising', department: 'Creative Arts & Design', description: 'Fashion design, trends, and retail strategy', duration: '12 weeks', tuition: 3000 },
  { id: 'art-007', title: 'Music Production', department: 'Creative Arts & Design', description: 'Recording, mixing, and audio production', duration: '10 weeks', tuition: 2700 },
  { id: 'art-008', title: 'Creative Writing', department: 'Creative Arts & Design', description: 'Fiction, poetry, and storytelling techniques', duration: '10 weeks', tuition: 2200 },
  { id: 'art-009', title: 'Game Art & Design', department: 'Creative Arts & Design', description: 'Game asset creation and visual design', duration: '12 weeks', tuition: 3100 },
  { id: 'art-010', title: 'User Experience Design', department: 'Creative Arts & Design', description: 'UX research, design, and user testing', duration: '10 weeks', tuition: 2900 },
  // Language & Humanities (8)
  { id: 'lang-001', title: 'TESOL', department: 'Language & Humanities', description: 'Teaching English to Speakers of Other Languages', duration: '12 weeks', tuition: 2500 },
  { id: 'lang-002', title: 'Translation & Interpretation', department: 'Language & Humanities', description: 'Professional translation and interpreting skills', duration: '12 weeks', tuition: 2700 },
  { id: 'lang-003', title: 'Creative Writing Workshop', department: 'Language & Humanities', description: 'Advanced writing techniques and workshops', duration: '10 weeks', tuition: 2400 },
  { id: 'lang-004', title: 'Journalism & Media Studies', department: 'Language & Humanities', description: 'Journalism, reporting, and media analysis', duration: '10 weeks', tuition: 2300 },
  { id: 'lang-005', title: 'History & Cultural Studies', department: 'Language & Humanities', description: 'Historical analysis and cultural research', duration: '10 weeks', tuition: 2200 },
  { id: 'lang-006', title: 'Philosophy & Critical Thinking', department: 'Language & Humanities', description: 'Philosophical analysis and logical reasoning', duration: '10 weeks', tuition: 2200 },
  { id: 'lang-007', title: 'Public Speaking & Communication', department: 'Language & Humanities', description: 'Effective communication and presentation skills', duration: '8 weeks', tuition: 1900 },
  { id: 'lang-008', title: 'Linguistics', department: 'Language & Humanities', description: 'Language structure and linguistic analysis', duration: '10 weeks', tuition: 2300 },
  // Sciences (7)
  { id: 'sci-001', title: 'Biotechnology', department: 'Sciences', description: 'Genetic engineering and biotech applications', duration: '14 weeks', tuition: 4200 },
  { id: 'sci-002', title: 'Environmental Science', department: 'Sciences', description: 'Ecology, conservation, and environmental policy', duration: '12 weeks', tuition: 3100 },
  { id: 'sci-003', title: 'Forensic Science', department: 'Sciences', description: 'Crime scene analysis and forensic techniques', duration: '12 weeks', tuition: 3300 },
  { id: 'sci-004', title: 'Astronomy & Space Science', department: 'Sciences', description: 'Celestial bodies and space exploration', duration: '10 weeks', tuition: 2700 },
  { id: 'sci-005', title: 'Marine Biology', department: 'Sciences', description: 'Ocean ecosystems and marine life', duration: '12 weeks', tuition: 3000 },
  { id: 'sci-006', title: 'Neuroscience Basics', department: 'Sciences', description: 'Brain function and neuroscience principles', duration: '12 weeks', tuition: 3200 },
  { id: 'sci-007', title: 'Chemistry for Industry', department: 'Sciences', description: 'Industrial chemistry and applications', duration: '12 weeks', tuition: 3100 },
  // Vocational & Technical (10)
  { id: 'voc-001', title: 'Electrician Certification', department: 'Vocational & Technical', description: 'Electrical installation and safety certification', duration: '16 weeks', tuition: 3800 },
  { id: 'voc-002', title: 'HVAC Technician', department: 'Vocational & Technical', description: 'Heating, ventilation, and air conditioning', duration: '14 weeks', tuition: 3400 },
  { id: 'voc-003', title: 'Automotive Technology', department: 'Vocational & Technical', description: 'Vehicle maintenance and repair technology', duration: '16 weeks', tuition: 3600 },
  { id: 'voc-004', title: 'Welding Technology', department: 'Vocational & Technical', description: 'Metal fabrication and welding techniques', duration: '12 weeks', tuition: 2900 },
  { id: 'voc-005', title: 'Construction Management', department: 'Vocational & Technical', description: 'Building construction and project oversight', duration: '14 weeks', tuition: 3500 },
  { id: 'voc-006', title: 'Culinary Arts', department: 'Vocational & Technical', description: 'Professional cooking and culinary techniques', duration: '16 weeks', tuition: 3200 },
  { id: 'voc-007', title: 'Cosmetology & Beauty Therapy', department: 'Vocational & Technical', description: 'Beauty services and cosmetology certification', duration: '14 weeks', tuition: 2800 },
  { id: 'voc-008', title: 'Real Estate Management', department: 'Vocational & Technical', description: 'Property management and real estate practices', duration: '10 weeks', tuition: 2400 },
  { id: 'voc-009', title: 'Event Planning & Management', department: 'Vocational & Technical', description: 'Event organization and management', duration: '10 weeks', tuition: 2300 },
  { id: 'voc-010', title: 'Digital Media Production', department: 'Vocational & Technical', description: 'Digital content creation and production', duration: '12 weeks', tuition: 2700 },
];

async function main() {
  console.log('Starting database seed...');
  
  let created = 0;
  let skipped = 0;

  for (const course of courses) {
    try {
      const existing = await prisma.program.findUnique({
        where: { id: course.id }
      });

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
        });
        console.log(`✓ Created: ${course.title}`);
        created++;
      } else {
        console.log(`✓ Already exists: ${course.title}`);
        skipped++;
      }
    } catch (error) {
      console.error(`✗ Error seeding ${course.title}:`, error.message);
    }
  }

  console.log(`\nSeeding complete! Created: ${created}, Skipped: ${skipped}`);
  process.exit(0);
}

main()
  .catch(e => {
    console.error('Fatal error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
