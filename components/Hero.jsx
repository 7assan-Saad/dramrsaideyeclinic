import Image from 'next/image';
import Link from 'next/link';
import { CalendarClock } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { useRouter } from 'next/router';
import { useEffect, useRef } from 'react';

export default function Hero({ t }) {

  const { locale } = useRouter();
  const swiperRef = useRef(null);

  const heroImgs = [
    "/Slide-1.jpg",
    "/Slide-2.jpg",
    "/Slide-3.jpg",
  ];

  useEffect(() => {
    if (swiperRef.current && swiperRef.current.swiper) {
      const swiper = swiperRef.current.swiper;

      // تغيير اتجاه Swiper بناءً على اللغة
      swiper.changeLanguageDirection(locale === 'ar' ? 'rtl' : 'ltr');

      // إعادة تحميل Swiper لتطبيق التغييرات
      swiper.update();

      // إعادة تعيين التمرير التلقائي إذا كان مفعلاً
      if (swiper.autoplay.running) {
        swiper.autoplay.stop();
        swiper.autoplay.start();
      }
    }
  }, [locale]);

  return (
    <section className="relative w-full h-svh bg-primary">
      <Swiper
        ref={swiperRef}
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={0}
        slidesPerView={1}
        navigation={true}
        pagination={{ clickable: true }}
        loop={true}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        dir={locale === 'ar' ? 'rtl' : 'ltr'}
        className="w-full h-full"
      >
        {t.slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative w-full h-full">
              <Image
                src={`${heroImgs[index]}`}
                alt={slide.title}
                fill 
                className="object-cover"
                quality={100}
                priority
              />
              <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white p-4">
                <div className="max-w-2xl lg:max-w-5xl">
                  <h1 className="font-headline text-4xl md:text-6xl font-bold drop-shadow-lg">
                    {slide.title}
                  </h1>
                  <p className="mt-4 text-lg max-w-2xl mx-auto drop-shadow-md">
                    {slide.text}
                  </p>
                  <Link href="/book-appointment" 
                    className="flex items-center max-w-max mx-auto mt-8 px-9 py-2 bg-transparent text-white font-bold border border-white rounded-3xl
                    transform transition-transform hover:bg-primary focus:bg-primary hover:scale-105">
                    <CalendarClock className="w-5 h-5 me-3" />
                    {t.cta}
                  </Link>
                  {/* <Link href="/book-appointment"
                    className="block mt-8 px-9 py-2 bg-transparent text-white font-bold border border-white rounded-3xl shadow-lg transform transition-transform hover:scale-105">
                    {t.cta}
                  </Link> */}
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
