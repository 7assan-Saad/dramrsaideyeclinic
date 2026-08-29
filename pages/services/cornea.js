import { getCommonStaticProps } from '../../utils/getStaticPropsHelpers';

import CorneaHero from '../../components/cornea/CorneaHero';
import CorneaAbout from '../../components/cornea/CorneaAbout';
import BookAppointment from '../../components/BookAppointment';
import CorneaServices from '../../components/cornea/CorneaServices';
import CorneaBenefits from '../../components/cornea/CorneaBenefits';
import CornealTransplantTypes from '../../components/cornea/CornealTransplantTypes';
import CornealJourney from '../../components/cornea/CornealJourney';
import CorneaTest from '../../components/cornea/CorneaTest';
import CorneaFAQ from '../../components/cornea/CorneaFAQ';

export default function Cornea () {

  return (
    <>
      <CorneaHero />
      <CorneaAbout />
      <BookAppointment formClass="" imgClass= "hidden" />
      <CorneaServices />
      <CorneaBenefits />
      <CornealTransplantTypes />
      <CornealJourney />
      <CorneaTest />
      <CorneaFAQ />
    </>
  )
}

export const getStaticProps = (context) => getCommonStaticProps(context, 'common');