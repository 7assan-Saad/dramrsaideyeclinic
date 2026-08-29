import { useRouter } from 'next/router';

export default function LanguageSwitcher() {
  const router = useRouter();
  const { pathname, locale } = router;
  
  const toggleLocale = () => {
    const newLocale = locale === 'en' ? 'ar' : 'en';
    // إزالة البادئة اللغوية الحالية من المسار إذا كانت موجودة
    const basePathname = pathname.startsWith(`/${locale}`) 
    ? pathname.replace(`/${locale}`, '') 
    : pathname;

    // إضافة البادئة اللغوية الجديدة إلى المسار
    const newPathname = `/${newLocale}${basePathname}`;
    // التوجيه إلى اللغة الجديدة مع الحفاظ على المسار الحالي
    router.push(newPathname, newPathname, { locale: newLocale });
  };

  return (
    <button 
      onClick={toggleLocale} 
      className="h-[2.32rem] w-[2.32rem] p-2 rounded-full text-foreground font-semibold text-sm hover:bg-secondary/10 focus:outline-none"
    >
      {locale === 'en' ? 'AR' : 'EN'}
    </button>
  );
}