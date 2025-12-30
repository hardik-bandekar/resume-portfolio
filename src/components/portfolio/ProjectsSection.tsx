"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Building2,
  Users,
  Layers,
} from "lucide-react";
import { Badge } from "../ui/badge";

/* ======================= CONSTANTS ======================= */
const CARD_WIDTH = 500; // must match card width
const GAP = 40; // gap-10 = 40px

/* ======================= DATA ======================= */
const projects = [
  {
    title: "Knowledge Management System",
    client: "State Bank of India (SBI)",
    description:
      "Developed the frontend of SBI’s internal Knowledge Management System, enabling secure, role-based access to organizational knowledge and performance data.",
    role: "LeadFrontend Developer",
    technologies: ["NextJS", "Typescript", "Tailwind CSS"],
    highlights: [
      "Built role-based React.js modules with secure access control.",
      "Implemented User Management, PKT Assessment, and Reports with API integration.",
      "Optimized component rendering and state management for better performance and UX.",
    ],
    color: "from-primary to-accent",
  },
  {
    title: "Billing System",
    client: "The Executive Center",
    description:
      "Developed a secure, full-stack Billing System to manage invoices, users, and transactions efficiently.",
    role: "Full Stack Developer",
    technologies: [
      "C#",
      "ASP.NET MVC",
      "SQL Server",
      "HTML/CSS",
      "JavaScript",
      "Bootstrap",
    ],
    highlights: [
      "Built end-to-end solution using ASP.NET MVC and SQL Server, including core billing workflows.",
      "Developed RESTful APIs with role-based authentication to ensure secure data access.",
      "Improved UI/UX and responsiveness for faster and more efficient billing operations.",
    ],
    color: "from-secondary to-neon-blue",
  },
  {
    title: "Genesys Cloud Integrated CRM",
    client: "Pure Health - UAE",
    description:
      "Developed a CRM system integrated with Genesys Cloud to streamline client interactions and call handling.",
    role: "Full Stack Developer",
    technologies: [
      "C#",
      "ASP.NET MVC",
      "SQL Server",
      "Genesys Cloud APIs,",
      "JavaScript",
      "HTML/CSS",
      "Bootstrap",
    ],
    highlights: [
      "Integrated real-time Genesys Cloud call events to auto-display customer details during active calls.",
      "Automated CRM screen pop-ups to improve agent workflow efficiency and reduce manual effort.",
      "Optimized SQL queries to enhance data retrieval performance.",
    ],
    color: "from-accent to-neon-cyan",
  },
  {
    title: "Embedded CRM",
    client: "TAJ Ask Me Anything (AMA)",
    description:
      "Developed and designed an embedded CRM for call center receptionists to capture client details and manage follow-up interactions efficiently.",
    role: "Full Stack Developer",
    technologies: ["C#", "ASP.NET Core", "REST APIs", "SQL Server", "ReactJS"],
    highlights: [
      "Built a receptionist-facing CRM to capture and manage client interaction data.",
      "Implemented follow-up listing to track and manage pending client callbacks.",
      "Developed secure REST APIs and integrated them with a responsive React.js frontend.",
    ],
    color: "from-secondary to-neon-blue",
  },
  {
    title: "Genesys IVR & Customer Status APIs",
    client: "Al Babtain Group - Kuwait",
    description:
      "Developed RESTful APIs integrated with Genesys Cloud IVR to fetch real-time customer status and enhance call flow intelligence.",
    role: "Backend Developer",
    technologies: [
      "Genesys Cloud API",
      "C#",
      "ASP.NET REST APIs",
      "SQL Server",
    ],
    highlights: [
      "Developed RESTful APIs to integrate with Genesys IVR workflows.",
      "Fetched real-time customer status using Genesys Cloud APIs.",
      "Improved IVR decision-making and customer routing efficiency.",
      "Designed and optimized SQL queries for fast customer data retrieval.",
    ],
    color: "from-secondary to-neon-blue",
  },
  {
    title: "SBI LAMS Dashboard",
    client: "State Bank of India (SBI)",
    description:
      "Designed and developed user-friendly dashboard interfaces for the SBI LAMS system to visualize operational and performance data effectively.",
    role: "Frontend Developer",
    technologies: ["ReactJS", "Bootstrap", "JavaScript", "HTML/CSS"],
    highlights: [
      "Developed responsive user interfaces for LAMS dashboards.",
      "Implemented data-driven UI components using ReactJS.",
      "Used Bootstrap to ensure consistent design and mobile responsiveness.",
      "Improved dashboard usability for better data visibility and navigation.",
    ],
    color: "from-primary to-neon-blue",
  },
];

