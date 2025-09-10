"use client"

import { useState, useEffect } from "react"
import { useAnalytics } from "@/hooks/use-analytics"
import { X, BarChart3, Users, Clock, MousePointer } from "lucide-react"

export function AnalyticsDashboard() {
  const [isOpen, setIsOpen] = useState(false)
  const { analytics, getTopPages, getRecentEvents } = useAnalytics()

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === "A") {
        e.preventDefault()
        setIsOpen(!isOpen)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isOpen])

  if (!isOpen) return null

  const topPages = getTopPages()
  const recentEvents = getRecentEvents()
  const totalPageViews = Object.values(analytics.pageViews).reduce((sum, views) => sum + views, 0)

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-background border border-border rounded-lg shadow-2xl max-w-4xl w-full max-h-[80vh] overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center gap-2">
            <BarChart3 className="h-6 w-6 text-primary" />
            <h2 className="text-2xl font-bold">Analytics Dashboard</h2>
          </div>
          <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-secondary rounded-lg transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(80vh-80px)]">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-secondary/50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Users className="h-5 w-5 text-blue-500" />
                <span className="text-sm font-medium">Page Views</span>
              </div>
              <div className="text-2xl font-bold">{totalPageViews}</div>
            </div>

            <div className="bg-secondary/50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <MousePointer className="h-5 w-5 text-green-500" />
                <span className="text-sm font-medium">Clicks</span>
              </div>
              <div className="text-2xl font-bold">{analytics.interactions.clicks}</div>
            </div>

            <div className="bg-secondary/50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="h-5 w-5 text-purple-500" />
                <span className="text-sm font-medium">Events</span>
              </div>
              <div className="text-2xl font-bold">{analytics.events.length}</div>
            </div>

            <div className="bg-secondary/50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <BarChart3 className="h-5 w-5 text-orange-500" />
                <span className="text-sm font-medium">Interactions</span>
              </div>
              <div className="text-2xl font-bold">
                {analytics.interactions.clicks + analytics.interactions.scrolls + analytics.interactions.hovers}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Top Pages */}
            <div className="bg-secondary/30 rounded-lg p-4">
              <h3 className="text-lg font-semibold mb-4">Top Pages</h3>
              <div className="space-y-2">
                {topPages.length > 0 ? (
                  topPages.map(([page, views]) => (
                    <div key={page} className="flex justify-between items-center py-2">
                      <span className="text-sm">{page}</span>
                      <span className="text-sm font-medium bg-primary/20 px-2 py-1 rounded">{views} views</span>
                    </div>
                  ))
                ) : (
                  <p className="text-muted-foreground text-sm">No page views yet</p>
                )}
              </div>
            </div>

            {/* Recent Events */}
            <div className="bg-secondary/30 rounded-lg p-4">
              <h3 className="text-lg font-semibold mb-4">Recent Events</h3>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {recentEvents.length > 0 ? (
                  recentEvents.map((event, index) => (
                    <div key={index} className="text-sm py-2 border-b border-border/50 last:border-0">
                      <div className="flex justify-between items-start">
                        <span className="font-medium">{event.name}</span>
                        <span className="text-xs text-muted-foreground">
                          {new Date(event.timestamp).toLocaleTimeString()}
                        </span>
                      </div>
                      {event.data && Object.keys(event.data).length > 0 && (
                        <div className="text-xs text-muted-foreground mt-1">{JSON.stringify(event.data)}</div>
                      )}
                    </div>
                  ))
                ) : (
                  <p className="text-muted-foreground text-sm">No events yet</p>
                )}
              </div>
            </div>
          </div>

          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              Press <kbd className="px-2 py-1 bg-secondary rounded text-xs">Ctrl+Shift+A</kbd> to toggle this dashboard
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
