import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper';
import { CheckCircle2, Star } from 'lucide-react';
import Container from './Container'

const TextReviewCard = ({ review, verifiedText }) => (
  <div className="bg-card rounded-2xl shadow-md p-6 h-full flex flex-col">
    <div className="flex items-center mb-4">
      <div className="flex-grow">
        <p className="font-bold text-primary dark:text-secondary">{review.name}</p>
        <p className="text-sm text-muted-foreground dark:text-primary-foreground/70">Source: {review.source}</p>
      </div>
      <div className="flex items-center text-green-500">
        <CheckCircle2 className="me-1" size={16} />
        <span className="text-xs font-semibold">{verifiedText}</span>
      </div>
    </div>
    <p className="text-muted-foreground dark:text-primary-foreground/70 flex-grow">&quot;{review.text}&quot;</p>
    <div className="flex mt-4 text-yellow-400">
        {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" className="w-5 h-5" />)}
    </div>
  </div>
);

export default function Reviews({ t }) {
  return (
    <section className="py-16 lg:py-24 bg-background">
      <Container>
        <div className="text-center mb-12">
          <h2 className="headline text-3xl md:text-4xl font-bold text-primary">
            {t.title}
          </h2>
          <p className="mt-4 text-lg text-muted-foreground dark:text-primary-foreground/70 max-w-2xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {t.text_reviews.map((review) => (
            <TextReviewCard key={review.id} review={review} verifiedText={t.verified} />
          ))}
        </div>
      </Container>
    </section>
  );
}
