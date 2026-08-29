import Image from 'next/image';
import Container from '../Container';

const About = () => {

  return (
    <section id="testimonials" className= "bg-dark text-white py-16 lg:py-24">
      <Container>
        <div className="flex flex-col lg:flex-row items-center gap-10">

          <div className="flex-shrink-0">
            <div
              className="relative w-60 h-60 sm:w-2xs sm:h-2xs">
              <img
                alt="د. عمرو سعيد"
                loading="lazy" decoding="async"
                className="object-cover object-top"
                src="/dr-amr-said.png"/>
            </div>
          </div>

          <div className="flex-1 text-center lg:text-start">

            <div className="">
              <h2 className="text-2xl sm:text-3xl font-bold leading-tight mb-3">لماذا
                <span className="text-secondary text-4xl"> د. عمـرو سعـيد</span> لزراعة القرنية ؟ 
              </h2>
              <p className="text-sm sm:text-base max-w-2xl leading-relaxed mb-6">
                متخصص في علاج القرنية المخروطية، وتصحيح البصر (الليزك)، وتثبيت القرنية، وعلاج المياه البيضاء و الزرقاء في العين، حاصل على الدكتوراه مع مرتبة الشرف في طب العيون سنة 2017، أستاذ م. بقسم طب وجراحة العيون، كلية الطب، جامعة الإسكندرية، استشاري جراحات المياه البيضاء، والقرنية، والليزك، وزراعة العدسات، عضو في الجمعية الأوروبية لتصحيح البصر والمياه البيضاء.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-xl bg-secondary/5 border border-secondary/20 p-3 text-center">
                <p className="text-xl sm:text-2xl text-secondary font-black">+500</p>
                <p className="text-xs font-semibold mt-1">عملية قرنية</p>
              </div>
              <div className="rounded-xl bg-secondary/5 border border-secondary/20 p-3 text-center">
                <p className="text-xl sm:text-2xl text-secondary font-black">+98%</p>
                <p className="text-xs font-semibold mt-1">نسبة النجاح</p>
              </div>
              <div className="rounded-xl bg-secondary/5 border border-secondary/20 p-3 text-center">
                <p className="text-xl sm:text-2xl text-secondary font-black">+15</p>
                <p className="text-xs font-semibold mt-1">سنوات خبرة</p>
              </div>
              <div className="rounded-xl bg-secondary/5 border border-secondary/20 p-3 text-center">
                <p className="text-xl sm:text-2xl text-secondary font-black">4.9/5</p>
                <p className="text-xs font-semibold mt-1">تقييم المرضى</p>
              </div>
            </div>
            
          </div>
          
        </div>
      </Container>
    </section>
  )
}

export default About