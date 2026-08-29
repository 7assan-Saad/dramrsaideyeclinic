import { getCommonStaticProps } from '../utils/getStaticPropsHelpers';

import BookAppointment from '../components/BookAppointment';

export default function BookAppointmentPage({ t, locale }) {
  return (
    <main className="min-h-screen bg-background">
      <BookAppointment
      formClass="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center"
      imgClass= "hidden lg:flex items-center justify-center" />
    </main>
  );
}

export const getStaticProps = (context) => getCommonStaticProps(context, 'common');