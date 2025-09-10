"use client"

import { useEffect } from "react"
import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { ProjectsSection } from "@/components/projects-section"
import { AboutSection } from "@/components/about-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { AnalyticsDashboard } from "@/components/analytics-dashboard"
import { useAnalytics } from "@/hooks/use-analytics"

export default function HomePage() {
  const { trackPageView } = useAnalytics()

  useEffect(() => {
    trackPageView("/")
  }, [trackPageView])

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <AboutSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
      <AnalyticsDashboard />
    </div>
  )
}
