import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    id: "1",
    slug: "training-scheduling",
    title: "Training Scheduling & E-Certificate Management System",
    description:
      "A complete training management platform for scheduling sessions and generating digital certificates with verification.",
    longDescription:
      "Designed and built a full-stack training management platform that handles end-to-end training operations — from scheduling sessions and managing instructors to generating verifiable PDF certificates. Implemented Role-Based Access Control (RBAC) to secure different access levels for admins, instructors, and participants. The certificate module includes a verification system that allows third parties to confirm certificate authenticity online.",
    tags: ["Next.js", "Express.js", "PostgreSQL", "TypeScript", "RBAC"],
    image: "from-amber-500 via-orange-400 to-yellow-400",
    featured: true,
    highlights: [
      "RBAC for admin, instructor, and participant roles",
      "Automated PDF certificate generation",
      "Online certificate verification system",
      "Administrative dashboard with scheduling tools",
    ],
  },
  {
    id: "2",
    slug: "terbangin",
    title: "Terbangin – Flight Ticket Booking System",
    description:
      "Backend services for a flight ticket booking platform built during MSIB Independent Study at Binar Academy.",
    longDescription:
      "Developed the backend services for a flight ticket booking platform as part of the MSIB Independent Study program at Binar Academy. Built CRUD APIs for flight management, integrated ImageKit for media handling, and configured deployment on Google Cloud. Collaborated with frontend and cross-functional teams throughout the development lifecycle.",
    tags: ["Node.js", "Express.js", "PostgreSQL", "ImageKit", "Google Cloud"],
    image: "from-sky-500 via-blue-400 to-indigo-400",
    featured: true,
    highlights: [
      "RESTful CRUD APIs for flight management",
      "ImageKit media integration",
      "Google Cloud deployment",
      "Unit testing with Jest",
    ],
  },
];
