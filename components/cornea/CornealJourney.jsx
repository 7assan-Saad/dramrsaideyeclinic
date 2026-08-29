import Container from '../Container';

const CornealJourney = () => {
  return (
    <section className="bg-secondary/10 dark:bg-card py-16 sm:py-20">
      <Container>
        <div className="max-w-3xl mx-auto">
          <h2 className="headline text-2xl sm:text-3xl font-bold text-center mb-10">
            رحلتك مع زراعة القرنية
          </h2>
          <div className="space-y-0">
            <div className="flex gap-4 sm:gap-6">
              <div className="flex flex-col items-center">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-black bg-gradient text-white"
                >
                  1
                </div>
                <div className="w-0.5 flex-1 bg-secondary/25 my-1"></div>
              </div>
              <div className="pb-8">
                <h3 className="text-primary dark:text-secondary font-bold text-base mb-1">
                  الاستشارة والتصوير
                </h3>
                <p className="text-sm leading-relaxed">
                  فحص شامل بالمصباح الشقي، وطبوغرافيا القرنية (Pentacam)، وإحصاء
                  الخلايا البطانية، وOCT للجزء الأمامي. نحدد التشخيص ونختار
                  الإجراء المناسب.
                </p>
              </div>
            </div>
            <div className="flex gap-4 sm:gap-6">
              <div className="flex flex-col items-center">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-black bg-gradient text-white flex-shrink-0">
                  2
                </div>
                <div className="w-0.5 flex-1 bg-secondary/25 my-1"></div>
              </div>
              <div className="pb-8">
                <h3 className="font-bold text-primary dark:text-secondary text-base mb-1">
                  التخطيط لما قبل الجراحة
                </h3>
                <p className="text-sm leading-relaxed">
                  طلب نسيج القرنية المانحة من بنك عيون معتمد. تهيئة الصحة
                  العامة. تتلقى تعليمات مكتوبة تفصيلية ليوم العملية.
                </p>
              </div>
            </div>
            <div className="flex gap-4 sm:gap-6">
              <div className="flex flex-col items-center">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-black bg-gradient text-white flex-shrink-0">
                  3
                </div>
                <div className="w-0.5 flex-1 bg-secondary/25 my-1"></div>
              </div>
              <div className="pb-8">
                <h3 className="font-bold text-primary dark:text-secondary text-base mb-1">
                  الجراحة
                </h3>
                <p className="text-sm leading-relaxed">
                  تحت التخدير الموضعي أو العام. DMEK/DSAEK: 10-30 دقيقة. PKP:
                  20-30 دقيقة. DALK: 30-40 دقيقة. تغادر في نفس اليوم أو صباح
                  اليوم التالي.
                </p>
              </div>
            </div>
            <div className="flex gap-4 sm:gap-6">
              <div className="flex flex-col items-center">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-black bg-gradient text-white flex-shrink-0"
                >
                  4
                </div>
                <div className="w-0.5 flex-1 bg-secondary/25 my-1"></div>
              </div>
              <div className="pb-8">
                <h3 className="font-bold text-primary dark:text-secondary text-base mb-1">
                  تعافي الأسبوع الأول
                </h3>
                <p className="text-sm leading-relaxed">
                  الجلوس مع النظر للأسفل (وضعية face-down) لـ 24-48 ساعة بعد
                  DMEK/DSAEK يساعد على التصاق القرنية المزروعة. تبدأ قطرات مانعة
                  للرفض فوراً. الرؤية ضبابية لكنها في تحسن.
                </p>
              </div>
            </div>
            <div className="flex gap-4 sm:gap-6">
              <div className="flex flex-col items-center">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-black bg-gradient text-white flex-shrink-0"
                >
                  5
                </div>
              </div>
              <div className="pb-8">
                <h3 className="font-bold text-primary dark:text-secondary text-base mb-1">
                  المتابعة طويلة الأمد
                </h3>
                <p className="text-sm leading-relaxed">
                  زيارات بعد أسبوع، شهر، 3 أشهر، 6 أشهر، ثم سنوياً. تستقر الرؤية
                  النهائية خلال 3-6 أشهر. قطرات مانعة للرفض مدى الحياة ضرورية.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default CornealJourney;
