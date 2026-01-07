const mongoose = require('mongoose');
const Scholarship = require('../models/Scholarship');

require('dotenv').config();

const scholarships = [
  {
    title: 'Merit Excellence Scholarship',
    description: 'A prestigious scholarship for students with exceptional academic achievements and demonstrated leadership skills.',
    amount: 10000,
    deadline: new Date('2026-06-30'),
    eligibility: {
      minGPA: 3.8,
      educationLevel: ['Bachelor', 'Master'],
      fieldOfStudy: ['Engineering', 'Computer Science', 'Mathematics'],
    },
    requirements: [
      'Minimum GPA of 3.8',
      'Complete application form',
      'Two recommendation letters',
      'Essay on academic goals',
    ],
    benefits: ['Full tuition coverage', 'Monthly stipend', 'Mentorship program'],
    provider: {
      name: 'Elite Education Foundation',
      website: 'www.eliteedu.org',
      contact: 'contact@eliteedu.org',
    },
    category: 'Merit-Based',
    featured: true,
    image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=400&h=300&fit=crop',
    awardCount: 15,
  },
  {
    title: 'STEM Future Leaders Scholarship',
    description: 'Support for students pursuing careers in Science, Technology, Engineering, and Mathematics fields.',
    amount: 8000,
    deadline: new Date('2026-05-15'),
    eligibility: {
      minGPA: 3.5,
      educationLevel: ['High School', 'Bachelor'],
      fieldOfStudy: ['Computer Science', 'Physics', 'Biology', 'Engineering'],
    },
    requirements: [
      'Enrollment in STEM program',
      'GPA 3.5 or higher',
      'Research proposal or project',
      'Letter of intent',
    ],
    benefits: ['Scholarship award', 'Summer internship opportunity', 'Career mentoring'],
    provider: {
      name: 'Tech Innovation Institute',
      website: 'www.techinnovate.edu',
      contact: 'scholarships@techinnovate.edu',
    },
    category: 'STEM',
    featured: true,
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop',
    awardCount: 25,
  },
  {
    title: 'Need-Based Educational Grant',
    description: 'Financial assistance for deserving students from underprivileged backgrounds.',
    amount: 5000,
    deadline: new Date('2026-07-20'),
    eligibility: {
      minGPA: 2.5,
      educationLevel: ['High School', 'Bachelor'],
      fieldOfStudy: [],
    },
    requirements: [
      'Demonstrate financial need',
      'Complete FAFSA',
      'Financial aid form',
      'GPA 2.5 or above',
    ],
    benefits: ['Direct financial aid', 'Access to financial counseling'],
    provider: {
      name: 'Community Education Fund',
      website: 'www.communityed.org',
      contact: 'grants@communityed.org',
    },
    category: 'Need-Based',
    featured: true,
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=400&h=300&fit=crop',
    awardCount: 50,
  },
  {
    title: 'Arts & Creative Excellence Award',
    description: 'Recognition and support for talented students in visual arts, music, and performing arts.',
    amount: 6000,
    deadline: new Date('2026-04-30'),
    eligibility: {
      minGPA: 2.8,
      educationLevel: ['High School', 'Bachelor', 'Master'],
      fieldOfStudy: ['Fine Arts', 'Music', 'Theater', 'Dance', 'Film'],
    },
    requirements: [
      'Portfolio of artwork',
      'Video or audio samples',
      'Statement of artistic vision',
      'Two references from instructors',
    ],
    benefits: ['Financial award', 'Gallery exhibition', 'Networking opportunities'],
    provider: {
      name: 'Creative Arts Foundation',
      website: 'www.creativearts.org',
      contact: 'awards@creativearts.org',
    },
    category: 'Arts',
    featured: true,
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop',
    awardCount: 10,
  },
  {
    title: 'Athletic Excellence Scholarship',
    description: 'Scholarship for student-athletes maintaining academic excellence while competing at collegiate level.',
    amount: 7500,
    deadline: new Date('2026-05-01'),
    eligibility: {
      minGPA: 3.0,
      educationLevel: ['High School', 'Bachelor'],
      fieldOfStudy: [],
    },
    requirements: [
      'Participation in collegiate sports',
      'Maintain minimum GPA of 3.0',
      'Coach recommendation',
      'Athletic and academic records',
    ],
    benefits: ['Athletic scholarship', 'Academic support', 'Sports equipment allowance'],
    provider: {
      name: 'National Sports Foundation',
      website: 'www.sportsfounder.org',
      contact: 'athletic@sportsfounder.org',
    },
    category: 'Athletic',
    featured: true,
    image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&h=300&fit=crop',
    awardCount: 20,
  },
  {
    title: 'Environmental Science Scholarship',
    description: 'Support for students committed to environmental conservation and sustainable development.',
    amount: 5500,
    deadline: new Date('2026-06-15'),
    eligibility: {
      minGPA: 3.2,
      educationLevel: ['Bachelor', 'Master'],
      fieldOfStudy: ['Environmental Science', 'Ecology', 'Marine Biology', 'Climate Science'],
    },
    requirements: [
      'Major in environmental-related field',
      'GPA 3.2 or higher',
      'Environmental project or research',
      'Commitment letter to sustainability',
    ],
    benefits: ['Scholarship funds', 'Research opportunity', 'Internship placement'],
    provider: {
      name: 'Green Earth Initiative',
      website: 'www.greenearthinitiative.org',
      contact: 'scholarships@greenearth.org',
    },
    category: 'STEM',
    featured: false,
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=300&fit=crop',
    awardCount: 12,
  },
  {
    title: 'First Generation Student Scholarship',
    description: 'Dedicated support for first-generation college students pursuing higher education.',
    amount: 4500,
    deadline: new Date('2026-08-01'),
    eligibility: {
      minGPA: 2.5,
      educationLevel: ['High School', 'Bachelor'],
      fieldOfStudy: [],
    },
    requirements: [
      'First generation student (parents without bachelor degree)',
      'GPA 2.5 or above',
      'Essay on educational journey',
      'Proof of first-generation status',
    ],
    benefits: ['Educational funding', 'Mentorship program', 'Career development workshops'],
    provider: {
      name: 'First Generation Foundation',
      website: 'www.firstgenfoundation.org',
      contact: 'support@firstgenfoundation.org',
    },
    category: 'Other',
    featured: false,
    image: 'https://images.unsplash.com/photo-1427504494785-cdcdfeae56b0?w=400&h=300&fit=crop',
    awardCount: 30,
  },
  {
    title: 'Business Leadership Scholarship',
    description: 'For aspiring business leaders showing entrepreneurial spirit and business acumen.',
    amount: 9000,
    deadline: new Date('2026-05-20'),
    eligibility: {
      minGPA: 3.4,
      educationLevel: ['Bachelor', 'Master'],
      fieldOfStudy: ['Business Administration', 'Entrepreneurship', 'Economics', 'Finance'],
    },
    requirements: [
      'Business major or related field',
      'GPA 3.4 or higher',
      'Business plan or case study',
      'Leadership experience documentation',
    ],
    benefits: ['Scholarship award', 'Business conference access', 'Networking with entrepreneurs'],
    provider: {
      name: 'Business Excellence Foundation',
      website: 'www.businessexcellence.org',
      contact: 'scholarships@businessexcellence.org',
    },
    category: 'Merit-Based',
    featured: false,
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop',
    awardCount: 18,
  },
  {
    title: 'Healthcare Professions Scholarship',
    description: 'Supporting future healthcare professionals in medicine, nursing, and allied health fields.',
    amount: 12000,
    deadline: new Date('2026-06-10'),
    eligibility: {
      minGPA: 3.6,
      educationLevel: ['Bachelor', 'Master'],
      fieldOfStudy: ['Medicine', 'Nursing', 'Dentistry', 'Public Health', 'Pharmacy'],
    },
    requirements: [
      'Enrolled in healthcare program',
      'GPA 3.6 or higher',
      'Healthcare volunteer experience',
      'Statement of healthcare goals',
    ],
    benefits: ['Full tuition grant', 'Clinical rotation support', 'Professional development funds'],
    provider: {
      name: 'National Health Foundation',
      website: 'www.nationalhealthfoundation.org',
      contact: 'healthcare@nationalhealthfoundation.org',
    },
    category: 'STEM',
    featured: true,
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&h=300&fit=crop',
    awardCount: 22,
  },
  {
    title: 'International Student Excellence Award',
    description: 'Recognition for international students demonstrating exceptional academic and cultural contributions.',
    amount: 8500,
    deadline: new Date('2026-07-30'),
    eligibility: {
      minGPA: 3.7,
      educationLevel: ['Bachelor', 'Master'],
      fieldOfStudy: [],
    },
    requirements: [
      'International student status',
      'GPA 3.7 or higher',
      'Cultural contribution evidence',
      'Letter of intent from institution',
    ],
    benefits: ['Study abroad grant', 'Cultural exchange opportunities', 'Visa support'],
    provider: {
      name: 'Global Education Exchange',
      website: 'www.globaleducationexchange.org',
      contact: 'international@globaleducationexchange.org',
    },
    category: 'Merit-Based',
    featured: true,
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=300&fit=crop',
    awardCount: 16,
  },
  {
    title: 'Social Justice & Community Service Award',
    description: 'For students dedicated to social justice, community service, and making positive social impact.',
    amount: 6500,
    deadline: new Date('2026-06-25'),
    eligibility: {
      minGPA: 2.8,
      educationLevel: ['High School', 'Bachelor'],
      fieldOfStudy: ['Social Work', 'Political Science', 'Sociology', 'Law', 'Public Policy'],
    },
    requirements: [
      'Demonstrated community service',
      'Social justice project involvement',
      'Essay on social impact vision',
      'Community leader recommendation',
    ],
    benefits: ['Award funding', 'Internship in social organizations', 'Leadership training'],
    provider: {
      name: 'Social Justice Initiative',
      website: 'www.socialjusticeinitiative.org',
      contact: 'awards@socialjusticeinitiative.org',
    },
    category: 'Other',
    featured: true,
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=400&h=300&fit=crop',
    awardCount: 25,
  },
  {
    title: 'Women in STEM Empowerment Scholarship',
    description: 'Advancing gender diversity in STEM fields by supporting women pursuing science and technology careers.',
    amount: 7800,
    deadline: new Date('2026-08-15'),
    eligibility: {
      minGPA: 3.3,
      educationLevel: ['High School', 'Bachelor', 'Master'],
      fieldOfStudy: ['Computer Science', 'Engineering', 'Physics', 'Mathematics', 'Data Science'],
    },
    requirements: [
      'Identify as a woman',
      'GPA 3.3 or higher',
      'STEM field enrollment',
      'Essay on women in STEM goals',
    ],
    benefits: ['Scholarship award', 'Women in tech network access', 'Mentorship from industry leaders'],
    provider: {
      name: 'Women in Technology Foundation',
      website: 'www.womentechfoundation.org',
      contact: 'support@womentechfoundation.org',
    },
    category: 'STEM',
    featured: true,
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop',
    awardCount: 28,
  },
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');

    // Clear existing scholarships
    await Scholarship.deleteMany({});
    console.log('Cleared existing scholarships');

    // Insert new scholarships
    const result = await Scholarship.insertMany(scholarships);
    console.log(`${result.length} scholarships inserted successfully`);

    mongoose.connection.close();
    console.log('Database seeding completed');
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
