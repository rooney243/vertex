import Image from 'next/image'
import React from 'react'

const TeachReason = () => {
  return (
    <div className="flex flex-col gap-14 sm:gap-20 py-12 sm:py-16 md:py-25">

      {/* Reasons section */}
      <div className="flex flex-col items-center text-center gap-8 sm:gap-12 px-4 sm:px-6">

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground">
          So many reasons to start
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 md:gap-8 max-w-6xl w-full">

          <div className="flex flex-col items-center gap-4 max-w-sm w-full mx-auto">
            <Image
              src="/teaching/your-way.jpg"
              width={100}
              height={100}
              alt=""
            />

            <h5 className="text-lg font-semibold text-foreground">
              Teach your way
            </h5>

            <div className="text-muted-foreground text-sm leading-relaxed">
              Publish the course you want, in the way you want, and always have control of your own content.
            </div>
          </div>

          <div className="flex flex-col items-center gap-4 max-w-sm w-full mx-auto">
            <Image
              src="/teaching/inspire-learnerss.jpg"
              width={100}
              height={100}
              alt=""
            />

            <h5 className="text-lg font-semibold text-foreground">
              Inspire learners
            </h5>

            <div className="text-muted-foreground text-sm leading-relaxed">
              Teach what you know and help learners explore their interests, gain new skills, and advance their careers.
            </div>
          </div>

          <div className="flex flex-col items-center gap-4 max-w-sm w-full mx-auto">
            <Image
              src="/teaching/get-rewardd.jpg"
              width={100}
              height={100}
              alt=""
            />

            <h5 className="text-lg font-semibold text-foreground">
              Get rewarded
            </h5>

            <div className="text-muted-foreground text-sm leading-relaxed">
              Expand your professional network, build your expertise, and earn money on each paid enrollment.
            </div>
          </div>

        </div>
      </div>

      {/* Stats section */}
      <div className="bg-primary text-primary-foreground py-10 sm:py-14 px-4 sm:px-6">
        <div className="mx-auto max-w-7xl grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-4 gap-y-8 sm:gap-10 text-center">

          <div className="flex flex-col gap-2">
            <h2 className="text-2xl sm:text-3xl font-bold">80M</h2>
            <div className="text-sm opacity-90">Students</div>
          </div>

          <div className="flex flex-col gap-2">
            <h2 className="text-2xl sm:text-3xl font-bold">75+</h2>
            <div className="text-sm opacity-90">Languages</div>
          </div>

          <div className="flex flex-col gap-2">
            <h2 className="text-2xl sm:text-3xl font-bold">1.1B</h2>
            <div className="text-sm opacity-90">Enrollments</div>
          </div>

          <div className="flex flex-col gap-2">
            <h2 className="text-2xl sm:text-3xl font-bold">180+</h2>
            <div className="text-sm opacity-90">Countries</div>
          </div>

          <div className="flex flex-col gap-2 col-span-2 sm:col-span-1">
            <h2 className="text-2xl sm:text-3xl font-bold">17,200+</h2>
            <div className="text-sm opacity-90">Enterprise customers</div>
          </div>

        </div>
      </div>

    </div>
  )
}

export default TeachReason