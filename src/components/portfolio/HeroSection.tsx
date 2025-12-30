import { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { ChevronDown, Download, Eye } from "lucide-react";
import { Button } from "../ui/button";
import TypeWriter from "../ui/typewriter";

const Scene3D = lazy(() => import("../ui/scene3D"));

export default function HeroSection() {
  const roles = [
    "Full-Stack Developer",
    "React.js Developer",
    "ASP.NET MVC Specialist",
    "API & Database Engineer",
    "Problem Solver",
  ];

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <Suspense fallback={<div className="absolute inset-0" />}>
        <Scene3D />
      </Suspense>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/70 to-black z-10" />

      {/* Content */}
      <div className="relative z-20 container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-6"
        >
          {/* Greeting */}
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-secondary font-medium tracking-widest uppercase text-md md:text-base"
          >
            Hello, I'm
          </motion.p>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight"
          >
            <span className="text-foreground">Hardik</span>{" "}
            <span className="gradient-text">Bandekar</span>
          </motion.h1>

          {/* Typing effect */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-2xl md:text-4xl font-display font-semibold h-16 flex items-center justify-center"
          >
            <TypeWriter
              texts={roles}
              speed={80}
              deleteSpeed={40}
              pauseDuration={1500}
            />
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
          >
            Crafting exceptional digital experiences with modern web
            technologies. Passionate about building scalable, user-centric
            applications.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6"
          >
            <Button
              size="lg"
              className="group relative overflow-hidden bg-primary hover:bg-primary/90 text-primary-foreground font-display px-8 py-6 text-lg neon-glow"
              onClick={() => scrollToSection("projects")}
            >
              <Eye className="mr-2 h-5 w-5 transition-transform group-hover:scale-110" />
              View Projects
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="group border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground font-display px-8 py-6 text-lg"
              onClick={() => scrollToSection("resume")}
            >
              <Download className="mr-2 h-5 w-5 transition-transform group-hover:-translate-y-1" />
              Download Resume
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4 }}
            className="grid grid-cols-3 gap-8 max-w-lg mx-auto pt-12"
          >
            {[
              { value: "2+", label: "Years Exp" },
              { value: "4+", label: "Projects" },
              { value: "IEEE", label: "Published" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 1.5 + index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-display font-bold gradient-text">
                  {stat.value}
                </div>
                <div className="text-muted-foreground text-sm uppercase tracking-wider">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 text-gray-400 hover:text-purple-400 cursor-pointer"
        onClick={() => scrollToSection("about")}
      >
        <ChevronDown className="h-7 w-7" />
      </motion.div>
    </section>
  );
}
