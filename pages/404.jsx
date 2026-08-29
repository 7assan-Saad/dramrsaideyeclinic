import { getCommonStaticProps } from '../utils/getStaticPropsHelpers';
import Link from 'next/link';

export default function Custom404() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-9xl font-bold text-primary">404</h1>
        <h2 className="text-3xl md:text-4xl font-bold mt-4">
          الصفحة غير موجودة
        </h2>
        <p className="mt-4">
          عذراً، الصفحة التي تبحث عنها غير موجودة.
        </p>
        <Link
          href="/"
          className="inline-block mt-8 px-6 py-3 bg-gradient text-white rounded-lg font-semibold transition"
        >
          العودة إلى الرئيسية
        </Link>
      </div>
    </div>
  );
}

export const getStaticProps = (context) => getCommonStaticProps(context, 'common');