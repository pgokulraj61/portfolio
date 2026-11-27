/**
 * ============================================================================
 * PORTFOLIO DATA CONFIGURATION
 * ============================================================================
 */

export const portfolioData = {
  // 1. Hero / Main Homepage Details
  hero: {
    name: 'GOKUL RAJ P',
    role: 'Aspiring Full Stack Developer | Salesforce Developer',
    profileImage: '/profile.jpg',
  },

  // 2. About Me Section Details
  about: {
    badge: 'GET TO KNOW ME',
    tag: 'Salesforce Certified PD1',
    paragraphs: [
      'I am Gokul Raj P, a passionate Computer Science Engineering student with a strong interest in full stack development and emerging technologies. I enjoy building innovative applications, solving real-world problems, and exploring new technologies.',
      'I have knowledge of Java, Python, web development, database management, and Salesforce development. I have also completed the Salesforce Platform Developer I (PD1) certification.',
      'I am continuously improving my technical and problem-solving skills through practical projects and hands-on learning. My career goal is to become a skilled full stack developer and contribute to innovative technology solutions.',
    ],
  },

  // 3. Technical Skills
  skills: [
    {
      category: 'Salesforce Development',
      badge: 'Certified PD1',
      description: 'Enterprise CRM customizations, automated business flows, and component architecture.',
      items: [
        { name: 'Salesforce Platform Developer I (PD1)', level: 'Certified' },
        { name: 'Apex (Triggers, Classes, Batch)', level: 'Advanced' },
        { name: 'Lightning Web Components (LWC)', level: 'Advanced' },
        { name: 'Flow Builder & Process Automation', level: 'Proficient' },
        { name: 'SOQL / SOSL Queries', level: 'Advanced' },
        { name: 'Salesforce Admin & Security', level: 'Proficient' },
      ],
    },
    {
      category: 'Programming Languages',
      badge: 'Core Foundation',
      description: 'Strong foundation in object-oriented programming, data structures, and problem solving.',
      items: [
        { name: 'Java', level: 'Advanced' },
        { name: 'Python', level: 'Proficient' },
        { name: 'JavaScript (ES6+)', level: 'Advanced' },
        { name: 'SQL', level: 'Proficient' },
      ],
    },
    {
      category: 'Full Stack & Web Technologies',
      badge: 'Modern Web',
      description: 'Building responsive user interfaces, RESTful architectures, and dynamic web apps.',
      items: [
        { name: 'React.js', level: 'Advanced' },
        { name: 'Node.js & Express', level: 'Proficient' },
        { name: 'HTML5 & CSS3', level: 'Advanced' },
        { name: 'RESTful API Integration', level: 'Proficient' },
        { name: 'Responsive Web Design', level: 'Advanced' },
      ],
    },
    {
      category: 'Databases & Developer Tools',
      badge: 'Tools & DB',
      description: 'Database management systems, version control, and development environments.',
      items: [
        { name: 'MySQL', level: 'Proficient' },
        { name: 'MongoDB', level: 'Proficient' },
        { name: 'Git & GitHub', level: 'Advanced' },
        { name: 'VS Code & Salesforce CLI', level: 'Advanced' },
        { name: 'Postman API Testing', level: 'Proficient' },
      ],
    },
  ],

  // 4. Contact & Social Accounts Details
  contact: {
    email: 'pgokulraj493@gmail.com',
    whatsappNumber: '918825832857',
    githubUrl: 'https://github.com/pgokulraj61',
    instagramUrl: 'https://instagram.com/gokulraj45_palanivel',
    linkedinUrl: 'https://www.linkedin.com/in/gokul-raj-p-/',
    location: 'Ganapathy, Gandhipuram, Coimbatore - 641021',
  },

  // 5. Featured Projects
  projects: [
    {
      id: 1,
      title: 'Hostel Management System',
      category: 'Full Stack & Database',
      badge: 'Full Stack System',
      description: 
        'A comprehensive full-stack management platform designed to automate student room allocations, attendance/outpass records, fee processing, and administrative workflows.',
      longDescription:
        'The Hostel Management System is a centralized, digital administration platform designed to replace tedious manual ledger record-keeping in university hostels. It provides role-based portals for students, wardens, and administrators to track room capacities, fee clearances, complaint tickets, and daily attendance logs securely.',
      keyFeatures: [
        'Automated Room & Bed Allocation with Real-Time Capacity Monitoring',
        'Digital Outpass & Daily Attendance Tracking System',
        'Fee Payment Status Tracking and Automated Receipt Generation',
        'Student Grievance & Maintenance Request Ticketing Portal',
        'Multi-Tier Role-Based Access Control (Admin, Warden, and Students)',
        'Data Exporting & Administrative Analytics Reports'
      ],
      techStack: ['React.js', 'Java / Spring Boot', 'MySQL', 'RESTful APIs', 'CSS3'],
      githubUrl: 'https://github.com/pgokulraj61',
      liveUrl: '#',
    },
    {
      id: 2,
      title: 'Emotion Aware Adaptive Retrieval Framework for University Guidance',
      category: 'AI / Machine Learning & NLP',
      badge: 'AI & Adaptive Retrieval',
      description: 
        'An intelligent guidance framework that detects student emotional states from textual queries and adaptively retrieves personalized academic and career counseling resources.',
      longDescription:
        'This advanced research and development project introduces an Emotion-Aware Adaptive Retrieval Framework designed for higher-education university guidance. By integrating Natural Language Processing (NLP) with adaptive context retrieval (RAG), the system identifies the emotional tone (stress, confusion, ambition, uncertainty) of students and dynamically prioritizes academic regulations, counseling pathways, and personalized career roadmaps.',
      keyFeatures: [
        'Sentiment & Multi-Class Emotion Recognition from Student Inquiries',
        'Adaptive Information Retrieval Engine weighting query semantics with emotional urgency',
        'Contextual Knowledge Retrieval across university curriculum, syllabus, and career paths',
        'Empathetic Guidance Recommendation Engine delivering targeted advising steps',
        'Interactive Student Guidance Dashboard with Query Analytics',
        'Privacy-Preserving Architecture ensuring confidential student counseling data'
      ],
      techStack: ['Python', 'NLP / Transformers', 'Machine Learning', 'Vector Search / RAG', 'Flask / FastAPI', 'React.js'],
      githubUrl: 'https://github.com/pgokulraj61',
      liveUrl: '#',
    },
  ],
};
