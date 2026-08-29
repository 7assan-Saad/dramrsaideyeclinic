
import { useState } from 'react'
import { Star } from 'lucide-react';
import Container from '../Container'

const Testimonials = () => {

  const [activeIndex, setActiveIndex] = useState(0)

  const testimonials = [
    {
      name: 'أحمد محمد',
      location: 'الأسكندرية',
      text: 'بعد سنوات من المعاناة مع ضعف النظر، أجريت عملية زراعة القرنية في مركز الدكتور عمرو سعيد. الحمد لله أصبحت أرى بوضوح تام. شكراً للفريق الطبي المتميز .',
      rating: 5,
      date: '٢٠٢٤-٠١-١٥'
    },
    {
      name: 'فاطمة علي',
      location: 'العامرية',
      text: 'تجربة رائعة من البداية للنهاية. الدكتور عمرو سعيد دكتور ماهر جداً والرعاية ممتازة. أنصح أي شخص يعاني من مشاكل في القرنية بزيارة هذا المركز .',
      rating: 5,
      date: '٢٠٢٤-٠٢-٠٣'
    },
    {
      name: 'محمد خالد',
      location: 'الأسكندرية',
      text: 'أجريت العملية منذ ٦ أشهر والنتائج تفوق التوقعات. الرؤية واضحة والحياة أصبحت أجمل. شكراً للفريق الطبي على جهودهم وخصوصاً الدكتور عمرو سعيد المتميز .',
      rating: 5,
      date: '٢٠٢٤-٠٣-٢٠'
    },
  ]

  return (
    <section id="testimonials" className="py-20">
      
      <Container>

        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-sm font-semibold text-secondary bg-secondary/10 border border-secondary/20 rounded-full px-4 py-1.5 mb-4">
            آراء المرضى
          </span>
          <h2 className="headline text-3xl md:text-4xl font-bold mb-4">
            ماذا يقول مرضانا عنا؟
          </h2>
          <p className="text-lg">
            تجارب حقيقية من مرضى استعادوا بصرهم بفضل الله ثم بفضل مركزنا
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-card rounded-2xl shadow-xl p-8">
            <div className="flex mt-4 text-yellow-400">
                {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" className="w-5 h-5" />)}
            </div>
            <p className="text-lg leading-relaxed my-6">
              " {testimonials[activeIndex].text} "
            </p>
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-bold">{testimonials[activeIndex].name}</h4>
                <p className="text-sm">{testimonials[activeIndex].location}</p>
              </div>
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === activeIndex
                        ? 'bg-primary w-8'
                        : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                    aria-label={`شهادة ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

      </Container>
    </section>
  )
}

export default Testimonials