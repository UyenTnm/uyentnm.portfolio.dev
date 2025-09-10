"use client";

import { useEffect, useState } from "react";
import { Github, Linkedin, Mail, Download } from "lucide-react";

export function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const socialLinks = [
    {
      icon: Github,
      href: "https://github.com/UyenTnm",
      label: "GitHub",
    },
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/in/uyentnm-dev/",
      label: "LinkedIn",
    },
    {
      icon: Mail,
      href: "mailto:uyen.truongnm@gmail.com",
      label: "Email",
    },
  ];

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-4 pt-20"
    >
      <div className="container mx-auto text-center">
        {/* Avatar */}
        <div className="mb-8 flex justify-center">
          <div className="relative floating-animation">
            <div className="neon-border rounded-full p-1 hover-3d animate-tilt">
              <img
                src="/personal/alice_tr.jpeg?height=150&width=150"
                alt="Profile"
                className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto">
          <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
            <span className="gradient-text">Crafting Digital</span>
            <br />
            <span className="text-foreground">Experiences</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Passionate developer creating beautiful, functional, and
            user-centered digital experiences. Specializing in modern web
            technologies and innovative solutions.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button className="neon-border px-8 py-3 rounded-lg font-semibold hover-3d transition-all duration-300">
              <span className="gradient-text cursor-pointer">View My Work</span>
            </button>
            <button className="flex items-center justify-center gap-2 px-8 py-3 bg-secondary hover:bg-secondary/80 rounded-lg font-semibold transition-colors">
              <Download className="h-5 w-5" />
              Download CV
            </button>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-6">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors hover-3d"
                aria-label={social.label}
              >
                <social.icon className="h-6 w-6" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
