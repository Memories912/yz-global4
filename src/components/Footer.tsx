import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Send, Mail, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="relative bg-deep-ocean overflow-hidden">
      {/* Grid overlay */}
      <div className="absolute inset-0"
        style={{
          backgroundImage: 'linear-gradient(rgba(203, 213, 225, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(203, 213, 225, 0.03) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                <span className="text-white text-xs font-bold">YZ</span>
              </div>
              <span className="text-white font-semibold">Y&Z Global</span>
            </div>
            <p className="text-sm text-white/50 leading-relaxed max-w-xs">
              {t('footer.tagline')}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-4">{t('footer.pages')}</h4>
            <div className="space-y-2.5">
              {[
                { to: '/process', key: 'footer.linkProcess' },
                { to: '/solutions', key: 'footer.linkSolutions' },
                { to: '/services', key: 'footer.linkServices' },
                { to: '/markets', key: 'footer.linkMarkets' },
              ].map((link) => (
                <Link key={link.to} to={link.to} className="block text-sm text-white/50 hover:text-arctic-cyan transition-colors">
                  {t(link.key)}
                </Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-4">{t('footer.services')}</h4>
            <div className="space-y-2.5">
              {['footer.svcSourcing', 'footer.svcQuality', 'footer.svcWarehouse', 'footer.svcLogistics', 'footer.svcCompliance'].map((key) => (
                <p key={key} className="text-sm text-white/50">{t(key)}</p>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-4">{t('footer.contact')}</h4>
            <div className="space-y-3">
              <a href="mailto:contact@yzglobal.com" className="flex items-center gap-2 text-sm text-white/50 hover:text-arctic-cyan transition-colors">
                <Mail size={14} />
                <span>{t('footer.email')}</span>
              </a>
              <div className="flex items-center gap-2 text-sm text-white/50">
                <MessageCircle size={14} />
                <span>{t('footer.social')}</span>
              </div>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 mt-6 px-4 py-2.5 rounded-full bg-white/10 text-white text-sm font-medium hover:bg-white/20 transition-all duration-300"
            >
              <Send size={14} />
              <span>{t('footer.startProject')}</span>
            </Link>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/30">
            &copy; {new Date().getFullYear()} {t('footer.rights')}
          </p>
          <p className="text-xs text-white/20">
            {t('footer.subtitle')}
          </p>
        </div>
      </div>
    </footer>
  );
}
