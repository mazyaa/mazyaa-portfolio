import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    id: "1",
    slug: "training-scheduling",
    title: "Training Scheduling & E-Certificate Management System",
    description:
      "A complete training management platform for scheduling sessions and generating digital certificates with verification.",
    tags: ["Next.js", "Express.js", "PostgreSQL", "Node.js", "TypeScript", "Hero UI", "Tanstack Query", "axios", "JWT"],
    image: "/images/projects/project1.png",
    repoUrl: "https://github.com/mazyaa/frontend-scheduling",
    featured: true,
  },
  {
    id: "2",
    slug: "terbangin",
    title: "Terbangin – Flight Ticket Booking System",
    description:
      "Backend services for a flight ticket booking platform built during MSIB Independent Study at Binar Academy.",
    tags: ["Node.js", "Express.js", "PostgreSQL", "React.js", "ImageKit", "Tanstack Query", "axios", "Google Cloud", "JWT"],
    image: "/images/projects/project2.png",
    repoUrl: "https://github.com/Rheno27/FSWBE_KM-7_Team-5_Final-Project/tree/release/AirJourney",
    featured: true,
  },
  {
    id: "3",
    slug: "prediction-app",
    title: "Prediction App - Machine Learning Model Deployment",
    description:
      "A web application that allows users to input data and receive predictions from a deployed machine learning model use random forest algorithm.",
    tags: ["Laravel", "Tailwind CSS", "Sqlite", "Flask API", "Python", "Random Forest Algorithm"],
    image: "/images/projects/project3.png",
    repoUrl: "https://github.com/mazyaa/ml-penjualan-bolen",
    featured: true,
  },
  {
    id: "4",
    slug: "terbangin",
    title: "Terbangin – Flight Ticket Booking System",
    description:
      "Backend services for a flight ticket booking platform built during MSIB Independent Study at Binar Academy.",
    tags: ["Node.js", "Express.js", "PostgreSQL", "ImageKit", "Google Cloud", "React.js", "JWT"],
    image: "/images/projects/project2.png",
    featured: false,
  },
];
