import { getCommonStaticProps } from '../utils/getStaticPropsHelpers';
import Link from 'next/link';

export default function Custom500() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-9xl font-bold text-red-500">500</h1>
        <h2 className="text-3xl md:text-4xl font-bold mt-4">
          حدث خطأ في الخادم
        </h2>
        <p className="mt-4">
          عذراً، حدث خطأ داخلي. حاول مرة أخرى لاحقاً.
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