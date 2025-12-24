import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";

const technicalSkills = [
  { name: "C#", level: 90 },
  { name: "ASP.NET MVC", level: 85 },
  { name: "React.js", level: 85 },
  { name: "Next.js", level: 80 },
  { name: "TypeScript", level: 80 },
  { name: "JavaScript", level: 90 },
  { name: "HTML5 / CSS3", level: 95 },
  { name: "SQL Server", level: 85 },
  { name: "Entity Framework", level: 80 },
  { name: "REST APIs", level: 85 },
];

const hardSkills = [
  { name: "Problem Solving", level: 90 },
  { name: "Data Structures", level: 85 },
  { name: "System Design", level: 75 },
  { name: "Database Design", level: 80 },
  { name: "Git / Version Control", level: 85 },
  { name: "Agile / Scrum", level: 80 },
];

const softSkills = [
  { name: "Communication", level: 85 },
  { name: "Team Collaboration", level: 90 },
  { name: "Time Management", level: 85 },
  { name: "Adaptability", level: 90 },
  { name: "Leadership", level: 75 },
  { name: "Critical Thinking", level: 85 },
];

function SkillBar({
  name,
  level,
  delay,
}: {
  name: string;
  level: number;
  delay: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className="space-y-2"
    >
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-foreground">{name}</span>
        <span className="text-xs text-muted-foreground">{level}%</span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1, delay: delay + 0.2, ease: "easeOut" }}
          className="h-full rounded-full bg-gradient-to-r from-primary via-accent to-secondary"
          style={{ boxShadow: "0 0 10px hsl(var(--primary) / 0.5)" }}
        />
      </div>
    </motion.div>
  );
}

function CircularSkill({
  name,
  level,
  delay,
}: {
  name: string;
  level: number;
  delay: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const circumference = 2 * Math.PI * 40;
  const strokeDashoffset = circumference - (level / 100) * circumference;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5, delay }}
      className="flex flex-col items-center gap-2"
    >
      <div className="relative w-24 h-24">
        <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
          {/* Background circle */}
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke="hsl(var(--muted))"
            strokeWidth="8"
          />
          {/* Progress circle */}
          <motion.circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke="url(#gradient)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={
              isInView
                ? { strokeDashoffset }
                : { strokeDashoffset: circumference }
            }
            transition={{ duration: 1.5, delay: delay + 0.2, ease: "easeOut" }}
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="hsl(var(--primary))" />
              <stop offset="50%" stopColor="hsl(var(--accent))" />
              <stop offset="100%" stopColor="hsl(var(--secondary))" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-lg font-bold text-foreground">{level}%</span>
        </div>
      </div>
      <span className="text-sm text-center text-muted-foreground">{name}</span>
    </motion.div>
  );
}

export default function SkillsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeTab, setActiveTab] = useState("technical");

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-muted/20">
      {/* Background decorations */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-72 h-72 bg-secondary/5 rounded-full blur-3xl -translate-y-1/2" />

      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A comprehensive overview of my technical expertise and professional
            competencies
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-primary via-accent to-secondary mx-auto rounded-full mt-4" />
        </motion.div>

        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="max-w-4xl mx-auto"
        >
          <TabsList className="grid grid-cols-3 w-full max-w-md mx-auto mb-12 bg-muted/50">
            <TabsTrigger
              value="technical"
              className="font-display data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Technical
            </TabsTrigger>
            <TabsTrigger
              value="hard"
              className="font-display data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Hard Skills
            </TabsTrigger>
            <TabsTrigger
              value="soft"
              className="font-display data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Soft Skills
            </TabsTrigger>
          </TabsList>

          <TabsContent value="technical" className="mt-0">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="grid md:grid-cols-2 gap-6"
            >
              {technicalSkills.map((skill, index) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  delay={index * 0.05}
                />
              ))}
            </motion.div>
          </TabsContent>

          <TabsContent value="hard" className="mt-0">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-3 md:grid-cols-6 gap-6"
            >
              {hardSkills.map((skill, index) => (
                <CircularSkill
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  delay={index * 0.1}
                />
              ))}
            </motion.div>
          </TabsContent>

          <TabsContent value="soft" className="mt-0">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-3 md:grid-cols-6 gap-6"
            >
              {softSkills.map((skill, index) => (
                <CircularSkill
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  delay={index * 0.1}
                />
              ))}
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