/* ======================= CARD ======================= */
function ProjectCard({
  project,
  active,
}: {
  project: (typeof projects)[0];
  active: boolean;
}) {
  return (
    <motion.div
      animate={{
        scale: active ? 1 : 0.85,
        opacity: active ? 1 : 0.45,
      }}
      transition={{ type: "spring", stiffness: 260, damping: 25 }}
      className="relative w-[500px] h-[450px] flex-shrink-0"
    >
      {/* Glow */}
      <div
        className={`absolute inset-0 bg-gradient-to-r ${project.color} blur-2xl rounded-2xl opacity-30`}
      />

      <div className="relative glass rounded-2xl p-6 h-full">
        <h3 className="text-xl font-bold mb-4">{project.title}</h3>

        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
          <Building2 className="h-4 w-4" />
          {project.client}
        </div>

        <div className="flex items-center gap-2 mb-4 text-primary">
          <Users className="h-4 w-4" />
          <span className="text-sm font-medium">{project.role}</span>
        </div>

        <p className="text-muted-foreground mb-4">{project.description}</p>

        <ul className="space-y-2 mb-6">
          {project.highlights.map((h, i) => (
            <li key={i} className="text-sm text-muted-foreground flex gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
              {h}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2 mt-auto">
          <Layers className="h-4 w-4 text-secondary" />
          {project.technologies.map((t) => (
            <Badge key={t} variant="secondary" className="text-xs">
              {t}
            </Badge>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

/* ======================= SECTION ======================= */
export default function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  /* Detect active card on scroll */
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const onScroll = () => {
      const scrollLeft = container.scrollLeft;
      const index = Math.round(scrollLeft / (CARD_WIDTH + GAP));
      setActiveIndex(index);
    };

    container.addEventListener("scroll", onScroll);
    return () => container.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (i: number) => {
    containerRef.current?.scrollTo({
      left: i * (CARD_WIDTH + GAP),
      behavior: "smooth",
    });
  };

  return (
    <section id="projects" className="py-24 overflow-hidden">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4">
          Featured <span className="gradient-text">Projects</span>
        </h2>
        <p className="text-muted-foreground">
          A curated selection of my professional work
        </p>
        <div className="w-24 h-1 bg-gradient-to-r from-primary via-accent to-secondary mx-auto rounded-full mt-4" />
      </div>

      <div className="relative">
        {/* Left */}
        <button
          onClick={() => scrollTo(activeIndex - 1)}
          disabled={activeIndex === 0}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-background/70 disabled:opacity-40"
        >
          <ChevronLeft />
        </button>

        {/* Scroll Area */}
        <div
          ref={containerRef}
          className="flex gap-10 overflow-x-auto snap-x snap-mandatory scroll-smooth px-[calc(50%-250px)] no-scrollbar"
        >
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              className="snap-center flex-shrink-0"
              animate={{
                scale: i === activeIndex ? 1 : 0.85,
                opacity: i === activeIndex ? 1 : 0.45,
              }}
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
            >
              <ProjectCard project={project} active={i === activeIndex} />
            </motion.div>
          ))}
        </div>

        {/* Right */}
        <button
          onClick={() => scrollTo(activeIndex + 1)}
          disabled={activeIndex === projects.length - 1}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-background/70 disabled:opacity-40"
        >
          <ChevronRight />
        </button>
      </div>

      {/* Pagination */}
      <div className="flex justify-center gap-2 mt-6">
        {projects.map((_, i) => (
          <button
            key={i}
            onClick={() => scrollTo(i)}
            className={`h-1 w-5 rounded-full transition ${
              i === activeIndex ? "bg-secondary" : "bg-primary"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
