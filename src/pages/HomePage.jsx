import { Helmet } from 'react-helmet-async';
import { SITE_URL_HOME } from '@utils/siteUrl';
import Header from '@components/navigation/Header';
import MobileRegisterBar from '@components/navigation/MobileRegisterBar';
import HeroSection from '@components/sections/HeroSection';
import PricingSection from '@components/sections/PricingSection';

export default function HomePage() {
  return (
    <div className="home-page" style={{ width: '100%', fontFamily: 'Manrope,-apple-system,sans-serif', color: '#0F0F0F' }}>
      <Helmet>
        <title>VPS, который не придётся менять</title>
        <meta
          name="description"
          content="VPS, который не придётся менять. Все тарифы — 5 устройств. Триал 7 дней за 1 ₽."
        />
        <link rel="canonical" href={SITE_URL_HOME} />
        <meta property="og:url" content={SITE_URL_HOME} />
        <meta property="og:title" content="VPS, который не придётся менять" />
        <meta
          property="og:description"
          content="VPS, который не придётся менять. Все тарифы — 5 устройств. Триал 7 дней за 1 ₽."
        />
      </Helmet>
      <Header />
      <HeroSection />
      <PricingSection />
      <MobileRegisterBar />
    </div>
  );
}
