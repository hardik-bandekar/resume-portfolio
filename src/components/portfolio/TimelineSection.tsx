import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, GraduationCap, Award, MapPin } from "lucide-react";

type ItemType = "work" | "education" | "achievement";

interface TimelineItemType {
  type: ItemType;
  title: string;
  organization: string;
  period: string;
  location?: string;
  description: string[];
}

const data: TimelineItemType[] = [
  {
    type: "work",
    title: "Software Developer",
    organization: "CS Infocomm",
    period: "May 2023 – Present",
    location: "Mumbai, India",
    description: [
      "Designed and developed dynamic web applications using ASP.NET MVC, Next.js, React, Entity Framework, and MS SQL Server",
      "Managed project phases from design to deployment, ensuring timely delivery",
      "Worked closely with clients to gather requirements and deliver customized solutions",
      "Resolved critical bugs during maintenance, enhancing system reliability",
    ],
  },
  {
    type: "education",
    title: "B.E. in Computer Engineering",
    organization: "Xavier Institute of Engineering",
    period: "2019 – 2023",
    location: "Mumbai University",
    description: [
      "CGPA: 9.3",
      "IEEE Research Paper Published",
      "Active member of NSS and Drama Team",
    ],
  },
  {
    type: "achievement",
    title: "IEEE Research Paper",
    organization: "CICT 2023",
    period: "2023",
    description: [
      "Published paper on Fake Speech Detection using Machine Learning algorithms",
    ],
  },
  {
    type: "achievement",
    title: "BPRD Website Competition",
    organization: "Bureau of Police Research and Development",
    period: "2022",
    description: ["Top 5 Finalist among nationwide participants"],
  },
];

function TimelineCard({
  item,
  index,
}: {
  item: TimelineItemType;
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const isLeft = index % 2 === 0;

  const Icon =
    item.type === "work"
      ? Briefcase
      : item.type === "education"
      ? GraduationCap
      : Award;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6 }}
      className={`relative flex md:items-start ${
        isLeft ? "md:flex-row-reverse" : ""
      } gap-8`}
    >
      {/* Card */}
      <div className="w-full md:w-[calc(50%-2rem)]">
        <div className="glass rounded-xl p-6 hover:neon-border transition-all duration-300">
          <div
            className={`flex items-start gap-3 mb-3 ${
              isLeft ? "md:flex-row-reverse md:text-right" : ""
            }`}
          >
            <div className="p-2 rounded-lg bg-primary/10 text-primary">
              <Icon className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="text-sm text-primary">{item.organization}</p>
            </div>
          </div>

          <div
            className={`flex items-center gap-2 text-xs text-muted-foreground mb-4 ${
              isLeft ? "md:justify-end" : ""
            }`}
          >
            <span>{item.period}</span>
            {item.location && (
              <>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {item.location}
                </span>
              </>
            )}
          </div>

          <ul
            className={`space-y-2 text-sm text-muted-foreground ${
              isLeft ? "md:text-right" : ""
            }`}
          >
            {item.description.map((d, i) => (
              <li key={i}>{d}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Timeline dot */}
      <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-r from-primary to-secondary ring-4 ring-background z-10" />
    </motion.div>
  );
}

export default function TimelineSection() {
  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 blur-3xl rounded-full" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 blur-3xl rounded-full" />

      <div className="container mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">
            Experience & <span className="gradient-text">Education</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mt-2">
            My professional journey and academic achievements
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-primary via-accent to-secondary mx-auto rounded-full mt-4" />
        </div>

        {/* Timeline */}
        <div className="relative max-w-5xl mx-auto">
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-secondary" />

          <div className="space-y-16">
            {data.map((item, index) => (
              <TimelineCard key={index} item={item} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
