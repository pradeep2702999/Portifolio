import {
  FaGithub, FaLinkedin, FaEnvelope, FaCode, FaDatabase, FaNodeJs, FaTerminal, FaBrain, FaLaptopCode
} from "react-icons/fa";
import { SiLeetcode, SiTypescript, SiVercel, SiPostgresql, SiPostman, SiMongodb, SiExpress, SiTensorflow, SiPython, SiCplusplus, SiFlask, SiSqlite, SiMysql, SiReact, SiTailwindcss, SiGit, SiLinux, SiHtml5, SiCss, SiJavascript, SiPandas, SiNumpy, SiScikitlearn, SiKeras } from "react-icons/si";
import { DiVisualstudio } from "react-icons/di";
import hackathonImg1 from "../assets/hackathon_1.png";

export const heroData = {
  name: "Pradeep Kattamuri",
  title: "Computer Science Student",
  typingRoles: [
    "Computer Science Student",
    "C++ Developer",
    "Python Developer",
    "AI & Machine Learning Enthusiast",
    "Problem Solver"
  ],
  description: "Building scalable web applications and exploring Artificial Intelligence to solve real-world problems. Passionate about creating impactful software through modern technologies and continuous learning",
  socials: [
    { name: "GitHub", url: "https://github.com/pradeep2702999", icon: FaGithub, color: "hover:text-cyan-accent" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/kattamuri-pradeep/", icon: FaLinkedin, color: "hover:text-purple-accent" },
    { name: "LeetCode", url: "https://leetcode.com/u/kattamuri_pradeep/", icon: SiLeetcode, color: "hover:text-yellow-500" },
    { name: "Email", url: "mailto:[pradeepkattamuri1@gmail.com]", icon: FaEnvelope, color: "hover:text-red-400" }
  ],
  resumeUrl: "https://drive.google.com/file/d/1YuQDyndjaiphGF15PbKHhM8vCd61HH6Y/view?usp=sharing"
}; export const aboutData = {
  bio: "I'm a Computer Science student passionate about Full-Stack Development and Artificial Intelligence. I enjoy building scalable web applications and solving challenging problems through technology. With experience in the MERN stack, PostgreSQL, Python, and Machine Learning, I'm continuously learning and improving my skills in Data Structures and Algorithms."
};
export const skillsData = [
  {
    category: "Languages",
    icon: FaCode,
    skills: [
      { name: "C++", level: 90, icon: SiCplusplus, color: "text-[#00599C]" },
      { name: "Python", level: 85, icon: SiPython, color: "text-[#3776AB]" },
      { name: "C", level: 80, icon: FaTerminal, color: "text-[#A8B9CC]" },
      { name: "SQL", level: 85, icon: FaDatabase, color: "text-[#003B57]" },
      { name: "JavaScript", level: 75, icon: SiJavascript, color: "text-[#F7DF1E]" },
      { name: "TypeScript", level: 75, icon: SiTypescript, color: "text-[#3178C6]" }
    ]
  },
  {
    category: "Frontend Stack",
    icon: FaLaptopCode,
    skills: [
      { name: "HTML5", level: 95, icon: SiHtml5, color: "text-[#E34F26]" },
      { name: "CSS3", level: 85, icon: SiCss, color: "text-[#1572B6]" },
      { name: "React", level: 80, icon: SiReact, color: "text-[#61DAFB]" },
      { name: "Tailwind CSS", level: 85, icon: SiTailwindcss, color: "text-[#06B6D4]" }
    ]
  },
  {
    category: "Backend & Systems",
    icon: FaNodeJs,
    skills: [
      { name: "Python / Scripting", level: 85, icon: SiPython, color: "text-[#3776AB]" },
      { name: "Node.js", level: 60, icon: FaNodeJs, color: "text-[#339933]" },
      { name: "Express.js", level: 60, icon: SiExpress, color: "text-white" }

    ]
  },
  {
    category: "Databases",
    icon: FaDatabase,
    skills: [
      { name: "SQLite", level: 85, icon: SiSqlite, color: "text-[#003B57]" },
      { name: "MySQL", level: 80, icon: SiMysql, color: "text-[#4479A1]" },
      { name: "MongoDB", level: 70, icon: SiMongodb, color: "text-[#47A248]" },
      { name: "PostgreSQL", level: 70, icon: SiPostgresql, color: "text-[#4169E1]" }
    ]
  },
  {
    category: "AI & Machine Learning",
    icon: FaBrain,
    skills: [
      { name: "TensorFlow", level: 75, icon: SiTensorflow, color: "text-[#FF6F00]" },
      { name: "Keras", level: 70, icon: SiKeras, color: "text-[#D00000]" },
      { name: "Pandas", level: 80, icon: SiPandas, color: "text-[#150458]" },
      { name: "NumPy", level: 85, icon: SiNumpy, color: "text-[#013243]" },
      { name: "Scikit-learn", level: 75, icon: SiScikitlearn, color: "text-[#F7931E]" }
    ]
  },
  {
    category: "Dev Tools & OS",
    icon: FaTerminal,
    skills: [
      { name: "Git", level: 85, icon: SiGit, color: "text-[#F05032]" },
      { name: "GitHub", level: 90, icon: FaGithub, color: "text-[#181717]" },
      { name: "VS Code", level: 95, icon: DiVisualstudio, color: "text-[#007ACC]" },
      { name: "Linux", level: 80, icon: SiLinux, color: "text-[#FCC624]" },
      { name: "Postman", level: 80, icon: SiPostman, color: "text-[#FF6C37]" },
      { name: "Vercel", level: 85, icon: SiVercel, color: "text-white" }
    ]
  }
];

export const projectsData = [
  {
    title: "Diagno-AI Healthcare Prediction Platform",
    description: "A comprehensive healthcare platform built with the MERN stack that integrates AI-powered diagnostic support, secure patient management, and prediction tracking into a seamless user experience.",
    tech: ["Python", "React", "Node.js", "Express.js", "MongoDB", "TensorFlow", "CNN", "InceptionResNet", "JWT"],
    github: "https://github.com/GVBharadwaj18/Diagno",
    demo: "https://diagno-ochre.vercel.app/",
    images: [
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80"
    ],
    features: [
      "AI-powered prediction for Breast Cancer, Lung Cancer, Diabetes, and Heart Disease",
      "Secure authentication and patient profile management",
      "Deep learning models for medical image analysis and disease prediction",
      "Prediction history with automated diagnostic reports",
      "Responsive MERN-based dashboard with RESTful APIs"
    ]
  },
  {
    title: "Hackathon 2026 – NIT Silchar",
    description: "Hackathon 2026 by NIT Silchar is a full-featured hackathon management platform designed to host large-scale competitive events.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Node.js", "Express.js", "PostgreSQL", "Supabase", "Judge0 API"],
    github: "https://github.com/pradeep2702999/hack-sphere",
    demo: "https://demo.com",
    images: [
      hackathonImg1,
      "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80"
    ],
    features: [
      "Secure authentication and team creation",
      "Multi-round contests (MCQs, coding challenges, project submissions)",
      "Powerful admin dashboard for managing rounds and results",
      "Judge0 integration for secure code execution",
      "Supabase for real-time database and storage"
    ]
  },
  {
    title: "Second Brain",
    description: "A full-stack knowledge management platform that enables users to securely organize, store, and access notes, documents, and useful resources through a clean and intuitive interface.",
    tech: ["React", "TypeSCript", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "JWT Authentication"],
    github: "https://github.com/pradeep2702999/Second-brain",
    demo: "https://demo.com",
    images: [
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80"
    ],
    features: [
      "Secure authentication with JWT and protected routes",
      "Organize and manage notes, links, and documents",
      "Quick search for efficient content retrieval",
      "Responsive and intuitive user interface",
      "RESTful backend with scalable MongoDB storage"
    ]
  }
];

