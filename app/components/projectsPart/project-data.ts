export type Project = {
  title: string;
  description: string;
  image: string;
  technologies: string[];  
  githubUrl?: string; 
  isPrivate?: boolean;
};

export const projects: Project[] = [
  {
    title: "Shuttle Booking Platform",
    description:
      "Responsive shuttle booking app running inside LINE as a LIFF app, with LINE Login and secure Redis-backed sessions via HTTP-only cookies.",
    image: "./userSide.png",
    technologies: ["Nuxt 3", "Vue.js", "Nodejs","Tailwind CSS", "TypeScript", "Redis","MYSQL","AWS EC2"],
    githubUrl: "https://github.com/username/ecommerce",
    isPrivate: true,
  },
  {
    title: "Booking Admin Platform",
    description:
      "Admin platform for managing bookings and operations, backed by backend APIs and business logic for booking management, user accounts and payment-related records, with MySQL schemas for bookings, passengers and payments.",
    image: "./manageSide.png",
    technologies: ["Nuxt 3", "Vue.js", "Nodejs","TypeScript", "Tailwind CSS","MYSQL","AWS EC2"],
    githubUrl: "https://github.com/username/ai-taskmanager",
    isPrivate: true,
  },
  {
    title: "Line chatBot",
    description:
      "Chatbot workflows built on the LINE Messaging API for booking notifications and customer communication.",
    image: "./lineBot.png",
    technologies: ["LINE Messaging API","Python","FastAPI","MYSQL","AWS EC2"],
    githubUrl: "https://github.com/username/chat-app",
    isPrivate: true,
  },
  {
    title: "Pet Care Mobile App (Final Year Project)",
    description:
     "Android app (APK) for pet owners that brings pet supplies shopping, pet boarding and veterinary hospital services into one platform, integrated with Spring Boot REST APIs.",
    image: "./mobileApp.png",
    technologies: ["Flutter", "Dart", "Spring Boot", "REST API"],
    githubUrl: "https://github.com/ong0124/flutterProject",
    isPrivate: false,
  },
];