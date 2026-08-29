import { ScanEye, Syringe, CalendarClock, MessageCircleQuestionMark } from 'lucide-react';
import Container from '../Container'

const Services = () => {

  const services = [
    {
      icon: <ScanEye width="40" height="40"/>,
      title: 'تشخيص دقيق',
      description: 'استخدام أحدث أجهزة التشخيص لتقييم حالة القرنية بدقة متناهية',
    },
    {
      icon: <Syringe width="40" height="40"/>,
      title: 'جراحة متطورة',
      description: 'إجراء زراعة القرنية باستخدام تقنيات الليزر والمايكروسكوب الجراحي',
    },
    {
      icon: <CalendarClock width="40" height="40"/>,
      title: 'متابعة ما بعد العملية',
      description: 'برنامج متكامل للمتابعة والرعاية بعد عملية زراعة القرنية',
    },
    {
      icon: <MessageCircleQuestionMark width="40" height="40"/>,
      title: 'استشارات مجانية',
      description: 'تقييم أولي مجاني للحالة وتقديم خطة علاجية مناسبة',
    },
  ]

  return (
    <section id="services" className="py-20">
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-sm font-semibold text-secondary bg-secondary/10 border border-secondary/20 rounded-full px-4 py-1.5 mb-4">
            خدماتنـا
          </span>
          <h2 className="headline text-3xl md:text-4xl font-bold mb-4">
            نقدم لك أفضل خدمات زراعة القرنية
          </h2>
          <p className="text-lg">
            فريق متخصص وأحدث التقنيات لضمان أفضل النتائج في زراعة القرنية
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div key={index} className= "flex flex-col items-center text-center p-7 rounded-2xl bg-secondary/5 border border-secondary/20">
              <div className="text-secondary mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold text-primary dark:text-secondary mb-3">{service.title}</h3>
              <p className="text-sm leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Services