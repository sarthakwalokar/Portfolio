export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  year: string;
  status?: string;
  category: string;
  tagline: string;
  description: string;
  tags: string[];
  thumbnail: string;
  logo: string;
  accentColor: string;
  client: string;
  role: string;
  timeline: string;
  metrics: ProjectMetric[];
  overview: string;
  challenge: string;
  approach: string;
  outcome: string;
  quote: {
    text: string;
    author: string;
    role: string;
  };
  keyScreens: {
    title: string;
    caption: string;
    image: string;
  }[];
}

export const HERO_PORTRAIT = "/hero-portrait.jpg";

export const TRUSTED_COMPANIES = [
  "Lumen",
  "Orbit",
  "Halcyon",
  "Northwind",
  "Vertex",
  "Polaris",
  "Kinetic",
  "Monarch",
  "Atlas",
  "Nimbus",
  "Quartz",
  "Helix",
  "Pulse",
  "Cascade",
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "bizflow",
    title: "BIZFLOW",
    year: "2026",
    category: "Business Management · Web Application",
    tagline: "Simplifying everyday business operations.",
    description:
      "An all-in-one business management platform designed to help small businesses manage daily operations, staff activities, billing, and customer engagement.",
    tags: ["Java", "Spring Boot", "PostgreSQL", "JWT"],
    thumbnail: "/projects/bizflow.jpg",
    logo: "",
    accentColor: "#8b7cff",
    client: "Small Business Operations",
    role: "Full-Stack Java Developer",
    timeline: "2026",
    metrics: [
      { value: "JWT", label: "Role-based authentication" },
      { value: "REST", label: "Modular Spring Boot APIs" },
      { value: "100%", label: "Unified billing & staff tracking" },
    ],
    overview:
      "BizFlow is an all-in-one business management web application built to streamline daily workflows for small businesses—bringing staff management, billing, and customer engagement into one organized dashboard.",
    challenge:
      "Small businesses often juggle spreadsheets and disconnected tools for tracking staff tasks, invoicing, and customer follow-ups, leading to errors and wasted time.",
    approach:
      "Built a structured backend with Java and Spring Boot backed by PostgreSQL, secured with JWT authentication, and paired with clean, responsive dashboards for real-time operational visibility.",
    outcome:
      "Delivered a reliable, scalable system where owners can oversee daily operations, generate billing records, and manage staff activities from a single workspace.",
    quote: {
      text: "BizFlow brings clarity to everyday business operations with clean architecture and an intuitive interface.",
      author: "Sarthak Walokar",
      role: "Creator, BizFlow",
    },
    keyScreens: [
      {
        title: "Operations & Billing Dashboard",
        caption: "Unified overview of daily activities, invoices, and customer records.",
        image: "/projects/bizflow.jpg",
      },
    ],
  },
  {
    slug: "hiresync",
    title: "HIRESYNC",
    year: "2025",
    category: "Recruitment · Web Application",
    tagline: "Making hiring more organized.",
    description:
      "A smart hiring platform connecting recruiters and candidates through job listings, applications, profile management, and recruitment workflows.",
    tags: ["Java", "JSP", "Servlets", "JDBC", "MySQL"],
    thumbnail: "/projects/hiresync.jpg",
    logo: "",
    accentColor: "#5ee7ff",
    client: "Recruitment Platform",
    role: "Java Web Developer",
    timeline: "2025",
    metrics: [
      { value: "2 Roles", label: "Recruiter & Candidate portals" },
      { value: "JDBC", label: "Structured MySQL persistence" },
      { value: "MVC", label: "JSP & Servlets architecture" },
    ],
    overview:
      "HireSync connects recruiters and job seekers in one structured web application—supporting job postings, candidate profile management, and end-to-end application tracking.",
    challenge:
      "Managing job listings and tracking applicant statuses across emails and spreadsheets creates bottlenecks for both recruiters and candidates.",
    approach:
      "Implemented an MVC web architecture using Java, JSP, and Servlets connected to a relational MySQL database via JDBC, ensuring clean separation between business logic, data access, and views.",
    outcome:
      "Created an organized recruitment workflow where recruiters can post roles and review applicants while candidates track their application status seamlessly.",
    quote: {
      text: "Structured recruitment workflows built on solid Java, JSP, Servlets, and MySQL fundamentals.",
      author: "Sarthak Walokar",
      role: "Creator, HireSync",
    },
    keyScreens: [
      {
        title: "Job Listings & Application Tracker",
        caption: "Organized recruitment pipeline connecting candidates and hiring teams.",
        image: "/projects/hiresync.jpg",
      },
    ],
  },
  {
    slug: "quiz-game",
    title: "QUIZ GAME",
    year: "2025",
    category: "Gaming · Interactive Application",
    tagline: "Making learning more engaging.",
    description:
      "An interactive quiz application where users can test their knowledge, answer questions, and challenge themselves through a simple gaming experience.",
    tags: ["Java", "OOP", "Problem Solving"],
    thumbnail: "/projects/quiz-game.jpg",
    logo: "",
    accentColor: "#ffc46b",
    client: "Interactive Learning",
    role: "Java Developer",
    timeline: "2025",
    metrics: [
      { value: "OOP", label: "Clean object-oriented design" },
      { value: "Instant", label: "Real-time score feedback" },
      { value: "Modular", label: "Extensible question bank" },
    ],
    overview:
      "Quiz Game turns self-assessment into a fast, engaging experience—allowing users to test their knowledge across topics with instant scoring and challenge rounds.",
    challenge:
      "Traditional practice sheets feel repetitive and lack immediate feedback to keep learners motivated.",
    approach:
      "Designed using core Java and Object-Oriented Programming principles to keep question models, scoring logic, and game state clean, modular, and easy to extend.",
    outcome:
      "Built a responsive, lightweight interactive quiz experience that reinforces problem-solving and makes learning enjoyable.",
    quote: {
      text: "Clean object-oriented Java logic powering an engaging, straightforward quiz experience.",
      author: "Sarthak Walokar",
      role: "Creator, Quiz Game",
    },
    keyScreens: [
      {
        title: "Interactive Question & Score Flow",
        caption: "Simple, distraction-free quiz gameplay with immediate feedback.",
        image: "/projects/quiz-game.jpg",
      },
    ],
  },
  {
    slug: "nutriplan",
    title: "NUTRIPLAN",
    year: "2026",
    status: "Under Development",
    category: "HealthTech · Web Application",
    tagline: "Making healthy choices easier.",
    description:
      "A diet planning application designed to help users explore personalized meal plans, manage nutrition goals, and build healthier eating habits.",
    tags: ["Java", "Spring Boot", "MySQL", "HTML", "CSS", "JavaScript"],
    thumbnail: "/projects/nutriplan.jpg",
    logo: "",
    accentColor: "#ff6bb5",
    client: "Health & Nutrition",
    role: "Full-Stack Developer",
    timeline: "2026",
    metrics: [
      { value: "Spring Boot", label: "Backend REST services" },
      { value: "MySQL", label: "Meal & nutrition database" },
      { value: "Responsive", label: "HTML, CSS & JS UI" },
    ],
    overview:
      "NutriPlan helps users discover balanced, personalized meal plans, track daily nutrition targets, and build sustainable healthy eating habits without complexity.",
    challenge:
      "Many nutrition apps overwhelm users with dense calorie tables instead of actionable, easy-to-follow daily meal plans.",
    approach:
      "Combined a Java Spring Boot and MySQL backend with a clean HTML, CSS, and JavaScript frontend to deliver personalized meal recommendations and goal tracking.",
    outcome:
      "Created an approachable, user-friendly health web application that makes planning nutritious meals simple and consistent.",
    quote: {
      text: "NutriPlan pairs practical Spring Boot APIs with a calm, user-friendly nutrition interface.",
      author: "Sarthak Walokar",
      role: "Creator, NutriPlan",
    },
    keyScreens: [
      {
        title: "Personalized Meal & Nutrition Planner",
        caption: "Daily meal plans and nutrition goal tracking in a clean web interface.",
        image: "/projects/nutriplan.jpg",
      },
    ],
  },
];

