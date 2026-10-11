import Image from "next/image";
import { getHero } from "@/actions/admin/settings/homePage/heroSection/get-hero-home-page";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const HeroPage = async () => {
  const heroData = await getHero();

  return (
    <main className="w-full bg-background text-foreground overflow-hidden">
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:gap-6 lg:py-20">
        {/* قسم النص */}
        <div className="lg:col-span-4 lg:pr-4 text-center lg:text-start">
          <h1 className="mb-4 text-3xl font-black leading-tight sm:text-4xl lg:mb-6 lg:text-5xl">
            {heroData?.title}
          </h1>

          <p className="mb-6 text-base leading-relaxed text-muted-foreground sm:text-lg lg:mb-8">
            {heroData?.description}
          </p>

          <div className="flex flex-wrap justify-center gap-3 lg:justify-start">
            {heroData?.primaryButtonText && (
              <Button asChild>
                <Link href={heroData.primaryButtonLink ?? "/"}>
                  {heroData.primaryButtonText}
                </Link>
              </Button>
            )}

            {heroData?.secondaryButtonText && (
              <Button variant="secondary" asChild>
                <Link href={heroData.secondaryButtonLink ?? "/"}>
                  {heroData.secondaryButtonText}
                </Link>
              </Button>
            )}
          </div>
        </div>

        {/* قسم الصورة */}
        <div className="w-full lg:col-span-8">
          {heroData?.imageUrl && (
            <Image
              src={heroData.imageUrl}
              alt={heroData.title ?? "Hero image"}
              width={1200}
              height={800}
              priority
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 66vw"
              className="h-auto w-full rounded-lg object-contain"
            />
          )}
        </div>
      </div>
    </main>
  );
};

export default HeroPage;