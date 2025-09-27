"use client"

import { useState, useEffect } from 'react'
import { portfolioData } from '@/data/portfolio'

export function useDynamicBio() {
  // Create a combined array with the main bio and bioVariations
  const allBioOptions = [
    portfolioData.personal.bio,
    ...(portfolioData.personal.bioVariations || [])
  ]
  
  const [currentBio, setCurrentBio] = useState(portfolioData.personal.bio)
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
    
    // Select random bio from all options (including main bio) on client-side
    const randomIndex = Math.floor(Math.random() * allBioOptions.length)
    setCurrentBio(allBioOptions[randomIndex])
  }, [])

  return {
    bio: currentBio,
    isClient,
    refreshBio: () => {
      // Get a different bio from all available options (excluding current)
      const availableBios = allBioOptions.filter(option => option !== currentBio)
      if (availableBios.length > 0) {
        const randomIndex = Math.floor(Math.random() * availableBios.length)
        setCurrentBio(availableBios[randomIndex])
      }
    }
  }
}