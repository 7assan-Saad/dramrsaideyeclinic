import { getCommonStaticProps } from '../../utils/getStaticPropsHelpers';
import Services from '../../components/Services.jsx';

export default function ServicesPage({ t, locale }) {
  return (
    <div>
      <Services t={t.services} />
    </div>
  );
}

ServicesPage.mainClassName = "mt-10";

export const getStaticProps = (context) => getCommonStaticProps(context, 'home');