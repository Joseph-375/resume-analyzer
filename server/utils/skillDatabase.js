/**
 * SKILL DATABASE
 * Comprehensive list of technical skills organized by category
 * Used for matching resume against job descriptions
 */

const skillDatabase = {
  // ==================== FRONTEND ====================
  frontend: {
    frameworks: [
      'React', 'Vue', 'Angular', 'Svelte', 'Next.js', 'Remix',
      'Gatsby', 'Nuxt', 'Ember', 'Backbone'
    ],
    languages: ['JavaScript', 'TypeScript', 'HTML', 'CSS', 'Sass', 'SCSS', 'Less'],
    libraries: [
      'Redux', 'Vuex', 'MobX', 'Recoil', 'Zustand', 'Context API',
      'jQuery', 'D3.js', 'Three.js', 'Babylon.js', 'Tailwind', 'Bootstrap',
      'Material-UI', 'Ant Design', 'Chakra UI', 'Styled-Components'
    ],
    tools: [
      'Webpack', 'Vite', 'Parcel', 'Rollup', 'Gulp', 'Grunt',
      'Babel', 'ESLint', 'Prettier', 'Figma', 'Adobe XD'
    ]
  },

  // ==================== BACKEND ====================
  backend: {
    runtimes: ['Node.js'],
    languages: ['JavaScript', 'Python', 'Java', 'C#', 'PHP', 'Ruby', 'Go', 'Rust', 'Kotlin'],
    frameworks: [
      'Express.js', 'Fastify', 'Hapi', 'Koa', 'Django', 'Flask', 'FastAPI',
      'Spring Boot', 'ASP.NET Core', 'Laravel', 'Ruby on Rails', 'Echo', 'Fiber'
    ],
    apis: ['REST API', 'GraphQL', 'SOAP', 'gRPC', 'WebSocket']
  },

  // ==================== DATABASE ====================
  database: {
    sql: [
      'SQL', 'MySQL', 'PostgreSQL', 'Oracle', 'SQL Server', 'MariaDB',
      'SQLite', 'MSSQL'
    ],
    nosql: [
      'MongoDB', 'Firebase', 'Firestore', 'DynamoDB', 'Cassandra',
      'Redis', 'CouchDB', 'Neo4j', 'Elasticsearch'
    ],
    orm: ['Sequelize', 'TypeORM', 'Prisma', 'SQLAlchemy', 'Hibernate', 'Mongoose']
  },

  // ==================== DEVOPS & CLOUD ====================
  devops: {
    cloud: [
      'AWS', 'Azure', 'Google Cloud', 'GCP', 'Heroku', 'DigitalOcean',
      'Linode', 'Vercel', 'Netlify', 'Railway'
    ],
    containerization: ['Docker', 'Kubernetes', 'Docker Compose', 'Podman'],
    cicd: ['GitHub Actions', 'GitLab CI', 'Jenkins', 'CircleCI', 'Travis CI', 'GitLab Runner'],
    monitoring: ['DataDog', 'New Relic', 'Sentry', 'Prometheus', 'Grafana', 'ELK Stack']
  },

  // ==================== VERSION CONTROL ====================
  versionControl: [
    'Git', 'GitHub', 'GitLab', 'Bitbucket', 'SVN', 'Mercurial'
  ],

  // ==================== TESTING ====================
  testing: {
    frameworks: [
      'Jest', 'Mocha', 'Jasmine', 'Vitest', 'Cypress', 'Playwright',
      'Selenium', 'TestNG', 'pytest', 'unittest', 'RSpec'
    ],
    types: ['Unit Testing', 'Integration Testing', 'E2E Testing', 'TDD', 'BDD']
  },

  // ==================== TOOLS & UTILITIES ====================
  tools: [
    'VS Code', 'Git', 'npm', 'yarn', 'pnpm', 'Postman', 'Insomnia',
    'Linux', 'Terminal', 'Bash', 'Shell', 'CMD', 'PowerShell'
  ],

  // ==================== CONCEPTS & METHODOLOGIES ====================
  concepts: [
    'MVC', 'MVVM', 'Clean Architecture', 'Microservices', 'Monolith',
    'SOLID', 'DRY', 'Design Patterns', 'Agile', 'Scrum', 'Kanban',
    'Responsive Design', 'Mobile-First', 'PWA', 'SEO', 'Accessibility'
  ]
};

/**
 * Flatten all skills into a single array
 * Used for quick lookup and matching
 */
const getAllSkills = () => {
  const allSkills = [];
  
  const flattenObject = (obj) => {
    for (const key in obj) {
      if (Array.isArray(obj[key])) {
        allSkills.push(...obj[key]);
      } else if (typeof obj[key] === 'object') {
        flattenObject(obj[key]);
      }
    }
  };

  flattenObject(skillDatabase);
  return [...new Set(allSkills)]; // Remove duplicates
};

/**
 * Normalize a skill string for matching
 * Converts to lowercase and removes special characters
 */
const normalizeSkill = (skill) => {
  return skill
    .toLowerCase()
    .trim()
    .replace(/[.,!?;:()[\]{}]/g, '')
    .replace(/\s+/g, ' ');
};

/**
 * Check if a skill exists in the database
 */
const isValidSkill = (skillText) => {
  const normalized = normalizeSkill(skillText);
  const allSkills = getAllSkills();
  return allSkills.some(skill => normalizeSkill(skill) === normalized);
};

/**
 * Get similar skills for a given text
 * Useful for finding variations (e.g., "js" -> "JavaScript")
 */
const findSimilarSkills = (skillText) => {
  const normalized = normalizeSkill(skillText);
  const allSkills = getAllSkills();
  
  return allSkills.filter(skill => {
    const skillNormalized = normalizeSkill(skill);
    
    // Exact match
    if (skillNormalized === normalized) return true;
    
    // Contains match
    if (skillNormalized.includes(normalized) || normalized.includes(skillNormalized)) {
      return true;
    }
    
    // Similar abbreviations (e.g., "js" for "JavaScript")
    if (normalized.length <= 3 && skillNormalized.split(' ').some(word => 
      word.startsWith(normalized.charAt(0)))) {
      return true;
    }
    
    return false;
  });
};

module.exports = {
  skillDatabase,
  getAllSkills,
  normalizeSkill,
  isValidSkill,
  findSimilarSkills
};
