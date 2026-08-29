import Image from 'next/image';
import { CircleGauge, Sparkles, ShieldCheck, PhoneCall } from 'lucide-react';
import Container from './Container'

const CtaFeature = ({ icon, text }) => (
  <div className="flex items-center flex-col gap-2 text-muted-foreground dark:text-primary-foreground/70">
    {icon}
    <span className="font-semibold">{text}</span>
  </div>
)

export default function Cta({ t }) {
  return (
    <section className="py-16 lg:py-24 bg-background">
      <Container className="text-center">
        <div dir="ltr" className="grid grid-cols-1 lg:grid-cols-4 gap-2">
          <div className="lg:col-span-3 text-center order-2 lg:order-1">
            <h2 className="headline text-xl md:text-3xl font-black text-primary pb-3">
              {t.title}
            </h2>
            <p className="mt-4 text-lg text-muted-foreground dark:text-primary-foreground/70 max-w-2xl mx-auto">
              {t.text}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
              <a href="https://wa.me/201023532156" target="_blank"
                className="flex items-center justify-center w-full sm:w-auto px-8 py-3 bg-gradient text-primary-foreground font-bold rounded-3xl transform transition-transform hover:scale-105">
                <span className="pointer-events-none">
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth="0"
                  viewBox="0 0 448 512"
                  className="text-white me-2"
                  height="1.5em"
                  width="1.5em"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.8 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"></path>
                </svg>
              </span>
                {t.button1}
              </a>
              <a href="tel:+201023532156" target="_blank" 
                className="flex items-center justify-center w-full sm:w-auto px-8 py-3 bg-secondary text-secondary-foreground font-bold rounded-3xl transform transition-transform hover:scale-105">
                <PhoneCall className="w-5 h-5 me-2" />
                {t.button2}
              </a>
            </div>
            <div className="flex justify-center items-center gap-4 sm:gap-14 mt-12">
              <CtaFeature icon={<CircleGauge size={30} />} text={t.features[0].text} />
              <CtaFeature icon={<Sparkles size={30} />} text={t.features[1].text} />
              <CtaFeature icon={<ShieldCheck size={30} />} text={t.features[2].text} />
            </div>
          </div>
          <Image
            src='/contact-amr-said.png'
            alt='contact-amr-said photo'
            width={300}
            height={300}
            quality={100}
            className='mx-auto mb-5 lg:mb-0 lg:col-span-1 drop-shadow-2xl order-1 lg:order-2'
          />
        </div>
      </Container>
    </section>
  );
}
