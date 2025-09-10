"use client"

import { useState, useCallback, useContext, createContext } from "react"

const AnalyticsContext = createContext(null)

export function useAnalytics() {
  const context = useContext(AnalyticsContext)
  if (!context) {
    throw new Error("useAnalytics must be used within an AnalyticsProvider")
  }
  return context
}

export function useAnalyticsProvider() {
  const [analytics, setAnalytics] = useState({
    pageViews: {},
    events: [],
    sessions: 0,
    totalTime: 0,
    interactions: {
      clicks: 0,
      scrolls: 0,
      hovers: 0,
    },
  })

  const trackPageView = useCallback((page) => {
    setAnalytics((prev) => ({
      ...prev,
      pageViews: {
        ...prev.pageViews,
        [page]: (prev.pageViews[page] || 0) + 1,
      },
    }))
  }, [])

  const trackEvent = useCallback((eventName, data = {}) => {
    const event = {
      name: eventName,
      data,
      timestamp: new Date().toISOString(),
    }
    setAnalytics((prev) => ({
      ...prev,
      events: [...prev.events.slice(-49), event],
    }))
  }, [])

  const trackInteraction = useCallback((type) => {
    setAnalytics((prev) => ({
      ...prev,
      interactions: {
        ...prev.interactions,
        [type]: prev.interactions[type] + 1,
      },
    }))
  }, [])

  const getTopPages = useCallback(() => {
    return Object.entries(analytics.pageViews)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5)
  }, [analytics.pageViews])

  const getRecentEvents = useCallback(() => {
    return analytics.events.slice(-10).reverse()
  }, [analytics.events])

  return {
    analytics,
    trackPageView,
    trackEvent,
    trackInteraction,
    getTopPages,
    getRecentEvents,
    AnalyticsContext,
  }
}
