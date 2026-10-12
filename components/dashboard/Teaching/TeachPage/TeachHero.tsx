import Image from 'next/image'
import React from 'react'
import GetStartedButton from './GetStartedButton'

const TeachHero = () => {
  return (
    <div className="relative w-full min-h-150 h-screen max-h-250 overflow-hidden">

      <Image
        src="/teaching/teachinggg.jpg"
        alt=""
        width={2000}
        height={1028}
        priority
        className="w-full h-full object-cover object-center"
      />

      <div className="absolute inset-0 bg-black/30" />

      <div className="absolute inset-0 flex items-center">
        <div className="flex flex-col gap-3 sm:gap-4 px-5 sm:px-8 md:px-16 max-w-2xl text-white">

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">
            Come teach
          </h2>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">
            with us
          </h2>

          <span className="text-base sm:text-lg md:text-xl opacity-90">
            Become an instructor and change lives
          </span>

          <span className="text-base sm:text-lg md:text-xl opacity-90">
            — including your own
          </span>

          <GetStartedButton />

        </div>
      </div>

    </div>
  )
}

export default TeachHero