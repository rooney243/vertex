'use client'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Autoplay, FreeMode } from 'swiper/modules';
import Image from 'next/image';

// استيراد الـ CSS
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/free-mode';

const Slider = () => {
  return (
    // أضفنا !overflow-visible لضمان عدم قص الصور عند الأطراف إذا أردت تأثيراً بارزاً
    <div className="w-full h-full">
      <Swiper
        modules={[Pagination, Autoplay, FreeMode]}
        /* السر هنا: slidesPerView: 2 مع centeredSlides تجعل 
           صورة كاملة في المنتصف ونصف صورة يمين ونصف صورة يسار 
        */
        slidesPerView={1.2} 
        spaceBetween={20}
        centeredSlides={true}
        loop={true}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ 
          clickable: true, 
          dynamicBullets: true 
        }}
        // إعدادات التجاوب لتغيير عدد الصور المعروضة
        breakpoints={{
          640: { slidesPerView: 1.5, spaceBetween: 20 },
          1024: { slidesPerView: 2.2, spaceBetween: 30 }, // هذا سيعطي صورة مركزية وجزء من الجانبيتين بشكل احترافي
        }}
        className="w-full h-full " 
      >
        {[1, 2, 3, 4, 5, 6, 7].map((num) => (
          <SwiperSlide 
            key={num} 
            className="group relative rounded-3xl overflow-hidden shadow-xl border border-gray-100 transition-all duration-500"
          >
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
            
            <Image 
              src={`/slider/image${num}.${num === 3 || num === 5 || num === 6 ? 'jfif' : 'jpg'}`} 
              alt={`Slide ${num}`} 
              fill 
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority={num <= 2}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}

export default Slider