export const experienceData = [
  {
    type: "internship",
    title: "Research Intern",
    institution: "Satyendra Nath Bose Summer Internship Program 2026 | NIT Silchar",
    period: "June 2026 – Present",
    details: [
      "Contributed to Diagno, an AI-powered healthcare platform focused on disease prediction and medical diagnostics. Developed secure MERN-based patient management modules and integrated deep learning models, including CNN and InceptionResNet, for AI-assisted cancer detection."
    ]
  },
  {
    type: "education",
    title: "Bachelor of Technology in Computer Science and Engineering",
    institution: "National Institute of Technology Silchar, Assam, India",
    period: "Aug 2023 – June 2027",
    details: [
      "Pursuing B.Tech in Computer Science and Engineering with a CGPA of 9.44/10.",
      "Strong foundation in Data Structures & Algorithms, Operating Systems, Database Management Systems, Computer Networks, and Object-Oriented Programming.",
      "Actively building full-stack applications and AI-based projects while solving 500+ DSA problems."
    ]
  },
  {
    type: "education",
    title: "Higher Secondary Certificate (HSC)",
    institution: "Narayana Junior College, Visakhapatnam",
    period: "July 2021 – June 2023",
    details: [
      "Completed Higher Secondary Education with 97.3%.",
      "Developed a strong foundation in Mathematics, Physics, and Computer Science."
    ]
  }
];

