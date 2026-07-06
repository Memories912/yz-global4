import PageShell from '../components/PageShell';
import RiskDashboard from '../components/RiskDashboard';
import RiskSolutionItem from '../components/RiskSolutionItem';
import { solutions } from '../data/solutions';
import { useLanguage } from '../context/LanguageContext';

export default function Solutions() {
  const { t } = useLanguage();
  return (
    <PageShell
      title={t('pages.solutions.title')}
      subtitle={t('pages.solutions.subtitle')}
    >
      {/* Risk Dashboard */}
      <RiskDashboard />

      {/* Solutions */}
      <div className="space-y-4">
        {solutions.map((item, i) => (
          <RiskSolutionItem key={item.id} item={item} index={i} />
        ))}
      </div>
    </PageShell>
  );
}
