import { Award, Eye, HandHeart, ShieldCheck, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import Container from './Container';
import HeadlineSVG from './HeadlineSVG';

const Feature = ({ icon, title, text }) => (
  <div className="flex flex-col items-center text-center p-4 lg:bg-card lg:rounded-2xl lg:shadow-lg lg:p-8">
    <div className="p-4 bg-secondary/10 border border-secondary/50 rounded-full mb-4 text-secondary">
      {icon}
    </div>
    <h3 className="font-headline text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-secondary to-primary to-80%">{title}</h3>
    <p className="mt-2 text-muted-foreground dark:text-primary-foreground/70">{text}</p>
  </div>
);

export default function About({ t }) {

  const icons = [
    <Award size={30} key="1"/>,
    <Eye size={30} key="2"/>,
    <HandHeart size={30} key="3"/>,
    <ShieldCheck size={30} key="4"/>,
  ];

  return (
    <section className="relative py-16 bg-background lg:py-24
    lg:before:absolute lg:before:content-[''] lg:before:bg-gradient
    lg:before:w-full lg:before:h-60 lg:before:left-0 lg:before:bottom-0 lg:before:z-1">
      <Container>
        <div dir="ltr" className="grid grid-cols-1 lg:grid-cols-4 gap-2">
          <Image
            src='/dr-amr-said.png'
            alt='dr-amr-said photo'
            width={300}
            height={300}
            quality={100}
            className='mx-auto lg:col-span-1 lg:ms-8 drop-shadow-2xl'
          />
          <div className="lg:col-span-3 lg:ms-16 text-center mt-4">
            <h2>
              <span className="text-3xl text-muted-foreground dark:text-primary-foreground/70 block mb-2">{t.title1}</span>
              <span className="headline block pb-1">{t.title2}</span>
            </h2>
            <HeadlineSVG className="w-48 md:w-56 h-auto mx-auto my-4" />
            <p className="text-lg text-muted-foreground dark:text-primary-foreground/70 md:max-w-xl lg:max-w-3xl mt-4 mx-auto">
              {t.text}
            </p>
            <Link href="/about" className="flex items-center max-w-max mx-auto mt-6 px-6 py-2 font-medium bg-gradient rounded-3xl transition-transform hover:scale-105">
              {t.cta}
              <ExternalLink className="w-4 h-4 ms-2"/>
            </Link>
          </div>
        </div>

        <div className="relative mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 z-2">
          {t.features.map((feature, index) => (
            <Feature key={index} icon={icons[index]} title={feature.title} text={feature.text} />
          ))}
        </div>
      </Container>
    </section>
  );
}
