'use client'

import React from 'react'
import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, FreeMode } from 'swiper/modules'

import 'swiper/css'
import 'swiper/css/free-mode'

// --------------------------------------------------
// البيانات
// --------------------------------------------------
const testimonials = [
  {
    name: 'Angela Yu',
    company: 'The App Brewery',
    feedback:
      'This platform has set a new benchmark in interactive coding education. The structure and clarity are simply phenomenal.',
    img: '/avatar/AngelaYu.jpg',
  },
  {
    name: 'Emma Wilson',
    company: 'Digital Skills Hub',
    feedback:
      'A great learning experience with well-organized content and practical projects.',
    img: '/avatar/EmmaWilson.jfif',
  },
  {
    name: 'Mosh Hamedani',
    company: 'Code with Mosh',
    feedback:
      'I’m truly impressed by the curriculum quality. It guides students smoothly from beginner to advanced level.',
    img: '/avatar/MoshHamedani.jfif',
  },
  {
    name: 'Maximilian Schwarzmüller',
    company: 'Academind',
    feedback:
      'This platform empowers students with real-world skills. The React section is exceptionally well crafted.',
    img: '/avatar/MaximilianSchwarzmüller.jfif',
  },
  {
    name: 'Colt Steele',
    company: 'Springboard',
    feedback:
      'The practical projects are a game changer. They push learners to think like real developers.',
    img: '/avatar/ColtSteele.jfif',
  },
]

// --------------------------------------------------
// مكون TestimonialCard
// --------------------------------------------------
const TestimonialCard = ({
  person,
}: {
  person: (typeof testimonials)[0]
}) => (
  <div className="group rounded-2xl p-8 h-full border border-border bg-card shadow-sm hover:shadow-md transition-all duration-500 border-b-4 hover:border-b-primary">

    {/* علامة الاقتباس */}
    <span className="text-4xl text-primary font-serif block mb-4">
      “
    </span>

    <p className="text-muted-foreground text-sm leading-relaxed mb-8 min-h-20">
      {person.feedback}
    </p>

    <div className="flex items-center gap-4">
      <div className="relative w-12 h-12 shrink-0">
        <Image
          src={person.img}
          alt={person.name}
          fill
          className="rounded-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
        />
      </div>

      <div>
        <h3 className="font-bold text-card-foreground text-sm group-hover:text-primary transition-colors">
          {person.name}
        </h3>

        <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-widest">
          {person.company}
        </p>
      </div>
    </div>
  </div>
)

// --------------------------------------------------
// المكون الرئيسي Testimonials
// --------------------------------------------------
const Testimonials = () => {
  return (
    <section className="py-16 overflow-hidden" id="we">
      <div className="container mx-auto px-6 lg:px-16">

        {/* رأس القسم */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="max-w-xl">
            <h2 className="text-3xl lg:text-4xl font-black text-foreground tracking-tight">
              What experts say
            </h2>

            <div className="h-1.5 w-20 bg-primary mt-2 rounded-full"></div>
          </div>

          <p className="text-muted-foreground text-lg">
            Trusted by tech leaders around the world.
          </p>
        </div>

        {/* السلايدر */}
        <Swiper
          modules={[Autoplay, FreeMode]}
          spaceBetween={24}
          slidesPerView={1.2}
          freeMode={true}
          loop={true}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          breakpoints={{
            640: { slidesPerView: 2.2 },
            1024: { slidesPerView: 3.2 },
          }}
          className="overflow-visible!"
        >
          {testimonials.map((person, index) => (
            <SwiperSlide key={index}>
              <TestimonialCard person={person} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}

export default Testimonials