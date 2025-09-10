"use client"

import { useState } from "react"
import { useAnalytics } from "@/hooks/use-analytics"

export function useContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)
  const { trackEvent } = useAnalytics()

  const submitForm = async (data) => {
    setIsSubmitting(true)
    setSubmitStatus(null)

    try {
      // Simulate form submission
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Track successful submission
      trackEvent("contact_form_submit", {
        name: data.name,
        email: data.email,
        subject: data.subject,
      })

      setSubmitStatus("success")
      return { success: true }
    } catch (error) {
      trackEvent("contact_form_error", { error: error.message })
      setSubmitStatus("error")
      return { success: false, error: error.message }
    } finally {
      setIsSubmitting(false)
    }
  }

  const resetForm = () => {
    setSubmitStatus(null)
  }

  return {
    isSubmitting,
    submitStatus,
    submitForm,
    resetForm,
  }
}
