import React from 'react'
import Image from 'next/image'
import { getHero } from '@/actions/admin/settings/homePage/heroSection/get-hero-home-page'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

const HeroPage = async () => {
  const heroData = await getHero()

  return (
    <main className="min-h-screen w-full bg-background text-foreground flex items-center overflow-hidden">
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">

        {/* قسم النص */}
        <div className="lg:col-span-4 pr-4">
          <h1 className="text-3xl lg:text-5xl font-black text-foreground leading-tight mb-6">
            {heroData?.title} <br />
          </h1>

          <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
            {heroData?.description}
          </p>

          <div>
            <Button variant="default">
              <Link href={`${heroData?.primaryButtonLink}`}>
                {heroData?.primaryButtonText}
              </Link>
            </Button>

            <Button variant="secondary">
              <Link href={`${heroData?.secondaryButtonLink}`}>
                {heroData?.secondaryButtonText}
              </Link>
            </Button>
          </div>
        </div>

        {/* قسم السلايدر */}
        <div className="lg:col-span-8 w-full">
          <Image
            src={heroData?.imageUrl ?? ''}
            className="w-full"
            alt=""
            width={1000}
            height={100}
          />
        </div>

      </div>
    </main>
  )
}

export default HeroPage