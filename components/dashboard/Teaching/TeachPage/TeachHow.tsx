import React from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../ui/tabs'
import Image from 'next/image'

const TeachHow = () => {
  return (
    <div className="py-12 sm:py-16 md:py-24 px-4 sm:px-6">

      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-foreground mb-8 sm:mb-10 md:mb-14">
        How to begin
      </h2>

      <Tabs defaultValue="overview" className="items-center w-full">

        <TabsList
          variant="line"
          className="w-full sm:w-auto flex flex-wrap h-auto justify-center gap-x-4 sm:gap-x-6 md:gap-x-8 gap-y-2 mb-8 sm:mb-10 md:mb-12"
        >
          <TabsTrigger
            value="overview"
            className="text-sm sm:text-base font-medium whitespace-normal text-center"
          >
            Plan your curriculum
          </TabsTrigger>

          <TabsTrigger
            value="analytics"
            className="text-sm sm:text-base font-medium whitespace-normal text-center"
          >
            Record your video
          </TabsTrigger>

          <TabsTrigger
            value="reports"
            className="text-sm sm:text-base font-medium whitespace-normal text-center"
          >
            Launch your course
          </TabsTrigger>
        </TabsList>

        <TabsContent
          value="overview"
          className="w-full flex flex-col md:flex-row items-center justify-center gap-8 sm:gap-10 md:gap-16"
        >
          <div className="text-muted-foreground flex flex-col justify-center leading-relaxed sm:leading-loose w-full max-w-md text-base sm:text-lg space-y-4">
            <div>
              You start with your passion and knowledge. Then choose a promising topic with the help of our Marketplace Insights tool.
            </div>

            <div>
              The way that you teach — what you bring to it — is up to you.
            </div>

            <h2 className="text-foreground font-bold">
              How we help you
            </h2>

            <div>
              We offer plenty of resources on how to create your first course. And, our instructor dashboard and curriculum pages help keep you organized.
            </div>
          </div>

          <Image
            src="/teaching/plan.jpg"
            width={420}
            height={420}
            alt=""
            className="w-full max-w-105 h-auto aspect-square rounded-xl object-cover"
          />
        </TabsContent>

        <TabsContent
          value="analytics"
          className="w-full flex flex-col md:flex-row items-center justify-center gap-8 sm:gap-10 md:gap-16"
        >
          <div className="text-muted-foreground flex flex-col justify-center leading-relaxed sm:leading-loose w-full max-w-md text-base sm:text-lg space-y-4">
            <div>
              Use basic tools like a smartphone or a DSLR camera. Add a good microphone and you’re ready to start.
            </div>

            <div>
              If you don’t like being on camera, just capture your screen. Either way, we recommend two hours or more of video for a paid course.
            </div>

            <h2 className="text-foreground font-bold">
              How we help you
            </h2>

            <div>
              Our support team is available to help you throughout the process and provide feedback on test videos.
            </div>
          </div>

          <Image
            src="/teaching/Record.jpg"
            width={420}
            height={420}
            alt=""
            className="w-full max-w-105 h-auto aspect-square rounded-xl object-cover"
          />
        </TabsContent>

        <TabsContent
          value="reports"
          className="w-full flex flex-col md:flex-row items-center justify-center gap-8 sm:gap-10 md:gap-16"
        >
          <div className="text-muted-foreground flex flex-col justify-center leading-relaxed sm:leading-loose w-full max-w-md text-base sm:text-lg space-y-2">
            <div>
              Gather your first ratings and reviews by promoting your course through social media and your professional networks.
            </div>

            <div>
              Your course will be discoverable in our marketplace where you earn revenue from each paid enrollment.
            </div>

            <h2 className="text-foreground font-bold">
              How we help you
            </h2>

            <div>
              Our custom coupon tool lets you offer enrollment incentives while our global promotions drive traffic to courses. There’s even more opportunity for courses chosen for Udemy Business.
            </div>
          </div>

          <Image
            src="/teaching/launch.jpg"
            width={420}
            height={420}
            alt=""
            className="w-full max-w-105 h-auto aspect-square rounded-xl object-cover"
          />
        </TabsContent>

      </Tabs>
    </div>
  )
}

export default TeachHow