import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Award, Trophy, BookOpen, Users, Star, Medal } from "lucide-react";

const achievements = [
  {
    icon: BookOpen,
    title: "IEEE Research Paper",
    subtitle: "ICAST 2022",
    description:
      'Published research paper on "AI-Driven Chatbot and Its Evolution" at the 5th International Conference on Advances in Science and Technology (ICAST).',
    color: "from-primary to-accent",
    link: "https://ieeexplore.ieee.org/document/10039515",
  },
  {
    icon: Trophy,
    title: "BPRD Competition Finalist",
    subtitle: "Top 5 Nationwide",
    description:
      "Selected among top 5 finalists in the Bureau of Police Research and Development website re-designing competition.",
    color: "from-secondary to-neon-blue",
  },
  {
    icon: Medal,
    title: "Postman API Fundamentals",
    subtitle: "Certified Student Expert",
    description:
      "Certified in Postman API Fundamentals with hands-on experience in API testing workflows, basic automation, request flows, and environment variables.",
    color: "from-accent to-neon-cyan",
    link: "https://badges.parchment.com/public/assertions/_fZ6OZ33Q0mVbkrJ-yFD1Q?identity__email=hardik.bandekar%40csinfocomm.com",
  },
];

const extracurricular = [
  {
    icon: Users,
    title: "NSS Member",
    description: "Active participant in National Service Scheme activities",
  },
  {
    icon: Star,
    title: "Creative Council",
    description: "Member of college creative and cultural committee",
  },
  {
    icon: Award,
    title: "Drama Team",
    description: "Core member of college dramatics team",
  },
];

function AchievementCard({
  achievement,
  index,
}: {
  achievement: (typeof achievements)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const Icon = achievement.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30, rotateX: -15 }}
      animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="relative group perspective-1000"
    >
      {/* Glow */}
      <div
        className={`absolute inset-0 bg-gradient-to-r ${achievement.color}
        rounded-2xl opacity-0 group-hover:opacity-30
        transition-opacity duration-500 blur-xl`}
      />

      <div
        className="relative glass rounded-2xl p-8 h-full
        transform transition-transform duration-300
        group-hover:scale-[1.02]"
      >
        {/* Header Row */}
        <div className="flex items-start gap-4 mb-6">
          {/* Icon */}
          <div
            className={`w-16 h-16 shrink-0 rounded-xl bg-gradient-to-r ${achievement.color}
            flex items-center justify-center pulse-glow`}
          >
            <Icon className="h-8 w-8 text-white" />
          </div>

          {/* Title + Subtitle */}
          <div>
            <h3 className="font-display text-xl font-bold text-foreground leading-tight">
              {achievement.title}
            </h3>
            <p className="text-sm text-primary font-medium mt-1">
              {achievement.subtitle}
            </p>
          </div>
        </div>

        {/* Description */}
        <p className="text-muted-foreground leading-relaxed">
          {achievement.description}
        </p>

        {/* CTA ONLY */}
        {achievement.link && (
          <>
            {achievement.title.includes("IEEE") && (
              <a
                href={achievement.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-4 text-sm font-medium text-primary
                  hover:underline underline-offset-4"
              >
                View Paper →
              </a>
            )}

            {achievement.title.includes("Postman") && (
              <a
                href={achievement.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-4 text-sm font-medium text-primary
                  hover:underline underline-offset-4"
              >
                View Credential →
              </a>
            )}
          </>
        )}
      </div>
    </motion.div>
  );
}

export default function AchievementsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="achievements" className="py-24 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -translate-y-1/2" />

      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Achievements & <span className="gradient-text">Recognition</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Milestones that mark my professional and academic journey
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-primary via-accent to-secondary mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Main achievements */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {achievements.map((achievement, index) => (
            <AchievementCard
              key={achievement.title}
              achievement={achievement}
              index={index}
            />
          ))}
        </div>

        {/* Extracurricular */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <h3 className="font-display text-2xl font-semibold text-center mb-8 text-foreground">
            Extracurricular Activities
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {extracurricular.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                className="glass rounded-xl p-6 text-center transition-all duration-300 hover:shadow-[0_0_30px_rgba(99,102,241,0.35)] hover:-translate-y-1 hover:neon-border"
              >
                <item.icon className="h-8 w-8 mx-auto mb-3 text-secondary" />
                <h4 className="font-medium text-foreground mb-1">
                  {item.title}
                </h4>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
