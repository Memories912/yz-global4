import PageShell from '../components/PageShell';
import ContactConsole from '../components/ContactConsole';
import { useLanguage } from '../context/LanguageContext';

export default function Contact() {
  const { t } = useLanguage();
  return (
    <PageShell
      title={t('pages.contact.title')}
      subtitle={t('pages.contact.subtitle')}
    >
      <ContactConsole />
    </PageShell>
  );
}
