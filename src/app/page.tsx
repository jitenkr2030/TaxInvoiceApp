"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import LandingPage from "./landing/page"

export default function Home() {
  const router = useRouter()

  useEffect(() => {
    // Check if user is authenticated
    const isAuthenticated = localStorage.getItem("isAuthenticated")
    
    if (isAuthenticated === "true") {
      router.push("/dashboard")
    }
  }, [router])

  return <LandingPage />
}