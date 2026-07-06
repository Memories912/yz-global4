import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Send, Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const navItems = [
  { path: '/', key: 'nav.home' },
  { path: '/process', key: 'nav.process' },
  { path: '/solutions', key: 'nav.solutions' },
  { path: '/services', key: 'nav.services' },
  { path: '/guarantees', key: 'nav.guarantees' },
  { path: '/markets', key: 'nav.markets' },
  { path: '/contact', key: 'nav.contact' },
];

export default function Navbar() {
  const { t, lang, toggleLang } = useLanguage();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: 'rgba(247, 250, 252, 0.78)',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
        borderBottom: scrolled ? '1px solid #CBD5E1' : '1px solid transparent',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-deep-ocean flex items-center justify-center">
            <span className="text-white text-xs font-bold">YZ</span>
          </div>
          <div>
            <span className="text-carbon-navy font-semibold text-sm tracking-tight">Y&Z Global</span>
            <span className="hidden sm:block text-[10px] text-graphite/60 tracking-wider uppercase">{t('nav.subtitle')}</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className="relative px-3 py-2 text-sm transition-colors duration-200 group"
                style={{ color: isActive ? '#00A7C4' : '#334E68' }}
              >
                <span className="hover:text-arctic-cyan transition-colors">
                  {t(item.key)}
                </span>
                {isActive && (
                  <motion.div
                    layoutId="navDot"
                    className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-arctic-cyan"
                    transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* Language Toggle + CTA Button */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={toggleLang}
            className="flex items-center gap-1 px-2 py-1 rounded-full border border-cool-silver text-xs text-graphite hover:border-arctic-cyan hover:text-arctic-cyan transition-all"
          >
            <Globe className="w-3 h-3" />
            <span>{lang === "en" ? "中" : "EN"}</span>
          </button>
          <Link
            to="/contact"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-deep-ocean text-white text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-deep-ocean/20"
          >
            <Send size={14} />
            <span>{t('nav.startProject')}</span>
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 rounded-lg hover:bg-mist-blue transition-colors"
        >
          {mobileOpen ? <X size={20} className="text-carbon-navy" /> : <Menu size={20} className="text-carbon-navy" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden"
            style={{ background: '#F7FAFC', borderTop: '1px solid #CBD5E1' }}
          >
            <div className="px-6 py-4 space-y-1">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="flex items-center justify-between px-4 py-3 rounded-xl transition-colors"
                    style={{
                      background: isActive ? 'rgba(0, 167, 196, 0.08)' : 'transparent',
                      color: isActive ? '#00A7C4' : '#334E68',
                    }}
                  >
                    <div>
                      <span className="font-medium">{t(item.key)}</span>
                    </div>
                    {isActive && <div className="w-1.5 h-1.5 rounded-full bg-arctic-cyan" />}
                  </Link>
                );
              })}
              <Link
                to="/contact"
                className="flex items-center justify-center gap-2 mt-4 px-5 py-3 rounded-full bg-deep-ocean text-white text-sm font-medium"
              >
                <Send size={14} />
                <span>{t('nav.startProject')}</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
