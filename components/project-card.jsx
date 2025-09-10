"use client";

import { useState } from "react";
import { ExternalLink, Github } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAnalytics } from "@/hooks/use-analytics";

export function ProjectCard({ project }) {
  const [isHovered, setIsHovered] = useState(false);
  const { trackEvent, trackInteraction } = useAnalytics();

  const handleProjectClick = (type, url) => {
    trackEvent("project_click", { project: project.title, type, url });
    trackInteraction("clicks");
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <Card
      className="group relative overflow-hidden neon-border hover-3d transition-all duration-300 cursor-pointer"
      onMouseEnter={() => {
        setIsHovered(true);
        trackInteraction("hovers");
      }}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative overflow-hidden">
        <img
          src={project.image || "/placeholder.svg"}
          alt={project.title}
          className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {project.github && (
            <Button
              size="icon"
              variant="secondary"
              className="h-8 w-8"
              onClick={(e) => {
                e.stopPropagation();
                handleProjectClick("github", project.github);
              }}
            >
              <Github className="h-4 w-4" />
            </Button>
          )}
          {project.demo && (
            <Button
              size="icon"
              variant="secondary"
              className="h-8 w-8"
              onClick={(e) => {
                e.stopPropagation();
                handleProjectClick("demo", project.demo);
              }}
            >
              <ExternalLink className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>

      <CardHeader>
        <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors">
          {project.title}
        </CardTitle>
        <CardDescription className="text-sm text-muted-foreground line-clamp-2">
          {project.description}
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <Badge key={tech} variant="secondary" className="text-xs">
              {tech}
            </Badge>
          ))}
        </div>
      </CardContent>

      <CardFooter className="pt-0">
        <div className="flex gap-2 w-full">
          {project.demo && (
            <Button
              variant="default"
              size="sm"
              className="flex-1 cursor-pointer"
              onClick={() => handleProjectClick("demo", project.demo)}
            >
              <ExternalLink className="h-4 w-4 mr-2 " />
              Live Demo
            </Button>
          )}
          {project.github && (
            <Button
              variant="outline"
              size="sm"
              className="flex-1 bg-transparent cursor-pointer"
              onClick={() => handleProjectClick("github", project.github)}
            >
              <Github className="h-4 w-4 mr-2" />
              Code
            </Button>
          )}
        </div>
      </CardFooter>
    </Card>
  );
}
