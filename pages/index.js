import { getCommonStaticProps } from '../utils/getStaticPropsHelpers';
import Head from 'next/head';
import Hero from '../components/Hero.jsx';
import About from '../components/About.jsx';
import Services from '../components/Services.jsx';
import Reviews from '../components/Reviews.jsx';
import Stats from '../components/Stats.jsx';
import Cta from '../components/Cta.jsx';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default function Home({ t, locale }) {

  const siteTitle = locale === 'ar' ? 'عيادة الأستاذ الدكتور/ عمرو سعيد للعيون' : 'Prof. Dr. Amr Said Eye Clinic';
  const description = locale === 'ar' ? 'عيادة متخصصة في جراحات القرنية والمياه البيضاء وتصحيح الإبصار بالإسكندرية.' : 'Specialized clinic for cornea, cataract, and vision correction surgeries in Alexandria.';

  // console.log({t},"from Home Page")
  return (
    <>
      <Head>
        <title>{siteTitle}</title>
        <meta name="description" content={description} />
      </Head>

      <Hero t={t.hero} />
      <About t={t.about} />
      <Services t={t.services} />
      <Reviews t={t.reviews} />
      <Stats t={t.stats} />
      <Cta t={t.cta} />
    </>
  );
}

export const getStaticProps = (context) => getCommonStaticProps(context, 'home');