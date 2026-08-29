import Link from 'next/link';
import Image from 'next/image';
import Container from './Container';
import HeadlineSVG from './HeadlineSVG';

const ServiceCard = ({ service, cta }) => (
  <div className="bg-card rounded-2xl shadow-lg overflow-hidden flex flex-col group transition-transform duration-300">
    <div className="relative h-48 w-full">
      <Image
        src={service.img}
        alt={service.title}
        width={1000}
        height={1000}
        className="w-full h-full transition-transform duration-300"
        data-ai-hint={service.imgHint}
      />
    </div>
    <div className="p-6 flex-grow flex flex-col">
      <h3 className="font-headline text-xl font-bold text-primary dark:text-secondary">{service.title}</h3>
      <p className="mt-2 text-muted-foreground dark:text-primary-foreground/70 flex-grow">{service.desc}</p>
      <Link href={service.href} className="mt-4 self-start text-secondary font-bold hover:underline">
        {cta} &rarr;
      </Link>
    </div>
  </div>
);

export default function Services({ t }) {
  return (
    <section className="py-16 lg:py-24 bg-secondary/10 dark:bg-background/80">
      <Container>
        <div className="text-center mb-12">
          <h2 className="headline text-3xl md:text-4xl font-bold text-primary">
            {t.title}
          </h2>
          <HeadlineSVG className="w-48 md:w-56 h-auto mx-auto my-4" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.items.map((service) => (
            <ServiceCard key={service.id} service={service} cta={t.cta} />
          ))}
        </div>
      </Container>
    </section>
  );
}