export const ABOUT_STATS: {
  value: string;
  label: string;
  sublabel?: string;
  color: string;
}[] = [
  { value: "4+", label: "Projects Built", color: "#8b7cff" },
  { value: "5+", label: "Technologies", color: "#5ee7ff" },
  {
    value: "9.37",
    label: "CGPA · BCA",
    sublabel: "G H Raisoni SkillTech University",
    color: "#ff6bb5",
  },
  { value: "∞", label: "Always Learning", color: "#ffc46b" },
];

export const SERVICES = [
  {
    title: "Backend Development",
    description:
      "Building reliable backend applications using Java and Spring Boot, with a focus on clean logic and structured architecture.",
    tags: ["Java", "Spring Boot", "JDBC", "REST APIs"],
    glowColors: ["#8b7cff", "#5ee7ff"],
    iconType: "backend" as const,
  },
  {
    title: "Web Application Development",
    description:
      "Creating responsive, user-friendly web applications by connecting frontend interfaces with backend functionality.",
    tags: ["HTML & CSS", "JavaScript", "JSP & Servlets"],
    glowColors: ["#ff6bb5", "#ffc46b"],
    iconType: "web" as const,
  },
  {
    title: "Database Management",
    description:
      "Designing structured databases, managing relationships, and writing efficient queries for data-driven applications.",
    tags: ["MySQL", "SQL", "Database Design", "JDBC"],
    glowColors: ["#5ee7ff", "#8b7cff"],
    iconType: "database" as const,
  },
  {
    title: "API Integration & Deployment",
    description:
      "Connecting application services, implementing authentication, testing APIs, and deploying applications for real-world use.",
    tags: ["REST APIs", "JWT", "Postman", "Git & GitHub", "Deployment"],
    glowColors: ["#ffc46b", "#ff6bb5"],
    iconType: "api" as const,
  },
];

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Explore",
    description:
      "Understanding requirements, exploring ideas, and identifying real-world problems.",
  },
  {
    number: "02",
    title: "Develop",
    description:
      "Planning database structures, writing Java code, and building application logic.",
  },
  {
    number: "03",
    title: "Integrate",
    description:
      "Connecting APIs, databases, and frontend interfaces to create functional applications.",
  },
  {
    number: "04",
    title: "Deliver",
    description:
      "Testing, debugging, deployment, and continuously improving the final product.",
  },
];

