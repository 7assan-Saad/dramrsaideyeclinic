import Link from 'next/link';
import Image from 'next/image';
import { CalendarClock } from 'lucide-react';
import Container from '../Container';

export default function CorneaHero () {

  return (
    <section className="relative h-screen bg-primary pt-32 lg:pt-48 overflow-hidden" style={{background: "url(/cornea-hero.jpg) no-repeat center center/cover"}}>
      <Container className="xl:max-w-[90rem]">

        <div className="grid grid-cols-1 xl:grid-cols-3 ">

          {/* text */}
          <div className="space-y-6 xl:col-span-1">
            
            <div className="inline-flex items-center gap-2 bg-white/70 border border-white text-primary px-4 py-2 rounded-full text-xl font-bold">
              أفضل مركز لزراعة القرنية بالأسكندرية
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
              استعد بصرك مع
              <span className="block">
                زراعة القرنية
              </span>
            </h1>

            <p className="text-lg max-w-lg text-white">
              زراعة القرنية بأحدث التقنيات وبأيدي أمهر الأطباء
            </p>
            <p className="block font-semibold text-white">
              استشارة مجانية وتقييم أولي لحالتك
            </p>

            {/* نقاط القوة */}
            <div className="flex flex-wrap gap-6 text-white">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-sm">طبيب متخصص</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-sm">تقنيات حديثة</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-sm">نتائج مضمونة</span>
              </div>
            </div>

            <Link
              href="#CTA"
              className="flex items-center max-w-max px-9 py-2 bg-transparent text-white font-bold border border-white rounded-3xl
              transform transition-transform hover:bg-primary focus:bg-primary hover:scale-105"
            >
              <CalendarClock className="w-5 h-5 me-3" />
              احجز استشارتك المجانية الآن
            </Link>

            {/* مؤشرات الثقة */}
            <div className="flex items-center gap-6">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full border-2 border-primary bg-gradient-to-br from-blue-200 to-blue-400 flex items-center justify-center text-xs text-white font-bold"
                  >
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <div>
                <p className="text-sm font-semibold text-white">
                  +500 مريض تعافوا
                </p>
                <p className="text-xs text-white">بفضل الله</p>
              </div>
            </div>
          </div>

          <div className="w-100 xl:col-span-2">
            <Image
              src="/dr.Amr-Said.png"
              alt= "dr.Amr-Said"
              width={700}
              height={500}
              quality={100}
              className="object-cover w-auto h-auto ms-auto drop-shadow-2xl"
              priority
            />
          </div>
        

        </div>
      </Container>

    </section>
  )
}