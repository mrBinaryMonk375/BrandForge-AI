'use client'

import { useEffect, useState } from 'react'

export default function SplineBackground() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  // Prevent hydration mismatch by not rendering on server
  if (!isLoaded) {
    return null
  }

  return (
    <iframe 
      src='https://my.spline.design/backgroundhoverinteraction-3kuVoL5x8YukieTOwMBQF9az/' 
      frameBorder='0' 
      width='100%' 
      height='100%'
      style={{
        border: 'none',
        display: 'block',
        pointerEvents: 'none',
        width: '100%',
        height: '100%',
      }}
      title="Spline 3D Background"
    />
  )
}
