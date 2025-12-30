"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, GraduationCap, Award } from "lucide-react";

/* ======================= TYPES ======================= */
type BaseItem = {
  title: string;
  organization: string;
  period: string;
  description: string[];
};

type WorkItem = BaseItem & {
  type: "work";
  location: string;
};

type EducationItem = BaseItem & {
  type: "education";
  location: string;
  score: string;
};

type TimelineItemType = WorkItem | EducationItem;

/* ======================= DATA ======================= */
const experiences: WorkItem[] = [
  {
    type: "work",
    title: "Software Developer",
    organization: "CS Infocomm Pvt. Ltd.",
    period: "May 2023 – Present",
    location: "Mumbai, Maharashtra, India",
    description: [
      "Designed, developed, and deployed multiple full-stack web applications using ASP.NET MVC and React.js.",
      "Integrated Genesys APIs to automate call workflows and enhance customer support efficiency.",
      "Improved application and API performance by optimizing database queries and frontend state management.",
      "Built, tested, and documented RESTful APIs using Postman and Swagger to ensure seamless integrations.",
      "Deployed and maintained applications on IIS, collaborating with cross-functional teams to deliver secure, high-quality solutions on time.",
    ],
  },
];

const education: EducationItem[] = [
  {
    type: "education",
    title: "B.E. in Information Technology",
    organization: "Vidyalankar Institute of Technology",
    period: "2019 – 2023",
    location: "Mumbai, Maharashtra, India",
    score: "9.3/10",
    description: [
      "Strong foundation in Data Structures, Algorithms, DBMS, Operating Systems, and Software Engineering.",
      "Completed academic projects in web development, databases, and application design.",
    ],
  },
];

/* ======================= SECTION LABEL ======================= */
function TimelineSectionLabel({ label }: { label: string }) {
  return (
    <div className="relative flex items-center justify-center my-20">
      <span className="absolute w-full h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <span className="relative z-10 px-6 py-2 text-xs font-semibold tracking-widest uppercase glass rounded-full text-primary">
        {label}
      </span>
    </div>
  );
}

/* ======================= TIMELINE ITEM ======================= */
function TimelineItem({
  item,
  index,
  isLast,
}: {
  item: TimelineItemType;
  index: number;
  isLast: boolean;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true });

  const Icon =
    item.type === "work"
      ? Briefcase
      : item.type === "education"
      ? GraduationCap
      : Award;

  const badgeColor =
    item.type === "work"
      ? "bg-primary text-primary-foreground"
      : item.type === "education"
      ? "bg-secondary text-secondary-foreground"
      : "bg-accent text-accent-foreground";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="flex flex-col items-center text-center"
    >
      {/* TIMELINE DOT */}
      {/* <div className="relative mb-6">
        <span className="absolute inset-0 rounded-full bg-primary/40 animate-ping" />
        <div className="relative z-10 w-4 h-4 rounded-full bg-gradient-to-r from-primary to-secondary ring-4 ring-background" />
      </div> */}

      {/* CARD */}
      <motion.div
        whileHover={{ scale: 1.02, y: -4 }}
        transition={{ type: "spring", stiffness: 200, damping: 18 }}
        className="w-full md:w-[1000px] glass rounded-xl p-6 hover:shadow-[0_0_40px_rgba(99,102,241,0.15)] transition-all duration-300"
      >
        <div className="flex items-center justify-center gap-3 mb-3">
          <div className={`p-2 rounded-lg ${badgeColor}`}>
            <Icon className="h-4 w-4" />
          </div>
          <div>
            <h3 className="font-display text-lg font-semibold text-foreground">
              {item.title}
            </h3>
            <p className="text-sm text-primary">{item.organization}</p>
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground mb-4">
          <span>{item.period}</span>
          <span>•</span>
          <span>{item.location}</span>
          {item.type === "education" && (
            <>
              <span>•</span>
              <span>{item.score}</span>
            </>
          )}
        </div>

        <ul className="space-y-2 text-left">
          {item.description.map((desc, i) => (
            <li key={i} className="text-sm text-muted-foreground flex gap-2">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
              <span>{desc}</span>
            </li>
          ))}
        </ul>
      </motion.div>

      {/* LINE */}
      {!isLast && (
        <div className="w-px h-16 bg-gradient-to-b from-primary to-secondary " />
      )}
    </motion.div>
  );
}

/* ======================= MAIN SECTION ======================= */
export default function TimelineSection() {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section id="experience" className="py-28 relative overflow-hidden">
      {/* BACKGROUND BLOBS */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4" ref={ref}>
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Experience & <span className="gradient-text">Education</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From academic foundations to real-world software development
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-primary via-accent to-secondary mx-auto rounded-full mt-6" />
        </motion.div>

        {/* TIMELINE */}
        <div className="relative max-w-4xl mx-auto">
          {/* <TimelineSectionLabel label="Professional Experience" /> */}
          {experiences.map((item, i) => (
            <TimelineItem
              key={`work-${i}`}
              item={item}
              index={i}
              isLast={false}
            />
          ))}

          {/* <TimelineSectionLabel label="Education" /> */}
          {education.map((item, i) => (
            <TimelineItem
              key={`edu-${i}`}
              item={item}
              index={i}
              isLast={i === education.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
