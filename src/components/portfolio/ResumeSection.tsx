import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  Download,
  FileText,
  User,
  Briefcase,
  GraduationCap,
  Code,
  Eye,
  EyeOff,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Button } from "../ui/button";

export default function ResumeSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const [showDetails, setShowDetails] = useState(true);
  const [activeTab, setActiveTab] = useState("summary");

  const resumeSections = [
    {
      id: "summary",
      icon: User,
      title: "Summary",
      content:
        "Full-Stack Developer with 2+ years of experience in designing, developing, and deploying dynamic web applications. Proficient in ASP.NET MVC, React.js, and Next.js with a strong focus on seamless user experiences and high-quality solutions.",
    },
    {
      id: "experience",
      icon: Briefcase,
      title: "Experience",
      items: [
        {
          title: "Software Developer",
          company: "CS Infocomm",
          period: "May 2023 – Present",
          points: [
            "Developed web applications using ASP.NET MVC, Next.js, React",
            "Managed full project lifecycle from design to deployment",
            "Collaborated with clients for requirement gathering",
          ],
        },
      ],
    },
    {
      id: "education",
      icon: GraduationCap,
      title: "Education",
      items: [
        {
          title: "B.E. Computer Engineering",
          company: "Xavier Institute of Engineering",
          period: "2019 – 2023",
          points: ["CGPA: 9.3", "Mumbai University"],
        },
      ],
    },
    {
      id: "skills",
      icon: Code,
      title: "Technical Skills",
      skills: [
        {
          category: "Languages",
          items: ["C#", "JavaScript", "TypeScript", "SQL"],
        },
        {
          category: "Frameworks",
          items: ["ASP.NET MVC", "React.js", "Next.js", "Entity Framework"],
        },
        {
          category: "Databases",
          items: ["MS SQL Server", "PostgreSQL", "MongoDB"],
        },
        {
          category: "Tools",
          items: ["Git", "Azure DevOps", "VS Code", "Postman"],
        },
      ],
    },
  ];

  return (
    <section id="resume" className="py-24 relative overflow-hidden bg-muted/20">
      {/* Background decorations */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Interactive <span className="gradient-text">Resume</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore my qualifications or download the full resume
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-primary via-accent to-secondary mx-auto rounded-full mt-4" />
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {/* Controls */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="flex flex-col sm:flex-row justify-center gap-4 mb-8"
          >
            <Button
              onClick={() => setShowDetails((p) => !p)}
              variant="outline"
              className="border-border hover:border-primary hover:text-primary"
            >
              {showDetails ? (
                <EyeOff className="mr-2 h-4 w-4" />
              ) : (
                <Eye className="mr-2 h-4 w-4" />
              )}
              {showDetails ? "Compact View" : "Detailed View"}
            </Button>

            <a href="/resume.pdf" download>
              <Button className="bg-primary hover:bg-primary/90 text-white neon-glow">
                <Download className="mr-2 h-4 w-4" />
                Download PDF
              </Button>
            </a>
          </motion.div>

          {/* Resume Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="glass rounded-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-primary/20 via-accent/20 to-secondary/20 p-8 text-center border-b border-border">
              <div className="w-20 h-20 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center mx-auto mb-4">
                <FileText className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold">Hardik Bandekar</h3>
              <p className="text-primary font-medium">Full-Stack Developer</p>
              <p className="text-sm text-muted-foreground mt-2">
                Mumbai, Maharashtra | hardik.bandekar@email.com
              </p>
            </div>

            {/* Tabs */}
            <Tabs
              value={activeTab}
              onValueChange={setActiveTab}
              className="p-6"
            >
              <TabsList className="grid grid-cols-4 w-full bg-muted/50 mb-6">
                {resumeSections.map((section) => (
                  <TabsTrigger
                    key={section.id}
                    value={section.id}
                    className="text-xs sm:text-sm font-medium"
                  >
                    <section.icon className="h-4 w-4 mr-1 sm:mr-2" />
                    <span className="hidden sm:inline">{section.title}</span>
                  </TabsTrigger>
                ))}
              </TabsList>

              {resumeSections.map((section) => (
                <TabsContent key={section.id} value={section.id}>
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4"
                  >
                    {"content" in section && (
                      <p className="text-muted-foreground leading-relaxed">
                        {section.content}
                      </p>
                    )}

                    {"items" in section &&
                      section.items?.map((item, index) => (
                        <div key={index} className="p-4 bg-muted/30 rounded-lg">
                          <div className="flex justify-between mb-2">
                            <h4 className="font-semibold">{item.title}</h4>
                            <span className="text-sm text-primary">
                              {item.period}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">
                            {item.company}
                          </p>
                          {showDetails && (
                            <ul className="space-y-1">
                              {item.points.map((point, i) => (
                                <li
                                  key={i}
                                  className="text-sm text-muted-foreground flex gap-2"
                                >
                                  <span className="text-primary">•</span>
                                  {point}
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}

                    {"skills" in section && (
                      <div className="grid sm:grid-cols-2 gap-4">
                        {section.skills?.map((group) => (
                          <div
                            key={group.category}
                            className="p-4 bg-muted/30 rounded-lg"
                          >
                            <h4 className="font-semibold mb-2">
                              {group.category}
                            </h4>
                            <div className="flex flex-wrap gap-2">
                              {group.items.map((skill) => (
                                <span
                                  key={skill}
                                  className="px-2 py-1 text-xs bg-primary/10 text-primary rounded-md"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                </TabsContent>
              ))}
            </Tabs>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
