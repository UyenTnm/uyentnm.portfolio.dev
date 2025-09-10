"use client";

import { Github, Linkedin, Mail, Twitter, Heart } from "lucide-react";
import { useAnalytics } from "@/hooks/use-analytics";

export function Footer() {
  const { trackEvent, trackInteraction } = useAnalytics();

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
    // {
    //   icon: Twitter,
    //   href: "https://twitter.com/yourusername",
    //   label: "Twitter",
    // },
    {
      icon: Mail,
      href: "mailto:uyen.truongnm@gmail.com",
      label: "Email",
    },
  ];

  const handleSocialClick = (platform, url) => {
    trackEvent("social_link_click", { platform, url });
    trackInteraction("clicks");
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const scrollToTop = () => {
    trackEvent("scroll_to_top");
    trackInteraction("clicks");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-secondary/20 border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="font-heading text-2xl font-bold gradient-text">
              Portfolio
            </div>
            <p className="text-muted-foreground">
              Passionate about learning frontend development and improving user
              experiences. Excited to collaborate and create meaningful
              projects..
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Quick Links</h3>
            <div className="flex flex-col space-y-2 ">
              {[
                { href: "#home", label: "Home" },
                { href: "#about", label: "About" },
                { href: "#projects", label: "Projects" },
                { href: "#contact", label: "Contact" },
              ].map((link) => (
                <button
                  key={link.href}
                  onClick={() => {
                    const element = document.querySelector(link.href);
                    if (element) {
                      element.scrollIntoView({ behavior: "smooth" });
                      trackEvent("footer_navigation", { section: link.label });
                      trackInteraction("clicks");
                    }
                  }}
                  className="text-muted-foreground hover:text-primary transition-colors text-left cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Social Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Connect</h3>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <button
                  key={social.label}
                  onClick={() => handleSocialClick(social.label, social.href)}
                  className="p-2 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors hover-3d cursor-pointer"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <span>Made with</span>
            <Heart className="h-4 w-4 text-red-500 fill-current" />
            <span>by Uyen Truong Ngoc Minh</span>
          </div>

          <div className="flex items-center gap-4 mt-4 md:mt-0">
            <button
              onClick={scrollToTop}
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              Back to top ↑
            </button>
            <span className="text-sm text-muted-foreground">
              © 2025 All rights reserved
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
