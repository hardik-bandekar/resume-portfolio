import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Languages, Award, Code2 } from "lucide-react";

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const languages = ["English", "Hindi", "Marathi", "German (A1)"];

  const highlights = [
    { icon: Code2, label: "Full-Stack Dev", value: "2+ Years" },
    { icon: Award, label: "IEEE Published", value: "Research Paper" },
    { icon: MapPin, label: "Location", value: "Mumbai, IN" },
  ];

  const skillBadges = [
    { label: "React.js", className: "-top-4 -right-4 text-secondary" },
    { label: "Next.js", className: "top-10 -left-8 text-primary" },
    { label: "TypeScript", className: "top-1/2 -right-14 text-accent" },
    { label: "ASP.NET MVC", className: "-bottom-4 left-6 text-primary" },
    { label: ".NET Framework", className: "bottom-16 -left-10 text-secondary" },
    { label: "SQL Server", className: "bottom-4 right-10 text-accent" },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background decoration */}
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
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary via-accent to-secondary mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Profile Image/Avatar */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96 mx-auto">
              {/* Animated border */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary via-accent to-secondary animate-spin-slow opacity-60" />
              <div className="absolute inset-2 rounded-full bg-background" />

              {/* Avatar placeholder with initials */}
              <div className="absolute inset-2 rounded-full bg-gradient-to-br from-card to-muted flex items-center justify-center border border-border">
                <span className="font-display text-6xl md:text-8xl font-bold gradient-text">
                  HB
                </span>
              </div>

              {/* Floating badges */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3.2, repeat: Infinity }}
                className="absolute -top-10 left-10 -translate-x-1/2 glass px-4 py-2 rounded-full"
              >
                <span className="text-sm font-medium text-accent">
                  TypeScript
                </span>
              </motion.div>

              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 0.2 }}
                className="absolute -top-20 right-6 glass px-4 py-2 rounded-full"
              >
                <span className="text-sm font-medium text-secondary">
                  React.js
                </span>
              </motion.div>

              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 3.1, repeat: Infinity, delay: 0.4 }}
                className="absolute -top-6 -left-20 glass px-4 py-2 rounded-full"
              >
                <span className="text-sm font-medium text-primary">
                  Next.js
                </span>
              </motion.div>

              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 3.1, repeat: Infinity, delay: 0.4 }}
                className="absolute -left-40 top-10 glass px-4 py-2 rounded-full"
              >
                <span className="text-sm font-medium text-primary">IIS</span>
              </motion.div>

              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3.4, repeat: Infinity }}
                className="absolute top-20 right-[-10rem] glass px-4 py-2 rounded-full"
              >
                <span className="text-sm font-medium text-secondary">
                  Swagger
                </span>
              </motion.div>

              {/* Genesys Cloud – right center */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 3.6, repeat: Infinity, delay: 0.6 }}
                className="absolute top-1/2 -translate-y-1/2 right-[-6.5rem] glass px-4 py-2 rounded-full"
              >
                <span className="text-sm font-medium text-secondary">
                  Genesys Cloud
                </span>
              </motion.div>

              {/* REST APIs – lower right */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3.8, repeat: Infinity, delay: 0.8 }}
                className="absolute bottom-22 right-[-4rem] glass px-4 py-2 rounded-full"
              >
                <span className="text-sm font-medium text-accent">
                  REST APIs
                </span>
              </motion.div>

              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                className="absolute bottom-3 right-[-2.5rem] glass px-4 py-2 rounded-full"
              >
                <span className="text-sm font-medium text-accent">
                  Tailwind CSS
                </span>
              </motion.div>

              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 3.3, repeat: Infinity }}
                className="absolute top-24 -left-10 glass px-4 py-2 rounded-full"
              >
                <span className="text-sm font-medium text-primary">
                  Postman
                </span>
              </motion.div>

              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}
                className="absolute top-2/3 -translate-y-1/2 -left-40 glass px-4 py-2 rounded-full"
              >
                <span className="text-sm font-medium text-secondary">
                  .NET Framework
                </span>
              </motion.div>

              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 3.7, repeat: Infinity, delay: 0.7 }}
                className="absolute bottom-10 -left-10 glass px-4 py-2 rounded-full"
              >
                <span className="text-sm font-medium text-primary">
                  ASP.NET MVC
                </span>
              </motion.div>

              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 4.1, repeat: Infinity }}
                className="absolute -bottom-20 left-1/2 -translate-x-1/2 glass px-4 py-2 rounded-full"
              >
                <span className="text-sm font-medium text-accent">
                  SQL Server
                </span>
              </motion.div>

              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.3, repeat: Infinity, delay: 0.9 }}
                className="absolute -bottom-10 right-[14rem] glass px-4 py-2 rounded-full"
              >
                <span className="text-sm font-medium text-primary">
                  Bootstrap
                </span>
              </motion.div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm a passionate{" "}
              <span className="text-foreground font-medium">
                Full-Stack Developer
              </span>{" "}
              with over 2 years of experience in designing, developing, and
              deploying dynamic web applications. I specialize in{" "}
              <span className="text-primary">ASP.NET MVC</span>,{" "}
              <span className="text-secondary">React.js</span>, and{" "}
              <span className="text-accent">Next.js</span>, with a strong focus
              on creating seamless user experiences.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed">
              My expertise spans both front-end and back-end technologies,
              allowing me to build comprehensive solutions that drive business
              value. I'm committed to writing clean, maintainable code and
              staying updated with the latest industry trends.
            </p>

            {/* Highlight cards */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              {highlights.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  className="glass neon-hover rounded-xl p-4 text-center transition-all duration-300"
                >
                  <item.icon className="h-6 w-6 mx-auto mb-2 text-primary" />
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">
                    {item.label}
                  </div>
                  <div className="text-sm font-medium text-foreground mt-1">
                    {item.value}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Languages */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.9 }}
              className="pt-4"
            >
              <div className="flex items-center gap-2 mb-3">
                <Languages className="h-5 w-5 text-secondary" />
                <span className="text-sm font-medium text-foreground">
                  Languages
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {languages.map((lang, index) => (
                  <motion.span
                    key={lang}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.3, delay: 1 + index * 0.1 }}
                    className="
                      glass px-3 py-1.5 text-sm rounded-full
                      text-muted-foreground
                      border border-border
                      hover:text-foreground
                      hover:border-primary/60
                      hover:shadow-[0_0_12px_rgba(99,102,241,0.4)]
                      transition-all duration-300
                    "
                  >
                    {lang}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
