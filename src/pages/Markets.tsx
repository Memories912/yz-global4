import PageShell from '../components/PageShell';
import MarketRouteCard from '../components/MarketRouteCard';
import { markets } from '../data/markets';
import { useLanguage } from '../context/LanguageContext';

export default function Markets() {
  const { t } = useLanguage();
  return (
    <PageShell
      title={t('pages.markets.title')}
      subtitle={t('pages.markets.subtitle')}
    >
      <div className="space-y-6">
        {markets.map((market, i) => (
          <MarketRouteCard key={market.marketEn} market={market} index={i} />
        ))}
      </div>
    </PageShell>
  );
}
