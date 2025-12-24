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
              <div className="absolute inset-4 rounded-full bg-gradient-to-br from-card to-muted flex items-center justify-center border border-border">
                <span className="font-display text-6xl md:text-8xl font-bold gradient-text">
                  HB
                </span>
              </div>

              {/* Floating badges */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-4 -right-4 glass px-4 py-2 rounded-full"
              >
                <span className="text-sm font-medium text-secondary">
                  React.js
                </span>
              </motion.div>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}
                className="absolute -bottom-4 -left-4 glass px-4 py-2 rounded-full"
              >
                <span className="text-sm font-medium text-primary">
                  ASP.NET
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
                  className="glass rounded-xl p-4 text-center hover:neon-border transition-all duration-300"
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
                {languages.map((lang) => (
                  <span
                    key={lang}
                    className="px-3 py-1 text-sm bg-muted rounded-full text-muted-foreground hover:text-foreground hover:bg-primary/10 transition-colors"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
