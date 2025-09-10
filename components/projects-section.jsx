"use client";

import { useEffect, useRef } from "react";
import { ProjectCard } from "@/components/project-card";
import { useAnalytics } from "@/hooks/use-analytics";

export function ProjectsSection() {
  const sectionRef = useRef(null);
  const { trackEvent } = useAnalytics();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            trackEvent("section_view", { section: "projects" });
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

  const projects = [
    // E-Commerce Platform
    // {
    //   title: "E-Commerce Platform",
    //   description:
    //     "Modern e-commerce solution with advanced features including real-time inventory, payment processing, and admin dashboard.",
    //   image: "/placeholder.svg?height=300&width=400",
    //   technologies: ["Next.js", "TypeScript", "Stripe", "Prisma", "PostgreSQL"],
    //   github: "https://github.com/yourusername/ecommerce-platform",
    //   demo: "https://ecommerce-demo.vercel.app",
    // },
    // Pig Game
    {
      title: "Pig Game",
      description:
        "A turn-based dice game where players race to reach a target score. Built with vanilla JavaScript, focusing on DOM manipulation, game logic, and interactive UI.",
      image: "/placeholder.svg?height=300&width=400",
      technologies: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/UyenTnm/pig-game",
      demo: "https://taskmanager-demo.vercel.app",
    },
    // Guess Number
    {
      title: "Guess Number",
      description:
        "A number guessing game where players try to find the secret number within the fewest attempts. Built with vanilla JavaScript, focusing on DOM manipulation, conditional logic, and dynamic feedback.",
      image: "/projects/guess-number.png?height=300&width=400",
      technologies: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/UyenTnm/guessnumbergame",
      demo: "https://guessnumbergame-uyentnm.vercel.app/",
    },

    // Chess Game
    {
      title: "Chess Game",
      description:
        "An interactive chess game built with React.js, featuring piece-specific movement logic, game history tracking, dynamic scoring, and responsive design. Demonstrates component-based architecture, state management, and algorithmic thinking in frontend development.",
      image: "/placeholder.svg?height=300&width=400",
      technologies: ["React", "JavaScript", "CSS"],
      github: "https://github.com/yourusername/social-analytics",
      demo: "https://analytics-demo.vercel.app",
    },
    // Voice Note
    {
      title: "Voice Note Web",
      description: "....",
      image: "/placeholder.svg?height=300&width=400",
      technologies: ["Reactjs", "Tailwind"],
      github: "https://github.com/yourusername/lms-platform",
      demo: "https://lms-demo.vercel.app",
    },
    // Cryptocurrency Tracker
    // {
    //   title: "Cryptocurrency Tracker",
    //   description:
    //     "Real-time cryptocurrency tracking application with portfolio management, price alerts, and market analysis.",
    //   image: "/placeholder.svg?height=300&width=400",
    //   technologies: ["React Native", "CoinGecko API", "Redux", "Firebase"],
    //   github: "https://github.com/yourusername/crypto-tracker",
    //   demo: "https://crypto-demo.vercel.app",
    // },
  ];

  return (
    <section id="projects" ref={sectionRef} className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span className="gradient-text">Featured Projects</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A showcase of my practice and personal projects, featuring
            interactive web applications built with modern technologies and a
            focus on clean, user-friendly design.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
