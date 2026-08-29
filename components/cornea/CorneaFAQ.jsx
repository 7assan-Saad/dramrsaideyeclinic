
import { useState } from 'react'
import { ChevronDown } from 'lucide-react';
import Container from '../Container';
import HaveQuestion from './HaveQuestion';

const FAQ = () => {

  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      question: 'ما هي زراعة القرنية؟',
      answer: 'زراعة القرنية هي عملية جراحية يتم فيها استبدال القرنية التالفة أو المريضة بقرنية سليمة من متبرع. تهدف العملية إلى تحسين الرؤية وتخفيف الألم الناتج عن أمراض القرنية.'
    },
    {
      question: 'كم تستغرق عملية زراعة القرنية؟',
      answer: 'تستغرق العملية عادة ما بين 30-60 دقيقة، وتتم تحت تأثير التخدير الموضعي أو العام حسب حالة المريض.'
    },
    {
      question: 'ما هي نسبة نجاح زراعة القرنية؟',
      answer: 'نسبة نجاح زراعة القرنية عالية جداً وتصل إلى أكثر من 98% في المراكز المتخصصة، خاصة مع استخدام أحدث التقنيات والالتزام بالرعاية ما بعد العملية.'
    },
    {
      question: 'هل العملية مؤلمة؟',
      answer: 'العملية غير مؤلمة حيث يتم إجراؤها تحت التخدير، وقد يشعر المريض ببعض الانزعاج الخفيف بعد العملية ويمكن السيطرة عليه بمسكنات الألم الموصوفة.'
    },
    {
      question: 'كم تبلغ تكلفة زراعة القرنية؟',
      answer: 'تختلف التكلفة حسب المركز الطبي والتقنيات المستخدمة. في مركزنا نوفر خيارات تمويل مرنة واستشارة مجانية لتقييم الحالة وتقديم السعر المناسب.'
    },
  ]

  return (
    <section id="faq" className="py-20">
      <Container className='max-w-3xl'>

        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-secondary bg-secondary/10 border border-secondary/20 rounded-full px-4 py-1.5 mb-4">
            الأسئلة الشائعة
          </span>
          <h2 className="headline text-3xl md:text-4xl font-bold mb-4">
            إجابات على أسئلتك
          </h2>
          <p className="text-lg">
            نقدم لك إجابات على أكثر الأسئلة شيوعاً حول زراعة القرنية
          </p>
        </div>

        <div className="space-y-4">

          {faqs.map((faq, index) => (

            <div key={index} className="border border-primary/20 bg-card rounded-xl overflow-hidden transition-all duration-300 hover:shadow-lg">
              
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 text-right flex items-center justify-between bg-card transition-colors">
                <span className="text-lg font-bold">
                  {faq.question}
                </span>
                
                <span className={`text-2xl transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`}>
                  {openIndex === index ? <ChevronDown /> : <ChevronDown />}
                </span>
              </button>

              <div className={`overflow-hidden transition-all duration-300 ${openIndex === index ? 'max-h-96' : 'max-h-0'}`}>
                <div className="px-6 pb-4 leading-relaxed">
                  {faq.answer}
                </div>
              </div>

            </div>

          ))}

        </div>

        <HaveQuestion />
        
      </Container>
    </section>
  )
}

export default FAQ