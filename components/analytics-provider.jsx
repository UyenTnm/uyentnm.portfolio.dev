"use client"

import { useAnalyticsProvider } from "@/hooks/use-analytics"

export function AnalyticsProvider({ children }) {
  const analyticsValue = useAnalyticsProvider()

  return (
    <analyticsValue.AnalyticsContext.Provider value={analyticsValue}>
      {children}
    </analyticsValue.AnalyticsContext.Provider>
  )
}
