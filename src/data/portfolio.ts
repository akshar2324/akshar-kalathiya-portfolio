import {
  FaAndroid,
  FaCloud,
  FaCode,
  FaGithub,
  FaJava,
  FaPython,
  FaRobot,
  FaServer,
} from "react-icons/fa";
import { SiFlutter, SiOpencv, SiRaspberrypi } from "react-icons/si";
import type { Project, SkillGroup } from "@/types/portfolio";

export const owner = {
  name: "Akshar Kalathiya",
  title:
    "Software Engineer | Android Developer | Python Developer | AI & Embedded Systems Engineer",
  email: "hello@aksharkalathiya.dev",
  location: "India",
  githubUsername: "akshar2324",
  githubUrl: "https://github.com/akshar2324",
  linkedinUrl: "https://www.linkedin.com/in/akshar-kalathiya-884401281",
  resumeUrl: "/resume.pdf",
};

export const roles = [
  "Software Engineer",
  "Android Developer",
  "AI Engineer",
  "Embedded Systems Engineer",
];

export const stats = [
  { label: "Engineering Domains", value: "6+" },
  { label: "Industrial Product Areas", value: "8" },
  { label: "Core Tech Stack", value: "30+" },
  { label: "Build Mentality", value: "End-to-end" },
];

export const skillGroups: SkillGroup[] = [
  { name: "Languages", icon: FaCode, skills: ["Python", "Java", "Kotlin", "C", "C++", "Dart", "SQL", "JavaScript", "TypeScript"] },
  { name: "Mobile", icon: FaAndroid, skills: ["Android", "Jetpack Compose", "Camera2 API", "Flutter"] },
  { name: "Backend", icon: FaServer, skills: ["Flask", "REST APIs", "Firebase", "SQLite", "PostgreSQL"] },
  { name: "Embedded", icon: SiRaspberrypi, skills: ["Raspberry Pi", "Linux", "Bluetooth", "GPIO", "UART", "I2C", "SPI"] },
  { name: "AI & Vision", icon: FaRobot, skills: ["OpenCV", "PyTorch", "TensorFlow Lite", "Image Processing", "Machine Learning"] },
  { name: "Cloud & DevOps", icon: FaCloud, skills: ["Git", "GitHub", "Docker", "Linux Servers", "NGINX", "WireGuard", "Firebase", "CI/CD"] },
];

export const techStack = [
  { label: "Python", icon: FaPython },
  { label: "Java", icon: FaJava },
  { label: "Android", icon: FaAndroid },
  { label: "Flutter", icon: SiFlutter },
  { label: "OpenCV", icon: SiOpencv },
  { label: "Raspberry Pi", icon: SiRaspberrypi },
  { label: "GitHub", icon: FaGithub },
  { label: "AI Systems", icon: FaRobot },
];

export const projects: Project[] = [
  {
    title: "Trusure Mega",
    category: "Embedded",
    description: "Industrial AI inspection system using Raspberry Pi and camera technology.",
    features: ["Image capture", "Hardware integration", "Embedded Linux", "AI processing"],
    tech: ["Raspberry Pi", "Python", "Camera", "AI"],
    image: "/projects/trusure-mega.svg",
    repo: "https://github.com/akshar2324/trusure-mega",
  },
  {
    title: "Trusure Median",
    category: "Android",
    description: "Android-based industrial inspection application with Bluetooth communication and camera processing.",
    features: ["Bluetooth workflows", "Camera processing", "Industrial UX", "Device communication"],
    tech: ["Android", "Kotlin", "Bluetooth", "Camera2"],
    image: "/projects/trusure-median.svg",
  },
  {
    title: "AkSpend",
    category: "Tools",
    description: "Offline personal finance manager for private expense tracking and budget control.",
    features: ["Expense tracking", "Budget management", "CSV export", "Local encrypted storage"],
    tech: ["Flutter", "SQLite", "Dart", "Encryption"],
    image: "/projects/akspend.svg",
  },
  {
    title: "AI Image Processing System",
    category: "AI",
    description: "Python application for image enhancement, batch computer vision, and model-assisted processing.",
    features: ["Image enhancement", "Computer vision", "Batch processing", "Model inference"],
    tech: ["Python", "OpenCV", "PyTorch", "CLI"],
    image: "/projects/ai-image.svg",
  },
  {
    title: "Spectrometer Diamond Identification",
    category: "AI",
    description: "AI-assisted diamond identification using spectroscopy signals and image analysis.",
    features: ["Spectroscopy analysis", "Image analysis", "Classification", "Signal processing"],
    tech: ["Python", "ML", "OpenCV", "Sensors"],
    image: "/projects/spectrometer.svg",
  },
  {
    title: "Raspberry Pi Camera Streaming",
    category: "Backend",
    description: "Real-time video streaming server powered by Flask and Picamera2.",
    features: ["Low-latency stream", "Flask server", "Camera controls", "Linux deployment"],
    tech: ["Flask", "Picamera2", "Linux", "Networking"],
    image: "/projects/pi-streaming.svg",
  },
  {
    title: "Server Infrastructure",
    category: "Backend",
    description: "Distributed infrastructure with GPU workers, secure networking, storage, and data services.",
    features: ["Docker", "GPU workers", "Load balancing", "PostgreSQL", "WireGuard VPN", "NAS"],
    tech: ["Docker", "PostgreSQL", "WireGuard", "NGINX"],
    image: "/projects/server-infra.svg",
  },
  {
    title: "Automation Tools",
    category: "Tools",
    description: "Desktop utilities and productivity applications built with Python for repeatable workflows.",
    features: ["Desktop apps", "Batch utilities", "Workflow automation", "Reporting"],
    tech: ["Python", "SQLite", "Automation", "Desktop"],
    image: "/projects/automation.svg",
  },
];
