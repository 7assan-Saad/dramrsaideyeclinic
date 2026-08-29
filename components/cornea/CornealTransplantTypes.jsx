import { MessageCircleQuestionMark } from 'lucide-react';

import Container from '../Container';

const CornealTransplantTypes = () => {

  const types = [
    {
      id: 'pk',
      title: 'زراعة القرنية الكاملة (PK)',
      description: 'استبدال كامل سمك القرنية التالفة بقرنية سليمة من متبرع.',
      details: [
        'تُستخدم في حالات التقرحات العميقة أو الندبات الشاملة',
        'مناسبة لجميع طبقات القرنية',
        'تتطلب فترة نقاهة أطول نسبياً'
      ],
      suitable: 'حالات القرنية المخروطية المتقدمة، الندبات الكثيفة، الفشل السابق للزراعة',
      recovery: '6-12 شهراً',
      successRate: 'تصل إلى 90%',
      bgColor: 'from-blue-50 to-blue-100',
      borderColor: 'border-blue-200',
      textColor: 'text-blue-700'
    },
    {
      id: 'dalk',
      title: 'زراعة القرنية الأمامية العميقة (DALK)',
      description: 'استبدال الطبقات الأمامية من القرنية مع الحفاظ على الطبقة الداخلية السليمة (الغشاء الديسيميه).',
      details: [
        'تحافظ على الخلايا البطانية السليمة للمريض',
        'نسبة رفض أقل مقارنة بالاختراقية',
        'مثالية لحالات القرنية المخروطية'
      ],
      suitable: 'القرنية المخروطية، الندبات السطحية، حالات عدم انتظام السطح',
      recovery: '3-6 أشهر',
      successRate: 'تصل إلى 95%',
      bgColor: 'from-green-50 to-green-100',
      borderColor: 'border-green-200',
      textColor: 'text-green-700'
    },
    {
      id: 'ek',
      title: 'زراعة القرنية البطانية (DSEK/DMEK)',
      description: 'استبدال الطبقة البطانية الداخلية فقط (DSEK) أو الغشاء الديسيميه مع البطانة (DMEK) للحفاظ على السطح الأمامي.',
      details: [
        'أقل تدخل جراحي وأسرع تعافي',
        'رؤية أفضل وأسرع مقارنة بالاختراقية',
        'نسبة رفض منخفضة جداً'
      ],
      suitable: 'حالات فشل البطانة مثل: ضمور فوكس، متلازمة القزحية-القرنية، فشل زراعة سابقة',
      recovery: '1-3 أشهر',
      successRate: 'تصل إلى 97%',
      bgColor: 'from-purple-50 to-purple-100',
      borderColor: 'border-purple-200',
      textColor: 'text-purple-700'
    },
    {
      id: 'lpk',
      title: 'زراعة القرنية الملتصقة (LK)',
      description: 'زراعة محدودة لمناطق معينة من القرنية (رقعة) لعلاج الثقوب أو التقرحات الموضعية.',
      details: [
        'تُستخدم في الحالات الطارئة لعلاج الثقوب',
        'تحافظ على أكبر قدر من أنسجة المريض',
        'إجراء أقل توغلاً'
      ],
      suitable: 'الثقوب القرنية، التقرحات الموضعية، الحالات الالتهابية',
      recovery: '2-4 أشهر',
      successRate: 'تصل إلى 85%',
      bgColor: 'from-orange-50 to-orange-100',
      borderColor: 'border-orange-200',
      textColor: 'text-orange-700'
    }
  ]

  return (
    <section className="py-20" id="types">
      <Container>
        {/* عنوان القسم */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-sm font-semibold text-secondary bg-secondary/10 border border-secondary/20 rounded-full px-4 py-1.5 mb-4">
            أنواع زراعة القرنية
          </span>
          <h2 className="headline text-3xl md:text-4xl font-bold mb-4">
            اختر التقنية المناسبة لحالتك
          </h2>
          <p className="text-lg">
            نقدم لك أحدث وأدق تقنيات زراعة القرنية، ولكل حالة ما يناسبها من حيث الدقة وسرعة التعافي والنتائج.
          </p>
        </div>

        {/* شبكة البطاقات */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {types.map((type) => (
            <div
              key={type.id}
              className={`relative bg-gradient-to-br ${type.bgColor} border-2 ${type.borderColor} rounded-2xl pt-[3.5rem] p-6 group`}
            >
              {/* العنوان */}
              <div className="flex items-start justify-between mb-4">
                <h3 className={`text-xl font-bold ${type.textColor} leading-tight`}>
                  {type.title}
                </h3>
              </div>

              {/* الوصف الأساسي */}
              <p className="text-gray-700 text-sm leading-relaxed mb-4">
                {type.description}
              </p>

              {/* تفاصيل إضافية */}
              <div className="space-y-2">
                <div className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="text-blue-500 mt-0.5">✓</span>
                  <span>{type.details[0]}</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="text-blue-500 mt-0.5">✓</span>
                  <span>{type.details[1]}</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="text-blue-500 mt-0.5">✓</span>
                  <span>{type.details[2]}</span>
                </div>
              </div>

              {/* معلومات إضافية (صفوف) */}
              <div className="mt-4 pt-4 border-t border-gray-200/60 grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-gray-500 block">مناسب لـ</span>
                  <span className="font-medium text-gray-800">{type.suitable}</span>
                </div>
                <div>
                  <span className="text-gray-500 block">مدة التعافي</span>
                  <span className="font-medium text-gray-800">{type.recovery}</span>
                </div>
                <div className="col-span-2">
                  <span className="text-gray-500 block">نسبة النجاح</span>
                  <span className="font-medium text-green-600">{type.successRate}</span>
                </div>
              </div>

              {/* شارة (badge) */}
              <div className={`absolute top-4 right-4 bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold ${type.textColor} border ${type.borderColor}`}>
                {type.id === 'pk' && 'الأكثر شيوعاً'}
                {type.id === 'dalk' && 'متقدم'}
                {type.id === 'ek' && 'دقيق'}
                {type.id === 'lpk' && 'طارئ'}
              </div>
            </div>
          ))}
        </div>

        {/* ملاحظة إضافية */}
        <div className="flex items-center justify-center bg-secondary/10 border border-secondary/20 rounded-2xl py-4 px-6 max-w-2xl mx-auto mt-12">
          <MessageCircleQuestionMark size="15"/>
          <p className="text-sm font-medium ms-2">
            استشارة مجانية لتحديد التقنية الأنسب لحالتك - فريقنا الطبي في انتظارك.
          </p>
        </div>
      </Container>
    </section>
  )
}

export default CornealTransplantTypes