import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Github, Building2, Users, Layers } from "lucide-react";

import { Button } from "../ui/button";
import { Badge } from "../ui/badge";

const projects = [
  {
    title: "Knowledge Management System (KMS)",
    client: "State Bank of India",
    description:
      "Developed a full-stack web application for SBI to centrally manage bank circulars and notifications. Implemented role-based access control and advanced search functionality.",
    role: "Full-Stack Developer",
    technologies: [
      "ASP.NET MVC",
      "C#",
      "Entity Framework",
      "SQL Server",
      "JavaScript",
      "Bootstrap",
    ],
    highlights: [
      "Centralized document management for 20,000+ employees",
      "Role-based access for different banking departments",
      "Advanced search with filtering capabilities",
    ],
    color: "from-primary to-accent",
  },
  {
    title: "Billing & Invoice System",
    client: "The Executive Center",
    description:
      "Built a comprehensive billing system for managing client invoices, payment tracking, and financial reporting. Integrated with multiple payment gateways.",
    role: "Lead Developer",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Tailwind CSS",
      "REST APIs",
    ],
    highlights: [
      "Automated invoice generation and delivery",
      "Real-time payment status tracking",
      "Multi-currency support for international clients",
    ],
    color: "from-secondary to-neon-blue",
  },
  {
    title: "Genesys Cloud CRM Integration",
    client: "Pure Health UAE",
    description:
      "Integrated Genesys Cloud contact center solution with existing healthcare CRM. Enabled real-time patient interaction tracking and analytics dashboard.",
    role: "Integration Specialist",
    technologies: [
      "React.js",
      "ASP.NET Core",
      "Genesys SDK",
      "Azure",
      "WebSockets",
      "REST APIs",
    ],
    highlights: [
      "Real-time call monitoring dashboard",
      "Patient interaction history integration",
      "Analytics and reporting module",
    ],
    color: "from-accent to-neon-cyan",
  },
];

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="relative group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Gradient border effect */}
      <div
        className={`absolute inset-0 bg-gradient-to-r ${project.color} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl`}
      />

      <div className="relative glass rounded-2xl p-6 md:p-8 h-full hover:border-primary/50 transition-all duration-300">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="font-display text-xl md:text-2xl font-bold text-foreground mb-2 group-hover:gradient-text transition-all duration-300">
              {project.title}
            </h3>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Building2 className="h-4 w-4" />
              <span>{project.client}</span>
            </div>
          </div>
          {/* <div className="flex gap-2">
            <Button
              size="icon"
              variant="ghost"
              className="h-9 w-9 rounded-full hover:bg-primary/10 hover:text-primary"
            >
              <Github className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="h-9 w-9 rounded-full hover:bg-primary/10 hover:text-primary"
            >
              <ExternalLink className="h-4 w-4" />
            </Button>
          </div> */}
        </div>

        {/* Role badge */}
        <div className="flex items-center gap-2 mb-4">
          <Users className="h-4 w-4 text-primary" />
          <span className="text-sm font-medium text-primary">
            {project.role}
          </span>
        </div>

        {/* Description */}
        <p className="text-muted-foreground mb-6 leading-relaxed">
          {project.description}
        </p>

        {/* Highlights */}
        <div className="space-y-2 mb-6">
          {project.highlights.map((highlight, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={
                isHovered ? { opacity: 1, x: 0 } : { opacity: 0.7, x: 0 }
              }
              transition={{ duration: 0.3, delay: i * 0.1 }}
              className="flex items-start gap-2 text-sm"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-primary to-secondary mt-2" />
              <span className="text-muted-foreground">{highlight}</span>
            </motion.div>
          ))}
        </div>

        {/* Technologies */}
        <div className="flex items-center gap-2 flex-wrap">
          <Layers className="h-4 w-4 text-secondary" />
          {project.technologies.map((tech) => (
            <Badge
              key={tech}
              variant="secondary"
              className="bg-muted/50 text-muted-foreground hover:bg-primary/20 hover:text-primary transition-colors text-xs"
            >
              {tech}
            </Badge>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function ProjectsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="projects"
      className="py-24 relative overflow-hidden bg-muted/20"
    >
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A showcase of impactful projects I've contributed to, demonstrating
            my expertise in full-stack development
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-primary via-accent to-secondary mx-auto rounded-full mt-4" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
