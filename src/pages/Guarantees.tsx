import PageShell from '../components/PageShell';
import TrustProtocol from '../components/TrustProtocol';
import { useLanguage } from '../context/LanguageContext';

export default function Guarantees() {
  const { t } = useLanguage();
  return (
    <PageShell
      title={t('pages.guarantees.title')}
      subtitle={t('pages.guarantees.subtitle')}
    >
      <TrustProtocol />
    </PageShell>
  );
}
