export const portfolioData = {
  // Personal Information
  personal: {
    name: "Alex Chen",
    title: "Full Stack Developer",
    tagline: "Crafting digital experiences with passion and precision",
    description: "I'm a passionate full-stack developer with 5+ years of experience building scalable web applications. I specialize in React, Next.js, and Node.js, with a keen eye for design and user experience.",
    avatar: "/api/placeholder/150/150",
    email: "alex.chen@example.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    languages: ["English", "Mandarin", "Spanish"],
  },

  // Social Links
  social: {
    github: "https://github.com/alexchen",
    linkedin: "https://linkedin.com/in/alexchen",
    twitter: "https://twitter.com/alexchen_dev",
    instagram: "https://instagram.com/alexchen",
    website: "https://alexchen.dev",
  },

  // About Section
  about: {
    title: "About Me",
    bio: "I'm a creative developer who bridges the gap between design and technology. My journey in web development started 5 years ago, and since then, I've been passionate about creating meaningful digital experiences that make a difference.",
    story: "From building my first website with HTML and CSS to architecting complex full-stack applications, my journey has been driven by curiosity and a desire to solve real-world problems through code. I believe in writing clean, maintainable code and creating user interfaces that are both beautiful and functional.",
    interests: [
      "Open Source Contributions",
      "UI/UX Design",
      "Cloud Architecture",
      "Machine Learning",
      "Mobile Development",
      "DevOps",
    ],
  },

  // Skills
  skills: {
    categories: [
      {
        name: "Frontend",
        items: [
          { name: "React", level: 95 },
          { name: "Next.js", level: 90 },
          { name: "TypeScript", level: 85 },
          { name: "Tailwind CSS", level: 88 },
          { name: "Vue.js", level: 75 },
          { name: "GraphQL", level: 80 },
        ],
      },
      {
        name: "Backend",
        items: [
          { name: "Node.js", level: 90 },
          { name: "Python", level: 85 },
          { name: "PostgreSQL", level: 80 },
          { name: "MongoDB", level: 85 },
          { name: "Redis", level: 75 },
          { name: "Docker", level: 70 },
        ],
      },
      {
        name: "Tools & Others",
        items: [
          { name: "Git", level: 95 },
          { name: "AWS", level: 80 },
          { name: "Figma", level: 85 },
          { name: "Jest", level: 80 },
          { name: "Webpack", level: 75 },
          { name: "CI/CD", level: 85 },
        ],
      },
    ],
  },

  // Experience
  experience: [
    {
      id: 1,
      company: "TechCorp Solutions",
      position: "Senior Full Stack Developer",
      period: "2022 - Present",
      location: "San Francisco, CA",
      description: "Leading development of enterprise-scale web applications using React, Next.js, and Node.js. Mentoring junior developers and implementing best practices.",
      achievements: [
        "Reduced application load time by 40% through optimization",
        "Led a team of 5 developers on a major project",
        "Implemented CI/CD pipeline reducing deployment time by 60%",
      ],
      technologies: ["React", "Next.js", "Node.js", "PostgreSQL", "AWS"],
    },
    {
      id: 2,
      company: "Digital Innovations Inc",
      position: "Full Stack Developer",
      period: "2020 - 2022",
      location: "Austin, TX",
      description: "Developed and maintained multiple web applications for various clients. Focused on creating responsive and user-friendly interfaces.",
      achievements: [
        "Built 15+ client websites and applications",
        "Improved code quality through testing and documentation",
        "Collaborated with design team to implement pixel-perfect UIs",
      ],
      technologies: ["Vue.js", "Node.js", "MongoDB", "Tailwind CSS"],
    },
    {
      id: 3,
      company: "StartUp Hub",
      position: "Junior Developer",
      period: "2019 - 2020",
      location: "Remote",
      description: "Started my professional journey working on various startup projects. Gained hands-on experience with modern web technologies.",
      achievements: [
        "Contributed to 3 successful product launches",
        "Learned agile development methodologies",
        "Participated in code reviews and pair programming",
      ],
      technologies: ["React", "JavaScript", "CSS", "Firebase"],
    },
  ],

  // Education
  education: [
    {
      id: 1,
      institution: "University of California, Berkeley",
      degree: "Bachelor of Science in Computer Science",
      period: "2015 - 2019",
      location: "Berkeley, CA",
      description: "Graduated Magna Cum Laude with a GPA of 3.8/4.0. Relevant coursework included Data Structures, Algorithms, Web Development, and Database Systems.",
      achievements: [
        "Dean's List for 6 semesters",
        "President of Web Development Club",
        "Teaching Assistant for Introduction to Programming",
      ],
    },
  ],

  // Projects
  projects: [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "A full-featured e-commerce platform with real-time inventory management, payment processing, and admin dashboard.",
      image: "/api/placeholder/600/400",
      technologies: ["Next.js", "React", "Node.js", "PostgreSQL", "Stripe"],
      features: [
        "User authentication and authorization",
        "Product catalog with search and filtering",
        "Shopping cart and checkout process",
        "Order tracking and history",
        "Admin dashboard for inventory management",
      ],
      liveUrl: "https://ecommerce-demo.vercel.app",
      githubUrl: "https://github.com/alexchen/ecommerce-platform",
      featured: true,
    },
    {
      id: 2,
      title: "Task Management App",
      description: "A collaborative task management application with real-time updates, team collaboration features, and project tracking.",
      image: "/api/placeholder/600/400",
      technologies: ["React", "TypeScript", "Node.js", "Socket.io", "MongoDB"],
      features: [
        "Real-time collaboration",
        "Drag and drop interface",
        "Team workspaces",
        "Progress tracking and analytics",
        "Mobile responsive design",
      ],
      liveUrl: "https://taskmanager-demo.vercel.app",
      githubUrl: "https://github.com/alexchen/task-manager",
      featured: true,
    },
    {
      id: 3,
      title: "Weather Dashboard",
      description: "A beautiful weather dashboard with detailed forecasts, interactive maps, and location-based weather data.",
      image: "/api/placeholder/600/400",
      technologies: ["Vue.js", "Tailwind CSS", "OpenWeather API", "Chart.js"],
      features: [
        "Current weather conditions",
        "7-day weather forecast",
        "Interactive weather maps",
        "Location search and save",
        "Weather alerts and notifications",
      ],
      liveUrl: "https://weather-dashboard-demo.vercel.app",
      githubUrl: "https://github.com/alexchen/weather-dashboard",
      featured: false,
    },
    {
      id: 4,
      title: "Social Media Analytics",
      description: "Analytics dashboard for social media metrics with data visualization and reporting features.",
      image: "/api/placeholder/600/400",
      technologies: ["React", "D3.js", "Node.js", "Express", "PostgreSQL"],
      features: [
        "Multi-platform social media integration",
        "Real-time analytics dashboard",
        "Custom report generation",
        "Data export functionality",
        "Trend analysis and insights",
      ],
      liveUrl: "https://social-analytics-demo.vercel.app",
      githubUrl: "https://github.com/alexchen/social-analytics",
      featured: false,
    },
    {
      id: 5,
      title: "Portfolio Website Template",
      description: "A modern, responsive portfolio website template with dark theme and glow effects, built with Next.js and Tailwind CSS.",
      image: "/api/placeholder/600/400",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
      features: [
        "Modern dark theme design",
        "Responsive layout",
        "Smooth animations and transitions",
        "Contact form integration",
        "SEO optimized",
      ],
      liveUrl: "https://portfolio-template-demo.vercel.app",
      githubUrl: "https://github.com/alexchen/portfolio-template",
      featured: true,
    },
    {
      id: 6,
      title: "Blog Platform",
      description: "A full-featured blogging platform with markdown support, commenting system, and content management.",
      image: "/api/placeholder/600/400",
      technologies: ["Next.js", "MDX", "Prisma", "PostgreSQL", "Tailwind CSS"],
      features: [
        "Markdown editor with live preview",
        "Comment system with threading",
        "Category and tag management",
        "Search functionality",
        "RSS feed generation",
      ],
      liveUrl: "https://blog-platform-demo.vercel.app",
      githubUrl: "https://github.com/alexchen/blog-platform",
      featured: false,
    },
  ],

  // Contact Information
  contact: {
    title: "Get In Touch",
    description: "I'm always interested in hearing about new projects and opportunities. Whether you have a question or just want to say hi, feel free to reach out!",
    email: "alex.chen@example.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    availability: "Open to freelance and full-time opportunities",
    form: {
      name: "Your Name",
      email: "Your Email",
      subject: "Subject",
      message: "Your Message",
      submit: "Send Message",
    },
  },

  // Navigation
  navigation: [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Projects", href: "/projects" },
    { name: "Contact", href: "/contact" },
  ],

  // Footer
  footer: {
    copyright: `© ${new Date().getFullYear()} Alex Chen. All rights reserved.`,
    builtWith: "Built with Next.js, TypeScript, and Tailwind CSS",
  },
};