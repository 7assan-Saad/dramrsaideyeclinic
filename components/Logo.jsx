import Image from 'next/image';

export default function Logo() {
  return (
    <div className="relative w-[160px] h-[70px]">
      {/* شعار الوضع الفاتح */}
      <Image
        src="/logo.png"
        sizes="160px"
        fill
        quality={100}
        alt="Logo Light"
        className="object-contain block mix-blend-multiply dark:hidden"
        priority
      />
      {/* شعار الوضع الداكن */}
      <Image
        src="/logo-whaite.png"
        sizes="160px"
        quality={100}
        fill
        alt="Logo Dark"
        className="object-contain hidden dark:block"
        priority
      />
    </div>
  );
}