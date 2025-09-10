"use client";

import { useEffect, useRef } from "react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAnalytics } from "@/hooks/use-analytics";
import { Code, Palette, Zap, Users } from "lucide-react";

export function AboutSection() {
  const sectionRef = useRef(null);
  const { trackEvent } = useAnalytics();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            trackEvent("section_view", { section: "about" });
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [trackEvent]);

  const skills = {
    Frontend: [
      "HTML",
      "CSS",
      "ReactJs",
      // "Next.js",
      // "Vue.js",
      // "TypeScript",
      "Tailwind CSS",
      // "Framer Motion",
    ],
    // Backend: ["Node.js", "Python", "PostgreSQL", "MongoDB", "Redis", "GraphQL"],
    Tools: ["Git", "Netlify", "VS Code"],
    "Soft Skills": ["Problem Solving", "Communication", "Project Management"],
  };

  const experiences = [
    {
      icon: Code,
      title: "Frontend Development",
      description:
        "Building responsive and user-friendly web interfaces using modern frontend technologies.",
    },
    {
      icon: Palette,
      title: "UI Implementation",
      description:
        "Translating design mockups into clean, functional, and accessible interfaces.",
    },
    {
      icon: Zap,
      title: "Performance Awareness",
      description:
        "Applying best practices to improve loading speed and smooth user interactions.",
    },
    {
      icon: Users,
      title: "Collaboration",
      description:
        "Working effectively with clients and teams to deliver quality web solutions.",
    },
  ];

  return (
    <section id="about" ref={sectionRef} className="py-20 px-4 bg-secondary/20">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span className="gradient-text">About Me</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            I’m a frontend developer passionate about creating responsive,
            visually appealing, and user-centered websites. With experience in
            HTML, CSS, JavaScript, ReactJS, and TailwindCSS, I transform ideas
            into functional, intuitive, and accessible digital products.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Experience Cards */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold mb-6">What I Do</h3>
            {experiences.map((exp, index) => (
              <Card
                key={index}
                className="hover-3d transition-all duration-300"
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <exp.icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{exp.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription>{exp.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Skills */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold mb-6">Skills & Technologies</h3>
            {Object.entries(skills).map(([category, skillList]) => (
              <div key={category} className="space-y-3">
                <h4 className="text-lg font-semibold text-primary">
                  {category}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {skillList.map((skill) => (
                    <Badge
                      key={skill}
                      variant="secondary"
                      className="hover:bg-primary/20 transition-colors"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { number: "10+", label: "Projects Completed & Practice Works" },
            { number: "1+", label: "Years Experience" },
            { number: "5+", label: "Teachnologies Learned" },
            { number: "100%", label: "Satisfaction Rate" },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                {stat.number}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
