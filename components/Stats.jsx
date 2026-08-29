import { Award, ScanEye, UserRoundCheck, Star } from 'lucide-react';
import CountUp from 'react-countup';
import { useOnScreen } from '../hooks/useOnScreen';
import Container from './Container';
import HeadlineSVG from './HeadlineSVG';

const StatItem = ({ icon, value, symbol, label }) => {
  
  const [ref, isVisible] = useOnScreen({
    threshold: 0.3,
    triggerOnce: true,
  });

  return (
    <div ref={ref} className="text-center p-4">
      <div className="w-[84px] h-[84px] bg-white/10 border border-white/50 rounded-full mx-auto mb-2 p-4 text-white">
        {icon}
      </div>
      <p className="font-headline text-4xl md:text-5xl font-bold text-white counter-number">
        {isVisible ? (
          <CountUp
            start={0}
            end={value}
            duration={2.5}
            separator=","
            decimals={value % 1 !== 0 ? 1 : 0}
            suffix={symbol || ''}
          />
        ) : (
          <span>{value}{symbol || ''}</span>
        )}
      </p>
      <p className="mt-2 text-lg text-primary-foreground/70">{label}</p>
      
    </div>
  );
};

export default function Stats({ t }) {

  const icons = [
    <Award size={50} key="1" className="mt-[-2px]" />,
    <ScanEye size={50} key="2"/>,
    <UserRoundCheck size={50} key="3" className="ml-[3px] mt-[-2px]"/>,
    <Star size={50} key="4"/>,
  ];

  return (
    <section className="py-16 lg:py-24 bg-gradient">
      <Container>
        <h2 className="font-headline text-3xl md:text-4xl font-bold text-white text-center">
          {t.title}
        </h2>
        <HeadlineSVG color1="#fff" color2="#fff" className="w-48 md:w-56 h-auto mx-auto mt-4 mb-8" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {t.items.map((item, index) => (
            <StatItem key={index} icon={icons[index]} value={item.value} symbol={item.symbol} label={item.label} />
          ))}
        </div>
      </Container>
    </section>
  );
}
