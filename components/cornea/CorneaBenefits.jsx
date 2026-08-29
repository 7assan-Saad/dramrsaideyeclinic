import { Eye, CircleGauge, ShieldCheck, Award } from 'lucide-react';
import Container from '../Container';

const Benefits = () => {
  
  const benefits = [
    {
      icon: <Eye width="40" height="40"/>,
      title: 'رؤية محسنة',
      description: 'استعادة وضوح الرؤية والعيش بحياة طبيعية خالية من مشاكل النظر'
    },
    {
      icon: <CircleGauge width="40" height="40"/>,
      title: 'نتائج سريعة',
      description: 'تحسن ملحوظ في الرؤية خلال أيام قليلة بعد العملية'
    },
    {
      icon: <ShieldCheck width="40" height="40"/>,
      title: 'أمان تام',
      description: 'إجراء العملية في بيئة معقمة وبأحدث معايير السلامة'
    },
    {
      icon: <Award width="40" height="40"/>,
      title: 'طبيب متخصص',
      description: 'طبيب متخصص في زراعة القرنية بخبرة تزيد عن 15 سنة'
    },
  ]

  return (
    <section id="benefits" className="bg-secondary/10 dark:bg-card py-20">
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-sm font-semibold text-secondary bg-secondary/10 border border-secondary/20 rounded-full px-4 py-1.5 mb-4">
            لماذا نحن؟
          </span>
          <h2 className="headline text-3xl md:text-4xl font-bold mb-4">
            مميزات زراعة القرنية في مركزنا
          </h2>
          <p className="text-lg">
            نضمن لك أفضل رعاية ونتائج مضمونة بفضل خبرتنا وتقنياتنا الحديثة
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex flex-col items-center text-center p-7 rounded-2xl bg-secondary/5 border border-secondary/20 group">
              <div className="text-secondary mb-4">
                {benefit.icon}
              </div>
              <h3 className="text-lg font-bold text-primary dark:text-secondary mb-2">{benefit.title}</h3>
              <p className="text-sm">{benefit.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Benefits