import GlobalRouteHero from '../components/GlobalRouteHero';
import FastQuoteControlBar from '../components/FastQuoteControlBar';
import ControlModule from '../components/ControlModule';
import RiskPreview from '../components/RiskPreview';
import MarketFocus from '../components/MarketFocus';
import HomeCTA from '../components/HomeCTA';

export default function Home() {
  return (
    <div className="min-h-screen">
      <GlobalRouteHero />
      <FastQuoteControlBar />
      <ControlModule />
      <RiskPreview />
      <MarketFocus />
      <HomeCTA />
    </div>
  );
}
