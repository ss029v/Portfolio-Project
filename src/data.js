import { Server, Code, Database } from 'lucide-react';

export const PERSONAL_DETAILS = {
  name: "Shreyash Vairagade",
  role: "Full Stack Java Developer",
  
  hero: {
    status: "Available for Immediate Joining",
    titleLine1: "Building",
    titleHighlight: "Robust Backends",
    titleSuffix: "& Smooth UIs",
    description: "A Full Stack Java Developer focused on writing clean, efficient code and building scalable web applications.",
    btnPrimary: "View Work",
    btnSecondary: "Contact Me"
  },

  about: {
    heading: "Summary",
    
    bio: "Java Full Stack Developer skilled in Spring Boot, React.js, JSP/Servlets, and MySQL with hands-on internship experience delivering scalable end-to-end web applications. Strong in REST API development, authentication, UI engineering, and deploying applications using Docker, Maven, and cloud platforms. Passionate about clean code, problem-solving, and full-stack application design.",
    stats: {
      expValue: "Entry-Level",
      expLabel: "Perspective",
      projValue: "3+",
      projLabel: "Projects"
    }
  },

  contact: {
    heading: "Let's Work Together",
    subHeading: "I'm currently looking for new opportunities as a Full Stack Java Developer. Send me a message and let's connect.",
    email: "shreyashvairagadeofficial29@gmail.com",
    linkedin: "https://www.linkedin.com/in/shreyash-vairagade/",
    linkedinLabel: "Linkedin",
    github: "https://github.com/ss029v",
    githubLabel: "github"
  }
};

export const SKILLS = {
  Backend: {
    icon: Server,
    items: [
      { name: 'Java', level: 'Advanced' },
      { name: 'SQL', level: 'Intermediate' },
      { name: 'Spring Boot', level: 'Advanced' },
      { name: 'Spring Security', level: 'Basics' },
      { name: 'Spring MVC', level: 'Intermediate' },
      { name: 'Hibernate/JPA', level: 'Intermediate' },
      { name: 'JDBC', level: 'Advanced' },
      { name: 'Servlets', level: 'Intermediate' },
      { name: 'JSP', level: 'Intermediate' },
      { name: 'Thymeleaf', level: 'Intermediate' },
      { name: 'REST API', level: 'Intermediate' },
      { name: 'JSON', level: 'Intermediate' },
      { name: 'JWT', level: 'Basics' },
      { name: 'JUnit', level: 'Basics' }
    ]
  },
  Frontend: {
    icon: Code,
    items: [
      { name: 'React.js', level: 'Intermediate' },
      { name: 'Tailwind CSS', level: 'Advanced' },
      { name: 'Bootstrap', level: 'Basics' },
      { name: 'JavaScript (ES6+)', level: 'Intermediate' },
      { name: 'HTML5', level: 'Advanced' },
      { name: 'CSS', level: 'Advanced' }
    ]
  },
  DevOps: {
    icon: Database,
    items: [
      { name: 'Docker', level: 'Basics' },
      { name: 'Git', level: 'Advanced' },
      { name: 'Maven', level: 'Intermediate' },
      { name: 'Jenkin', level: 'Intermediate' },
      { name: 'Postman', level: 'Intermediate' },
      { name: 'MySql', level: 'Intermediate' },
    ]
  }
};

export const PROJECTS = [
  {
    id: 1,
    title: "Notes Application",
    tagline: "Secure, Full-Stack Notes Application built with Spring Boot and React.",
    description: "Developed a secure, full-stack Notes Management Application utilizing Java Spring Boot to build robust RESTful APIs and React.js with Tailwind CSS for a responsive user interface. The system features JWT authentication with role-based access (Admin/User), secure data handling via BCrypt encryption, and persistent storage managed by MySQL and JPA/Hibernate. This project demonstrates expertise across the entire development lifecycle, from designing efficient backend services and CRUD operations to creating dynamic frontend experiences and preparing for deployment using Maven and Docker.",
    tech: ["Java", "Spring Boot", "Spring Security", "JWT", "JPA/Hibernate", "MySQL", "React", "Tailwind CSS", "JS", "Git/GitHub", "Maven", "Docker"],
    github: "https://github.com/ss029v/Note-Web-Application",
    live: "https://notes-app-net.netlify.app/"
  },
  {
    id: 2,
    title: "Doctor-Patient Portal",
    tagline: "Secure Healthcare Management System with Role-Based Access",
    description: "Engineered a robust healthcare platform facilitating interaction between patients, doctors, and admins. Features include secure authentication, appointment scheduling, and dynamic dashboards. Fully containerized with Docker for scalable cloud deployment.",
    tech: ["Java", "JSP & Servlets", "MySQL", "JDBC", "Docker", "Render"],
    github: "https://github.com/ss029v/Healthcare-Management-Application",  
    live: "https://doctor-patient-portal-08hh.onrender.com/"
  }
];

export const TIMELINE = [
  { year: "Expected Graduation: 2026", title: "Master of Computer Applications (MCA) — Pursuing", subtitle: "Chandigarh University", desc: "Pursuing MCA to strengthen my technical foundation and advanced software development skills." },
  { year: "Sept 2024 – Mar 2025", title: " Java Full Stack Developer Intern", subtitle: "QEdge Technologies, Hyderabad", desc: "Developed RESTful APIs with Java Spring Boot and built responsive UIs using React. Implemented authentication and supported cloud deployment." },
  { year: "2024", title: "Bachelor of Computer Applications (BCA)", subtitle: "Gondwana University", desc: "Strong Foundation in Computing Principles." },
];