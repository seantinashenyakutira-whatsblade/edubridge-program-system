export interface Course {
  id: string
  title: string
  department: string
  description: string
  duration: string
  tuition: number
  rating: number
  reviews: number
  level: string
}

export const DEPARTMENTS = [
  'Technology & Computer Science',
  'Business & Management',
  'Healthcare & Medicine',
  'Engineering',
  'Creative Arts & Design',
  'Language & Humanities',
  'Sciences',
  'Vocational & Technical'
]

export const courses: Course[] = [
  // Technology & Computer Science (20 courses)
  { id: 'tech-001', title: 'Full Stack Web Development', department: 'Technology & Computer Science', description: 'Learn to build complete web applications from frontend to backend', duration: '12 weeks', tuition: 2500, rating: 4.8, reviews: 342, level: 'Intermediate' },
  { id: 'tech-002', title: 'Data Science & Machine Learning', department: 'Technology & Computer Science', description: 'Master data analysis and machine learning algorithms', duration: '14 weeks', tuition: 3200, rating: 4.9, reviews: 425, level: 'Advanced' },
  { id: 'tech-003', title: 'Cybersecurity Fundamentals', department: 'Technology & Computer Science', description: 'Essential security practices and threat prevention', duration: '10 weeks', tuition: 2800, rating: 4.7, reviews: 289, level: 'Intermediate' },
  { id: 'tech-004', title: 'Cloud Computing with AWS', department: 'Technology & Computer Science', description: 'Deploy and manage applications on Amazon Web Services', duration: '8 weeks', tuition: 2200, rating: 4.8, reviews: 356, level: 'Intermediate' },
  { id: 'tech-005', title: 'Mobile App Development (iOS/Android)', department: 'Technology & Computer Science', description: 'Build native mobile applications for both platforms', duration: '16 weeks', tuition: 3500, rating: 4.7, reviews: 412, level: 'Advanced' },
  { id: 'tech-006', title: 'Python Programming Bootcamp', department: 'Technology & Computer Science', description: 'Intensive Python training from basics to advanced', duration: '6 weeks', tuition: 1800, rating: 4.9, reviews: 589, level: 'Beginner' },
  { id: 'tech-007', title: 'Artificial Intelligence Ethics', department: 'Technology & Computer Science', description: 'Ethical considerations in AI development', duration: '8 weeks', tuition: 2400, rating: 4.6, reviews: 178, level: 'Advanced' },
  { id: 'tech-008', title: 'Blockchain & Cryptocurrency Technology', department: 'Technology & Computer Science', description: 'Understanding blockchain and cryptocurrency fundamentals', duration: '10 weeks', tuition: 2900, rating: 4.5, reviews: 267, level: 'Intermediate' },
  { id: 'tech-009', title: 'UX/UI Design Principles', department: 'Technology & Computer Science', description: 'Create intuitive and beautiful user interfaces', duration: '10 weeks', tuition: 2300, rating: 4.8, reviews: 445, level: 'Beginner' },
  { id: 'tech-010', title: 'Game Development with Unity', department: 'Technology & Computer Science', description: 'Build 3D games using Unity game engine', duration: '12 weeks', tuition: 3100, rating: 4.7, reviews: 523, level: 'Intermediate' },
  { id: 'tech-011', title: 'DevOps Engineering', department: 'Technology & Computer Science', description: 'Infrastructure, deployment, and continuous integration', duration: '10 weeks', tuition: 3000, rating: 4.6, reviews: 234, level: 'Advanced' },
  { id: 'tech-012', title: 'Big Data Analytics', department: 'Technology & Computer Science', description: 'Process and analyze large-scale data sets', duration: '12 weeks', tuition: 3300, rating: 4.7, reviews: 312, level: 'Advanced' },
  { id: 'tech-013', title: 'Internet of Things (IoT)', department: 'Technology & Computer Science', description: 'Connect and control devices through the internet', duration: '11 weeks', tuition: 2700, rating: 4.5, reviews: 189, level: 'Intermediate' },
  { id: 'tech-014', title: 'Quantum Computing Basics', department: 'Technology & Computer Science', description: 'Introduction to quantum computing principles', duration: '8 weeks', tuition: 2600, rating: 4.4, reviews: 145, level: 'Advanced' },
  { id: 'tech-015', title: 'Software Testing & QA Automation', department: 'Technology & Computer Science', description: 'Quality assurance and automated testing practices', duration: '9 weeks', tuition: 2200, rating: 4.6, reviews: 267, level: 'Intermediate' },
  { id: 'tech-016', title: 'Ethical Hacking & Penetration Testing', department: 'Technology & Computer Science', description: 'Security testing and vulnerability assessment', duration: '10 weeks', tuition: 3400, rating: 4.8, reviews: 398, level: 'Advanced' },
  { id: 'tech-017', title: 'Digital Marketing Technology', department: 'Technology & Computer Science', description: 'Marketing automation and technology tools', duration: '8 weeks', tuition: 2100, rating: 4.5, reviews: 321, level: 'Beginner' },
  { id: 'tech-018', title: 'Computer Networking Fundamentals', department: 'Technology & Computer Science', description: 'Network architecture and protocols', duration: '10 weeks', tuition: 2400, rating: 4.6, reviews: 278, level: 'Beginner' },
  { id: 'tech-019', title: 'Database Administration', department: 'Technology & Computer Science', description: 'Manage and optimize database systems', duration: '10 weeks', tuition: 2600, rating: 4.7, reviews: 289, level: 'Intermediate' },
  { id: 'tech-020', title: 'AR/VR Development', department: 'Technology & Computer Science', description: 'Build augmented and virtual reality experiences', duration: '12 weeks', tuition: 3300, rating: 4.8, reviews: 467, level: 'Advanced' },

  // Business & Management (18 courses)
  { id: 'biz-001', title: 'MBA Essentials', department: 'Business & Management', description: 'Core business concepts and management principles', duration: '16 weeks', tuition: 4500, rating: 4.8, reviews: 512, level: 'Advanced' },
  { id: 'biz-002', title: 'Digital Marketing Strategy', department: 'Business & Management', description: 'Strategic digital marketing planning and execution', duration: '8 weeks', tuition: 2200, rating: 4.7, reviews: 456, level: 'Intermediate' },
  { id: 'biz-003', title: 'Project Management Professional (PMP)', department: 'Business & Management', description: 'PMP certification preparation and best practices', duration: '12 weeks', tuition: 3200, rating: 4.8, reviews: 534, level: 'Intermediate' },
  { id: 'biz-004', title: 'Business Analytics', department: 'Business & Management', description: 'Data-driven decision making in business', duration: '10 weeks', tuition: 2800, rating: 4.6, reviews: 378, level: 'Intermediate' },
  { id: 'biz-005', title: 'Entrepreneurship & Startup Management', department: 'Business & Management', description: 'Launch and grow your own business venture', duration: '10 weeks', tuition: 2400, rating: 4.7, reviews: 423, level: 'Beginner' },
  { id: 'biz-006', title: 'Financial Management', department: 'Business & Management', description: 'Financial planning, budgeting, and analysis', duration: '10 weeks', tuition: 2900, rating: 4.6, reviews: 345, level: 'Intermediate' },
  { id: 'biz-007', title: 'Human Resources Management', department: 'Business & Management', description: 'HR strategy, recruitment, and employee relations', duration: '10 weeks', tuition: 2500, rating: 4.5, reviews: 289, level: 'Beginner' },
  { id: 'biz-008', title: 'Supply Chain & Logistics', department: 'Business & Management', description: 'Supply chain optimization and management', duration: '10 weeks', tuition: 2700, rating: 4.6, reviews: 256, level: 'Intermediate' },
  { id: 'biz-009', title: 'International Business', department: 'Business & Management', description: 'Global business strategies and cultural considerations', duration: '8 weeks', tuition: 2300, rating: 4.5, reviews: 234, level: 'Beginner' },
  { id: 'biz-010', title: 'Leadership & Organizational Behavior', department: 'Business & Management', description: 'Leadership skills and organizational dynamics', duration: '8 weeks', tuition: 2200, rating: 4.7, reviews: 489, level: 'Beginner' },
  { id: 'biz-011', title: 'Marketing Management', department: 'Business & Management', description: 'Marketing strategy, branding, and customer engagement', duration: '10 weeks', tuition: 2400, rating: 4.6, reviews: 412, level: 'Intermediate' },
  { id: 'biz-012', title: 'Strategic Management', department: 'Business & Management', description: 'Strategic planning and competitive advantage', duration: '10 weeks', tuition: 3000, rating: 4.7, reviews: 356, level: 'Advanced' },
  { id: 'biz-013', title: 'Risk Management', department: 'Business & Management', description: 'Identify, assess, and mitigate business risks', duration: '8 weeks', tuition: 2600, rating: 4.5, reviews: 267, level: 'Intermediate' },
  { id: 'biz-014', title: 'Corporate Finance', department: 'Business & Management', description: 'Capital structure, investment decisions, and valuation', duration: '12 weeks', tuition: 3400, rating: 4.8, reviews: 478, level: 'Advanced' },
  { id: 'biz-015', title: 'Business Law & Ethics', department: 'Business & Management', description: 'Legal and ethical business practices', duration: '8 weeks', tuition: 2200, rating: 4.4, reviews: 198, level: 'Beginner' },
  { id: 'biz-016', title: 'Operations Management', department: 'Business & Management', description: 'Process improvement and operational efficiency', duration: '10 weeks', tuition: 2700, rating: 4.6, reviews: 334, level: 'Intermediate' },
  { id: 'biz-017', title: 'Sales Management', department: 'Business & Management', description: 'Sales strategy, team building, and customer management', duration: '8 weeks', tuition: 2300, rating: 4.5, reviews: 289, level: 'Intermediate' },
  { id: 'biz-018', title: 'Change Management', department: 'Business & Management', description: 'Managing organizational change and transformation', duration: '8 weeks', tuition: 2500, rating: 4.6, reviews: 312, level: 'Intermediate' },

  // Healthcare & Medicine (15 courses)
  { id: 'health-001', title: 'Nursing Science (BSN)', department: 'Healthcare & Medicine', description: 'Bachelor of Science in Nursing program', duration: '48 weeks', tuition: 15000, rating: 4.9, reviews: 567, level: 'Advanced' },
  { id: 'health-002', title: 'Public Health Management', department: 'Healthcare & Medicine', description: 'Public health policy, planning, and administration', duration: '12 weeks', tuition: 3200, rating: 4.7, reviews: 289, level: 'Intermediate' },
  { id: 'health-003', title: 'Healthcare Administration', department: 'Healthcare & Medicine', description: 'Hospital and healthcare facility management', duration: '12 weeks', tuition: 3400, rating: 4.6, reviews: 267, level: 'Intermediate' },
  { id: 'health-004', title: 'Medical Laboratory Technology', department: 'Healthcare & Medicine', description: 'Laboratory testing and diagnostic procedures', duration: '24 weeks', tuition: 8500, rating: 4.8, reviews: 423, level: 'Intermediate' },
  { id: 'health-005', title: 'Pharmacy Technician', department: 'Healthcare & Medicine', description: 'Pharmaceutical preparation and patient assistance', duration: '20 weeks', tuition: 6800, rating: 4.7, reviews: 356, level: 'Beginner' },
  { id: 'health-006', title: 'Physical Therapy Assistant', department: 'Healthcare & Medicine', description: 'Patient rehabilitation and therapy techniques', duration: '18 weeks', tuition: 6200, rating: 4.8, reviews: 478, level: 'Intermediate' },
  { id: 'health-007', title: 'Medical Coding & Billing', department: 'Healthcare & Medicine', description: 'Healthcare billing and medical coding systems', duration: '12 weeks', tuition: 2800, rating: 4.5, reviews: 312, level: 'Beginner' },
  { id: 'health-008', title: 'Health Informatics', department: 'Healthcare & Medicine', description: 'Healthcare IT systems and data management', duration: '12 weeks', tuition: 3100, rating: 4.6, reviews: 234, level: 'Intermediate' },
  { id: 'health-009', title: 'Nutrition & Dietetics', department: 'Healthcare & Medicine', description: 'Medical nutrition and dietary counseling', duration: '12 weeks', tuition: 3000, rating: 4.7, reviews: 289, level: 'Intermediate' },
  { id: 'health-010', title: 'Emergency Medical Technician (EMT)', department: 'Healthcare & Medicine', description: 'Emergency medical response and care', duration: '8 weeks', tuition: 2200, rating: 4.8, reviews: 534, level: 'Beginner' },
  { id: 'health-011', title: 'Medical Assistant', department: 'Healthcare & Medicine', description: 'Clinical and administrative medical assisting', duration: '10 weeks', tuition: 2600, rating: 4.6, reviews: 401, level: 'Beginner' },
  { id: 'health-012', title: 'Dental Hygiene', department: 'Healthcare & Medicine', description: 'Dental care, cleaning, and patient education', duration: '24 weeks', tuition: 8900, rating: 4.7, reviews: 345, level: 'Intermediate' },
  { id: 'health-013', title: 'Radiologic Technology', department: 'Healthcare & Medicine', description: 'Medical imaging and radiographic techniques', duration: '20 weeks', tuition: 7200, rating: 4.8, reviews: 412, level: 'Intermediate' },
  { id: 'health-014', title: 'Occupational Therapy', department: 'Healthcare & Medicine', description: 'Therapeutic activities and patient rehabilitation', duration: '16 weeks', tuition: 5800, rating: 4.7, reviews: 367, level: 'Intermediate' },
  { id: 'health-015', title: 'Healthcare Data Analytics', department: 'Healthcare & Medicine', description: 'Data analysis for healthcare decision making', duration: '10 weeks', tuition: 2900, rating: 4.6, reviews: 267, level: 'Intermediate' },

  // Engineering (12 courses)
  { id: 'eng-001', title: 'Civil Engineering Technology', department: 'Engineering', description: 'Infrastructure design and construction technology', duration: '20 weeks', tuition: 7500, rating: 4.7, reviews: 345, level: 'Intermediate' },
  { id: 'eng-002', title: 'Electrical Engineering Fundamentals', department: 'Engineering', description: 'Electrical circuits, power systems, and electronics', duration: '16 weeks', tuition: 6200, rating: 4.8, reviews: 423, level: 'Intermediate' },
  { id: 'eng-003', title: 'Mechanical Engineering Design', department: 'Engineering', description: 'Machine design, mechanics, and CAD', duration: '16 weeks', tuition: 6500, rating: 4.7, reviews: 389, level: 'Intermediate' },
  { id: 'eng-004', title: 'Environmental Engineering', department: 'Engineering', description: 'Water treatment, waste management, and pollution control', duration: '14 weeks', tuition: 5800, rating: 4.6, reviews: 267, level: 'Intermediate' },
  { id: 'eng-005', title: 'Robotics Engineering', department: 'Engineering', description: 'Robot design, programming, and automation', duration: '14 weeks', tuition: 6100, rating: 4.8, reviews: 478, level: 'Advanced' },
  { id: 'eng-006', title: 'Petroleum Engineering', department: 'Engineering', description: 'Oil and gas exploration, drilling, and production', duration: '18 weeks', tuition: 7200, rating: 4.5, reviews: 198, level: 'Advanced' },
  { id: 'eng-007', title: 'Aerospace Engineering Basics', department: 'Engineering', description: 'Aircraft design and aerodynamics fundamentals', duration: '16 weeks', tuition: 6800, rating: 4.7, reviews: 312, level: 'Advanced' },
  { id: 'eng-008', title: 'Biomedical Engineering', department: 'Engineering', description: 'Medical devices and biological systems engineering', duration: '14 weeks', tuition: 5900, rating: 4.6, reviews: 289, level: 'Advanced' },
  { id: 'eng-009', title: 'Chemical Engineering Principles', department: 'Engineering', description: 'Chemical processes, reactions, and scale-up', duration: '16 weeks', tuition: 6400, rating: 4.5, reviews: 234, level: 'Intermediate' },
  { id: 'eng-010', title: 'Industrial Engineering', department: 'Engineering', description: 'Process optimization and manufacturing systems', duration: '14 weeks', tuition: 5700, rating: 4.6, reviews: 301, level: 'Intermediate' },
  { id: 'eng-011', title: 'Structural Engineering', department: 'Engineering', description: 'Building structures and design analysis', duration: '16 weeks', tuition: 6600, rating: 4.7, reviews: 367, level: 'Intermediate' },
  { id: 'eng-012', title: 'Mechatronics', department: 'Engineering', description: 'Mechanical and electronic systems integration', duration: '14 weeks', tuition: 5800, rating: 4.6, reviews: 278, level: 'Intermediate' },

  // Creative Arts & Design (10 courses)
  { id: 'art-001', title: 'Graphic Design Professional', department: 'Creative Arts & Design', description: 'Visual communication and brand design', duration: '12 weeks', tuition: 2800, rating: 4.8, reviews: 534, level: 'Beginner' },
  { id: 'art-002', title: 'Digital Photography', department: 'Creative Arts & Design', description: 'Photography techniques and digital editing', duration: '10 weeks', tuition: 2400, rating: 4.7, reviews: 412, level: 'Beginner' },
  { id: 'art-003', title: 'Video Production & Editing', department: 'Creative Arts & Design', description: 'Video filming, editing, and post-production', duration: '12 weeks', tuition: 3000, rating: 4.8, reviews: 489, level: 'Beginner' },
  { id: 'art-004', title: 'Animation & Motion Graphics', department: 'Creative Arts & Design', description: '2D/3D animation and motion graphics creation', duration: '14 weeks', tuition: 3200, rating: 4.9, reviews: 567, level: 'Intermediate' },
  { id: 'art-005', title: 'Interior Design', department: 'Creative Arts & Design', description: 'Space planning and interior decoration', duration: '12 weeks', tuition: 3100, rating: 4.7, reviews: 378, level: 'Intermediate' },
  { id: 'art-006', title: 'Fashion Design & Merchandising', department: 'Creative Arts & Design', description: 'Fashion design, trends, and retail strategy', duration: '12 weeks', tuition: 3000, rating: 4.6, reviews: 334, level: 'Intermediate' },
  { id: 'art-007', title: 'Music Production', department: 'Creative Arts & Design', description: 'Recording, mixing, and audio production', duration: '10 weeks', tuition: 2700, rating: 4.7, reviews: 401, level: 'Beginner' },
  { id: 'art-008', title: 'Creative Writing', department: 'Creative Arts & Design', description: 'Fiction, poetry, and storytelling techniques', duration: '10 weeks', tuition: 2200, rating: 4.5, reviews: 289, level: 'Beginner' },
  { id: 'art-009', title: 'Game Art & Design', department: 'Creative Arts & Design', description: 'Game asset creation and visual design', duration: '12 weeks', tuition: 3100, rating: 4.8, reviews: 456, level: 'Intermediate' },
  { id: 'art-010', title: 'User Experience Design', department: 'Creative Arts & Design', description: 'UX research, design, and user testing', duration: '10 weeks', tuition: 2900, rating: 4.8, reviews: 512, level: 'Intermediate' },

  // Language & Humanities (8 courses)
  { id: 'lang-001', title: 'TESOL (Teaching English to Speakers of Other Languages)', department: 'Language & Humanities', description: 'Teaching English as a second language', duration: '12 weeks', tuition: 2500, rating: 4.6, reviews: 267, level: 'Intermediate' },
  { id: 'lang-002', title: 'Translation & Interpretation', department: 'Language & Humanities', description: 'Professional translation and interpreting skills', duration: '12 weeks', tuition: 2700, rating: 4.5, reviews: 234, level: 'Intermediate' },
  { id: 'lang-003', title: 'Creative Writing Workshop', department: 'Language & Humanities', description: 'Advanced writing techniques and workshops', duration: '10 weeks', tuition: 2400, rating: 4.7, reviews: 345, level: 'Intermediate' },
  { id: 'lang-004', title: 'Journalism & Media Studies', department: 'Language & Humanities', description: 'Journalism, reporting, and media analysis', duration: '10 weeks', tuition: 2300, rating: 4.6, reviews: 289, level: 'Beginner' },
  { id: 'lang-005', title: 'History & Cultural Studies', department: 'Language & Humanities', description: 'Historical analysis and cultural research', duration: '10 weeks', tuition: 2200, rating: 4.4, reviews: 198, level: 'Beginner' },
  { id: 'lang-006', title: 'Philosophy & Critical Thinking', department: 'Language & Humanities', description: 'Philosophical analysis and logical reasoning', duration: '10 weeks', tuition: 2200, rating: 4.5, reviews: 212, level: 'Beginner' },
  { id: 'lang-007', title: 'Public Speaking & Communication', department: 'Language & Humanities', description: 'Effective communication and presentation skills', duration: '8 weeks', tuition: 1900, rating: 4.8, reviews: 423, level: 'Beginner' },
  { id: 'lang-008', title: 'Linguistics', department: 'Language & Humanities', description: 'Language structure and linguistic analysis', duration: '10 weeks', tuition: 2300, rating: 4.4, reviews: 156, level: 'Intermediate' },

  // Sciences (7 courses)
  { id: 'sci-001', title: 'Biotechnology', department: 'Sciences', description: 'Genetic engineering and biotech applications', duration: '14 weeks', tuition: 4200, rating: 4.7, reviews: 289, level: 'Advanced' },
  { id: 'sci-002', title: 'Environmental Science', department: 'Sciences', description: 'Ecology, conservation, and environmental policy', duration: '12 weeks', tuition: 3100, rating: 4.6, reviews: 267, level: 'Intermediate' },
  { id: 'sci-003', title: 'Forensic Science', department: 'Sciences', description: 'Crime scene analysis and forensic techniques', duration: '12 weeks', tuition: 3300, rating: 4.8, reviews: 412, level: 'Intermediate' },
  { id: 'sci-004', title: 'Astronomy & Space Science', department: 'Sciences', description: 'Celestial bodies and space exploration', duration: '10 weeks', tuition: 2700, rating: 4.7, reviews: 334, level: 'Beginner' },
  { id: 'sci-005', title: 'Marine Biology', department: 'Sciences', description: 'Ocean ecosystems and marine life', duration: '12 weeks', tuition: 3000, rating: 4.6, reviews: 301, level: 'Intermediate' },
  { id: 'sci-006', title: 'Neuroscience Basics', department: 'Sciences', description: 'Brain function and neuroscience principles', duration: '12 weeks', tuition: 3200, rating: 4.8, reviews: 378, level: 'Intermediate' },
  { id: 'sci-007', title: 'Chemistry for Industry', department: 'Sciences', description: 'Industrial chemistry and applications', duration: '12 weeks', tuition: 3100, rating: 4.5, reviews: 245, level: 'Intermediate' },

  // Vocational & Technical (10 courses)
  { id: 'voc-001', title: 'Electrician Certification', department: 'Vocational & Technical', description: 'Electrical installation and safety certification', duration: '16 weeks', tuition: 3800, rating: 4.7, reviews: 412, level: 'Beginner' },
  { id: 'voc-002', title: 'HVAC Technician', department: 'Vocational & Technical', description: 'Heating, ventilation, and air conditioning', duration: '14 weeks', tuition: 3400, rating: 4.6, reviews: 345, level: 'Beginner' },
  { id: 'voc-003', title: 'Automotive Technology', department: 'Vocational & Technical', description: 'Vehicle maintenance and repair technology', duration: '16 weeks', tuition: 3600, rating: 4.7, reviews: 478, level: 'Beginner' },
  { id: 'voc-004', title: 'Welding Technology', department: 'Vocational & Technical', description: 'Metal fabrication and welding techniques', duration: '12 weeks', tuition: 2900, rating: 4.6, reviews: 312, level: 'Beginner' },
  { id: 'voc-005', title: 'Construction Management', department: 'Vocational & Technical', description: 'Building construction and project oversight', duration: '14 weeks', tuition: 3500, rating: 4.5, reviews: 267, level: 'Intermediate' },
  { id: 'voc-006', title: 'Culinary Arts', department: 'Vocational & Technical', description: 'Professional cooking and culinary techniques', duration: '16 weeks', tuition: 3200, rating: 4.8, reviews: 523, level: 'Beginner' },
  { id: 'voc-007', title: 'Cosmetology & Beauty Therapy', department: 'Vocational & Technical', description: 'Beauty services and cosmetology certification', duration: '14 weeks', tuition: 2800, rating: 4.7, reviews: 401, level: 'Beginner' },
  { id: 'voc-008', title: 'Real Estate Management', department: 'Vocational & Technical', description: 'Property management and real estate practices', duration: '10 weeks', tuition: 2400, rating: 4.5, reviews: 289, level: 'Beginner' },
  { id: 'voc-009', title: 'Event Planning & Management', department: 'Vocational & Technical', description: 'Event organization and management', duration: '10 weeks', tuition: 2300, rating: 4.6, reviews: 334, level: 'Beginner' },
  { id: 'voc-010', title: 'Digital Media Production', department: 'Vocational & Technical', description: 'Digital content creation and production', duration: '12 weeks', tuition: 2700, rating: 4.7, reviews: 367, level: 'Beginner' },
]

export function getCoursesByDepartment(department: string): Course[] {
  return courses.filter(course => course.department === department)
}
