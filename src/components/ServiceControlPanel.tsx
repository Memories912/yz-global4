import { motion } from 'motion/react';
import { Search, Code, ShieldCheck, Warehouse, Ship, Handshake } from 'lucide-react';
import { services } from '../data/services';
import type { LucideIcon } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const iconMap: Record<string, LucideIcon> = {
  Search, Code, ShieldCheck, Warehouse, Ship, Handshake,
};

const statusKeyMap: Record<string, string> = {
  Active: 'service.status_active',
  Managed: 'service.status_managed',
  Support: 'service.status_support',
};

export default function ServiceControlPanel() {
  const { t, lang } = useLanguage();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {services.map((svc, i) => {
        const Icon = iconMap[svc.icon] || ShieldCheck;
        return (
          <motion.div
            key={svc.titleEn}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07, duration: 0.4 }}
            className="glass-card overflow-hidden glass-card-hover group"
          >
            {/* Header bar */}
            <div className="px-5 py-3 flex items-center justify-between border-b border-cool-silver/40">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-mist-blue group-hover:bg-arctic-cyan/10 transition-colors">
                  <Icon size={18} className="text-arctic-cyan" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-carbon-navy">{lang === 'en' ? svc.titleEn : svc.titleZh}</h3>
                </div>
              </div>
              <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${statusKeyMap[svc.status] ? 'bg-emerald-teal/10 text-emerald-teal' : 'bg-cool-silver/20 text-cool-silver'}`}>
                {t(statusKeyMap[svc.status] || svc.status)}
              </span>
            </div>

            {/* Service items */}
            <div className="p-5 space-y-2">
              {svc.items.map((item, j) => (
                <div key={j} className="flex items-center justify-between py-1.5 border-b border-cool-silver/20 last:border-0">
                  <div className="flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-arctic-cyan/40" />
                    <span className="text-xs text-carbon-navy/70">{lang === 'en' ? item.en : item.zh}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
