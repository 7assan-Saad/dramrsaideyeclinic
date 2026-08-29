import { getCommonStaticProps } from '../utils/getStaticPropsHelpers';
import Image from 'next/image';

export default function MedicalInfo({ t, locale }) {
  return (
    <div className='self-center'>
      <div>
        <Image
          src="/under-development.png"
          alt='Under Development'
          width={320}
          height={318}
          quality={100}
          className='mx-auto '
          priority
        />
        <button className='block mt-4 mx-auto px-8 py-3 bg-primary-special text-secondary-foreground font-bold rounded-lg shadow-lg'> {t.text} </button>
      </div>
    </div>
  );
}

MedicalInfo.mainClassName = "flex align-center justify-center min-h-screen";

export const getStaticProps = (context) => getCommonStaticProps(context, 'implement');