'use client'

import React from 'react'
import GetStartedButton from './GetStartedButton'

const TeachStart = () => {

  return (
    <div className="py-24 flex flex-col items-center text-center gap-6 bg-muted">
      <h2 className="text-3xl md:text-4xl font-bold text-foreground">
        Become an instructor today
      </h2>

      <div className="text-muted-foreground text-lg max-w-xl">
        Join one of the world’s largest online learning marketplaces.
      </div>

      <GetStartedButton/>
      
    </div>
  )
}

export default TeachStart