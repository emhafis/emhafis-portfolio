import { Project } from "@/types/project";

export const projects: Project[] = [
  {
    slug: "patrol-management-system",

    title: "PLN Aceh - Patrol Management System",

    year: "2025 - Present",

    category: "Web Application",

    summary:
      "A web-based K3/HSSE patrol monitoring system developed for PLN UID Aceh to help monitor security patrol activities, attendance, incident reporting, and operational inspections across multiple PLN units in Aceh.",

    type: "Project Based",

    role: "Full Stack Developer",

    problem:
      "PLN UID Aceh faced challenges in monitoring security patrol activities due to the large number of security personnel and distributed operational units. Existing monitoring processes made it difficult for management to track patrol execution, attendance locations, incident reports, and field activities in real-time.",

    solution:
      "Developed a web-based Patrol Management System that digitizes K3/HSSE security monitoring workflows. The system provides a mobile-friendly interface for security personnel to perform patrol activities by scanning QR checkpoints, recording location-based attendance, submitting incident reports, and conducting safety inspections. An administrative dashboard was developed to monitor activities and manage data across PLN UID, UP, and ULP levels with role-based access control.",

    impact:
      "Successfully implemented as an operational trial system used by PLN UID Aceh and supporting units. The application helps management monitor security patrol performance, centralize patrol records, and improve visibility of field activities across multiple locations.",

    learned: [
      "Database Design",
      "Role-Based Access Control",
      "Authentication & Authorization",
      "Laravel Application Development",
      "Business Process Analysis",
      "Enterprise System Development",
      "Responsive Web Design",
    ],

    tech: [
      "Laravel",
      "MySQL",
      "Tailwind CSS",
      "JavaScript",
      "Git",
    ],

    images: [
      "/projects/patrol-system/ps-image-5.jpg",
      "/projects/patrol-system/ps-image-1.jpg",
      "/projects/patrol-system/ps-image-2.jpg",
      "/projects/patrol-system/ps-image-3.jpg",
      "/projects/patrol-system/ps-image-4.jpg",
      "/projects/patrol-system/ps-image-6.jpg",
      "/projects/patrol-system/ps-image-7.jpg",
    ],

    // github: "https://github.com/username/project",

    featured: true,
  },

  {
    slug: "joeragan-properti-profile-website",

    title: "Joeragan Properti - Profile Website",

    year: "2025",

    category: "Company Profile Website",

    summary:
      "A modern company profile website built for a property development company to establish its digital presence, showcase property projects, and serve as a foundation for future business expansion features.",

    type: "Project Based",

    role: "Full Stack Developer",

    problem:
      "Joeragan Properti did not have an official digital platform to present their property projects, brand identity, and company information, limiting their online visibility and marketing reach.",

    solution:
      "Developed a modern and responsive company profile website using React (Vite) with a Laravel API backend. The system was designed with a scalable architecture to support future features such as content management and recruitment functionality. The platform focuses on presenting property listings and company information in a structured and visually engaging way.",

    impact:
      "Established the company's initial digital presence by providing a dedicated website for showcasing property projects and brand identity, improving accessibility for potential clients and laying the foundation for future digital expansion.",

    learned: [
      "React (Vite) Development",
      "API Integration (Laravel)",
      "Frontend Architecture",
      "Responsive UI Design",
      "Component-Based Design",
    ],

    tech: [
      "React (Vite)",
      "Laravel API",
      "Tailwind CSS",
      "JavaScript",
      "REST API",
    ],

    images: [
      "/projects/joeragan-properti-web/jp-image-1.jpg",
      "/projects/joeragan-properti-web/jp-image-2.jpg",
    ],

    demo: "https://joeragan-web-fe.vercel.app/",
    github: "https://github.com/emhafis/joeragan-web-fe",

    featured: true,
  },

  {
    slug: "taksim-hospital-web",

    title: "Klinik Utama Taksim Medika - Web",

    category: "Web Application",

    year: "2026 - Present",

    summary:
      "A healthcare web platform for Klinik Utama Taksim Medika, built to provide public access to doctor schedules and serve as a foundation for a scalable hospital management system.",

    status: "Live (Ongoing Development)",

    type: "Project Based",

    role: "Frontend Developer",

    problem:
      "The clinic lacked a structured digital platform for patients to access essential information such as doctor schedules, limiting accessibility and increasing reliance on manual inquiries.",

    solution:
      "Developed a modern web-based healthcare interface using Next.js integrated with Supabase backend. The system provides a public-facing platform for viewing doctor schedules and is designed to be scalable for future expansion into a full hospital management system.",

    impact:
      "Improved accessibility of clinic information by enabling patients to easily view doctor schedules online, while establishing a scalable foundation for the transition from clinic-level services to a full hospital system.",

    learned: [
      "Next.js Development",
      "UI/UX Implementation",
      "API Integration (Supabase)",
      "Frontend Architecture",
      "Component-Based Design",
    ],

    tech: [
      "Next.js",
      "Supabase",
      "Tailwind CSS",
      "TypeScript",
    ],

    images: [
      "/projects/taksim-medika-web/tw-image-1.jpg",
      "/projects/taksim-medika-web/tw-image-2.jpg",
    ],

    demo: "https://rstaksim.com/",
    github: "https://github.com/teukurijal/taksim_medika_fe",

    featured: true,
  },

  {
    slug: "green-advisor-app",

    title: "GreenAdvisor App - Plant Recommendation & Classification",

    category: "Mobile Application (Machine Learning)",

    year: "2023",

    summary:
      "A machine learning-based mobile application developed as a Bangkit Academy Capstone Project to help users choose suitable plants based on regional altitude and identify plant types through leaf image classification.",

    status: "Capstone Project (Prototype)",

    type: "Capstone Project",

    role: "Backend & Cloud Engineer",

    problem:
      "Many users lack knowledge about suitable plants for their living environment and struggle to identify plant types, which often leads to improper plant selection and maintenance.",

    solution:
      "Developed GreenAdvisor App as a machine learning-powered mobile application that provides plant recommendations based on altitude data and classifies plant types using leaf image input. The system integrates Android client with a multi-backend architecture and TensorFlow-based machine learning model to deliver plant insights and care recommendations.",

    impact:
      "Successfully delivered as a Bangkit Academy Capstone Project, demonstrating a working end-to-end machine learning system combining mobile application, backend services, and ML model integration for plant recommendation and classification.",

    learned: [
      "Cloud Architecture",
      "Backend System Integration",
      "Machine Learning Deployment",
      "TensorFlow Model Integration",
      "Cross-team Collaboration",
      "API Design",
    ],

    tech: [
      "Kotlin (Android)",
      "TensorFlow",
      "Python",
      "Node.js",
      "Laravel",
      "Cloud Infrastructure",
    ],

    images: [
      "/projects/green-advisor-app/ga-image-1.jpg",
      "/projects/green-advisor-app/ga-image-2.jpg",
      "/projects/green-advisor-app/ga-image-3.jpg",
    ],

    github: "https://github.com/orgs/green-advisor/repositories",
    // demo: "",

    featured: false,
  },

  {
    slug: "ulba-the-hotel-logo-design",

    title: "Ulba The Hotel - Logo Design",

    category: "Graphic Design",

    year: "2026",

    summary:
      "A logo design project for Ulba The Hotel, focusing on creating a modern and elegant brand identity that reflects hospitality, comfort, and premium service.",

    status: "Completed",

    type: "Design Project",

    role: "Logo Designer",

    problem:
      "Ulba The Hotel required a distinctive visual identity to represent its brand in the hospitality industry and to establish a professional and recognizable presence across digital and physical platforms.",

    solution:
      "Designed a modern and minimalistic logo that reflects hospitality values such as comfort, trust, and elegance. The design was created with scalability in mind to be used across various media including signage, digital platforms, and promotional materials.",

    impact:
      "Provided Ulba The Hotel with a consistent and professional brand identity that enhances brand recognition and strengthens its visual presence in the hospitality market.",

    learned: [
      "Brand Identity Design",
      "Logo Design Principles",
      "Typography & Composition",
      "Visual Communication",
    ],

    tech: [
      "Figma",
      "Adobe Illustrator",
    ],

    images: [
      "/projects/ulba-the-hotel/uh-image-1.jpg",
      "/projects/ulba-the-hotel/uh-image-2.jpg",
      "/projects/ulba-the-hotel/uh-image-3.jpg",
    ],

    featured: false,
  },

  {
    slug: "taksim-hospital-social-media-design",

    title: "Taksim Hospital - Social Media Design",

    category: "Graphic Design",

    year: "",

    summary:
      "A social media design project for Taksim Hospital focused on creating consistent and engaging visual content to support healthcare communication and brand awareness.",

    status: "Completed",

    type: "Design Project",

    role: "Social Media Designer",

    problem:
      "Taksim Hospital needed a consistent and professional social media presence to improve communication with the public, deliver health-related information, and strengthen brand awareness in the healthcare sector.",

    solution:
      "Designed a set of social media templates and visual content tailored for healthcare communication, focusing on clarity, trust, and accessibility. The designs were structured to maintain brand consistency across posts while making medical information easier to understand for the public.",

    impact:
      "Improved the hospital’s digital presence by providing a more consistent and professional visual identity on social media, enhancing audience engagement and clarity of health-related information.",

    learned: [
      "Social Media Design",
      "Visual Hierarchy",
      "Brand Consistency",
      "Content Layout Design",
    ],

    tech: [
      "Figma",
      "Canva",
      "Adobe Photoshop",
    ],

    demo: "https://www.instagram.com/rs_taksim/",

    images: [
      "/projects/taksim-hospital-social/th-image-1.jpg",
    ],

    featured: false,
  }
];