export const EXPERIENCES = [
  {
    monogram: "B",
    role: "Bachelor of Computer Applications",
    current: false,
    companyLine: "BCA · G H Raisoni SkillTech University",
    description: "CGPA: 9.37",
    tags: ["BCA", "Computer Applications"],
    period: "EDUCATION",
    duration: "9.37 CGPA",
  },
  {
    monogram: "J",
    role: "Java & Programming",
    current: false,
    companyLine: "Core Foundations",
    description:
      "Strengthened programming fundamentals, OOP concepts, JDBC, SQL, Servlets and JSP.",
    tags: ["Java", "OOP", "JDBC", "SQL", "Servlets", "JSP"],
    period: "FOUNDATIONS",
    duration: "Core Java",
  },
  {
    monogram: "P",
    role: "Project Development",
    current: false,
    companyLine: "Hands-on Applications",
    description:
      "Built projects like HireSync, BizFlow and Quiz Game, gaining hands-on experience in application development.",
    tags: ["HireSync", "BizFlow", "Quiz Game"],
    period: "PROJECTS",
    duration: "4+ Built",
  },
  {
    monogram: "W",
    role: "Backend & Web Development",
    current: false,
    companyLine: "Full-Stack Exploration",
    description:
      "Exploring Spring Boot, REST APIs, database integration and modern frontend development through practical projects.",
    tags: ["Spring Boot", "REST APIs", "Database Integration", "Frontend"],
    period: "WEB & API",
    duration: "Full-Stack",
  },
  {
    monogram: "C",
    role: "Current Focus",
    current: true,
    companyLine: "Career & Skill Growth",
    description:
      "Improving Java, DSA, Spring Boot, frontend development and problem-solving skills while preparing for professional opportunities.",
    tags: ["Java", "DSA", "Spring Boot", "Problem Solving"],
    period: "CURRENT",
    duration: "Ongoing",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "“Arvent turned a cluttered product into something our patients actually enjoy opening. Engagement jumped within weeks of launch.”",
    name: "Mei Tanaka",
    role: "Head of Product, Vitalora",
    avatar:
      "https://framerusercontent.com/images/XaVZbLMy3hTXqy3jk8Grjf2HKc.jpg?width=400&height=400",
  },
  {
    quote:
      "“Rare mix of strategic thinking and obsessive craft. Arvent asked the questions nobody else did, and the work was better for it.”",
    name: "Jonas Weber",
    role: "CEO, Aurelia",
    avatar:
      "https://framerusercontent.com/images/s88BUj0WyEFZ0fL1cigTW6ETzcs.jpg?width=400&height=406",
  },
  {
    quote:
      "“Our design system finally feels like one product. Six teams, one language. Arvent made the rollout painless.”",
    name: "Priya Raman",
    role: "Design Director, Forma",
    avatar:
      "https://framerusercontent.com/images/sRlDdH9kCSiZebEach0FtBpuc.jpg?width=400&height=420",
  },
  {
    quote:
      "“Working with Arvent felt like hiring a design lead and a product strategist in one. Our roadmap got sharper overnight.”",
    name: "Daniel Kim",
    role: "VP Product, Wayfarer",
    avatar:
      "https://framerusercontent.com/images/7lZMOGsS7WhC57Omz2lm2z2ObIc.jpg?width=400&height=400",
  },
  {
    quote:
      "“The Nooma booking flow is still the first thing guests compliment. Calm, precise and unmistakably ours.”",
    name: "Yuki Sato",
    role: "Founder, Nooma",
    avatar:
      "https://framerusercontent.com/images/7G7dTDKXDkTuSk2nPYwk6bsphk.jpg?width=400&height=400",
  },
  {
    quote:
      "“Monograph went from idea to 12k teams on the back of a product people genuinely love using every day.”",
    name: "Tomás Rivera",
    role: "Co-founder, Monograph",
    avatar:
      "https://framerusercontent.com/images/wSlMUg6fQrCk5Hk819YLcw8uyuo.jpg?width=400&height=414",
  },
];

export const TOOLS = [
  {
    name: "Java",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg",
  },
  {
    name: "JavaScript",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
  },
  {
    name: "HTML5",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
  },
  {
    name: "CSS3",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg",
  },
  {
    name: "Spring Boot",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg",
  },
  {
    name: "MySQL",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg",
  },
  {
    name: "PostgreSQL",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
  },
  {
    name: "JDBC",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg",
  },
  {
    name: "JSP",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg",
  },
  {
    name: "Servlets",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tomcat/tomcat-original.svg",
  },
  {
    name: "Git",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
  },
  {
    name: "GitHub",
    icon: "github-inline",
  },
  {
    name: "VS Code",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg",
  },
  {
    name: "IntelliJ IDEA",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/intellij/intellij-original.svg",
  },
  {
    name: "Eclipse",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/eclipse/eclipse-original.svg",
  },
  {
    name: "Postman",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg",
  },
];
