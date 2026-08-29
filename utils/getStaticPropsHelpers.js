export async function getCommonStaticProps(context, pageName) {
  const { locale = 'ar' } = context;
  try {
    // تحميل الملف المشترك (common) وملف الصفحة المطلوبة بشكل متوازي (أسرع)
    const [commonModule, pageModule] = await Promise.all([
      import(`../translations/${locale}/common`),
      import(`../translations/${locale}/${pageName}`)
    ]);

    // دمج الكائنين (مع إعطاء أولوية لملف الصفحة في حال تطابق المفاتيح)
    const t = {
      ...commonModule.default,
      ...pageModule.default
    };

    return {
      props: { t, locale },
    };
  } catch (error) {
    // (اختياري) لو لم يوجد ملف للصفحة، أعد المشترك فقط لتجنب تعطل الموقع
    console.warn(`Translation file for "${pageName}" not found, loading common only.`);
    const commonModule = await import(`../translations/${locale}/common`);
    return {
      props: { t: commonModule.default, locale },
    };
  }
}