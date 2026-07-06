import { motion } from 'motion/react';
import { Search, DollarSign, ShieldCheck, FileCheck, Warehouse, Truck } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const modules: {
  icon: LucideIcon;
  titleEn: string;
  titleZh: string;
  desc: string;
  status: string;
  statusColor: string;
}[] = [
  { icon: Search, titleEn: 'Supplier Control', titleZh: '供应商控制', desc: 'Supplier verification, factory evaluation and partner matching.', status: 'Active', statusColor: '#00A7C4' },
  { icon: DollarSign, titleEn: 'Cost Control', titleZh: '成本控制', desc: 'Quotation analysis, packaging cost, mold cost, certification cost and shipping budget.', status: 'Managed', statusColor: '#0F9F8F' },
  { icon: ShieldCheck, titleEn: 'Quality Control', titleZh: '质量控制', desc: 'Production follow-up, inspection support, function testing and photo/video feedback.', status: 'Active', statusColor: '#00A7C4' },
  { icon: FileCheck, titleEn: 'Compliance Control', titleZh: '认证合规控制', desc: 'KC, PSE, CE, CB, UN38.3 coordination and document support.', status: 'Managed', statusColor: '#0F9F8F' },
  { icon: Warehouse, titleEn: 'Warehouse Control', titleZh: '仓储控制', desc: 'Yiwu warehousing, receiving, repacking, labeling and consolidation.', status: 'Support', statusColor: '#2563EB' },
  { icon: Truck, titleEn: 'Delivery Control', titleZh: '交付控制', desc: 'Sea shipping, air shipping, express, door-to-door and logistics tracking.', status: 'Active', statusColor: '#00A7C4' },
];

const statusKeyMap: Record<string, string> = {
  Active: 'control.status_active',
  Managed: 'control.status_managed',
  Support: 'control.status_support',
};

export default function ControlModule() {
  const { t, lang } = useLanguage();

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold tracking-widest text-arctic-cyan uppercase">{t('control.label')}</p>
          <h2 className="text-3xl font-bold text-carbon-navy mt-1">{t('control.title')}</h2>
          <p className="text-sm text-graphite/60 mt-3 max-w-2xl mx-auto">
            {t('control.desc')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {modules.map((mod, i) => (
            <motion.div
              key={mod.titleEn}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              className="glass-card p-5 glass-card-hover group cursor-default"
            >
              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-xl bg-mist-blue group-hover:bg-arctic-cyan/10 transition-colors shrink-0">
                  <mod.icon size={20} className="text-arctic-cyan" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-carbon-navy">{lang === 'en' ? mod.titleEn : mod.titleZh}</h3>
                    <span
                      className="text-[10px] font-medium px-2 py-0.5 rounded-full"
                      style={{
                        background: `${mod.statusColor}12`,
                        color: mod.statusColor,
                      }}
                    >
                      {t(statusKeyMap[mod.status] || mod.status)}
                    </span>
                  </div>
                  <p className="text-xs text-graphite/60 mt-2 leading-relaxed">{mod.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
