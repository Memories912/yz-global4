import PageShell from '../components/PageShell';
import PipelineProcess from '../components/PipelineProcess';
import { useLanguage } from '../context/LanguageContext';

export default function Process() {
  const { t } = useLanguage();
  return (
    <PageShell
      title={t('pages.process.title')}
      subtitle={t('pages.process.subtitle')}
    >
      <PipelineProcess />
    </PageShell>
  );
}
