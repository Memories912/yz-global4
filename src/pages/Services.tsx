import PageShell from '../components/PageShell';
import ServiceControlPanel from '../components/ServiceControlPanel';
import { useLanguage } from '../context/LanguageContext';

export default function Services() {
  const { t } = useLanguage();
  return (
    <PageShell
      title={t('pages.services.title')}
      subtitle={t('pages.services.subtitle')}
    >
      <ServiceControlPanel />
    </PageShell>
  );
}
