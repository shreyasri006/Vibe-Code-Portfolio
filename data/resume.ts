export interface Experience {
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  bullets: string[];
}

export interface Project {
  title: string;
  description: string;
  location: string;
  startDate: string;
  endDate: string;
  bullets: string[];
  techStack: string[];
  link?: string;
  demo?: string;
}

export interface Certification {
  name: string;
  date: string;
  details?: string;
}

export interface Skill {
  category: string;
  items: string[];
}

export interface ResumeData {
  personal: {
    name: string;
    title: string;
    summary: string;
    contact: {
      citizenship: string;
      location: string;
      phone: string;
      email: string;
    };
  };
  education: {
    institution: string;
    degree: string;
    minor?: string;
    gpa: string;
    location: string;
    expectedGraduation: string;
    coursework: string[];
  };
  experience: Experience[];
  projects: Project[];
  certifications: Certification[];
  skills: Skill[];
}

export const resumeData: ResumeData = {
  personal: {
    name: "SHREYAS SREENATH",
    title: "Full-Stack Engineer | AI Engineer | MLOps",
    summary: "Computer Science student at Purdue University specializing in AI/ML, full-stack development, and data engineering. Building intelligent systems and scalable applications.",
    contact: {
      citizenship: "US Citizen",
      location: "Los Angeles, California 91775",
      phone: "(626)-400-3662",
      email: "ssreenat@purdue.edu",
    },
  },
  education: {
    institution: "Purdue University",
    degree: "B.S. in Computer Science",
    minor: "ECE Artificial Intelligence / Machine Learning",
    gpa: "3.55/4.00",
    location: "West Lafayette, Indiana",
    expectedGraduation: "May 2028",
    coursework: [
      "Data Structures & Algorithms",
      "Computer Architecture",
      "Object Oriented Programming",
      "Advanced C",
      "Python for Data Science",
      "Linear Algebra",
      "Calculus",
    ],
  },
  experience: [
    {
      company: "Indiana University - Luddy School of Informatics",
      role: "Undergraduate Researcher",
      location: "Indianapolis, Indiana",
      startDate: "Sep 2025",
      endDate: "Present",
      bullets: [
        "Focus: Fine-tune multimodal LLMs for medical imaging, with focus on disease pattern recognition.",
      ],
    },
    {
      company: "The Data Mine (Corteva)",
      role: "Data Engineer",
      location: "Indianapolis, Indiana",
      startDate: "Aug 2025",
      endDate: "Present",
      bullets: [
        "Collaborated with Corteva Agriscience to build a chatbot using Wikipedia and online documents.",
        "Used R and Python to train the chatbot which is to help new coming formulation scientists.",
      ],
    },
    {
      company: "Troi-Nav",
      role: "Software Developer",
      location: "Indianapolis, Indiana",
      startDate: "July 2025",
      endDate: "Present",
      bullets: [
        "Developing REST APIs in Spring Boot and integrating MongoDB to support backend application features.",
        "Contributing with senior engineers on API design and database schema improvements to ensure scalability and performance.",
      ],
    },
    {
      company: "The Data Mine (V2x)",
      role: "Data Engineer",
      location: "Indianapolis, Indiana",
      startDate: "Aug 2024",
      endDate: "May 2025",
      bullets: [
        "Developed an LLM powered assistant using Llama 3.2 for troubleshooting and parsing aircraft manuals.",
        "Applied sentence embedding-based segmentation on 10k+ pages, improved hallucinations by 10%, while speeding up generation while maintaining full encryption of user data.",
        "Used Python, Machine Learning, and NLP to process thousands of technical documents, retrieval accuracy was estimated to improve by 90% and boosting efficiency by 150%.",
      ],
    },
  ],
  projects: [
    {
      title: "EchoChat - Social Media Project",
      description: "Created a social networking application with real-time messaging capabilities",
      location: "Indianapolis, Indiana",
      startDate: "Oct 2024",
      endDate: "Dec 2024",
      bullets: [
        "Created a social networking application with 4 members utilizing Java, Spring Framework, Swing, and MongoDB, with real-time messaging for 1K+ registered users (WebSockets, P95 delivery <300ms).",
        "Added user authentication using BCrypt hashing to secure sensitive data and reduce security risks.",
        "Created a modular backend with Spring Boot and JPA to improve API efficiency and reduce database query time.",
      ],
      techStack: ["Java", "Spring Boot", "Spring Framework", "MongoDB", "WebSockets", "Swing", "JPA", "BCrypt"],
    },
  ],
  certifications: [
    {
      name: "Computer Programming Advanced",
      date: "May 2023",
    },
    {
      name: "Computer Programming 2 Java",
      date: "May 2023",
      details: "Proficient in basic data structures, OOP, debugging, and teamwork.",
    },
    {
      name: "Computer Programming 1",
      date: "May 2022",
      details: "Skilled in IDEs, program development, and software ethics.",
    },
  ],
  skills: [
    {
      category: "Programming",
      items: ["Java", "C", "JavaScript", "Python", "R", "Assembly", "HTML", "CSS"],
    },
    {
      category: "Tools",
      items: ["IntelliJ IDEA", "Git/Github", "Jupyter Notebooks", "PyCharm", "Unix/Linux Terminal", "Vim"],
    },
    {
      category: "Frameworks / Technologies",
      items: ["Springboot", "MongoDB", "Bcrypt", "Swing", "JPA", "Llama 3.2", "NLP"],
    },
  ],
};

