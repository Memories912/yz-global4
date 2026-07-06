import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, ShieldCheck, Award } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const tags = [
  { icon: Clock, key: 'hero.tag_24h' },
  { icon: ShieldCheck, key: 'hero.tag_verified' },
  { icon: Award, key: 'hero.tag_cert' },
];

const statusList = [
  { key: 'hero.status_received' },
  { key: 'hero.status_matched' },
  { key: 'hero.status_quote' },
  { key: 'hero.status_sample' },
  { key: 'hero.status_inspection' },
  { key: 'hero.status_shipping' },
];

export default function GlobalRouteHero() {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-[90vh] flex items-center pt-24 pb-16 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-grid" />
      <div className="absolute inset-0 bg-glow" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-arctic-cyan/3 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-arctic-cyan/10 border border-arctic-cyan/20 mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-arctic-cyan animate-pulse-soft" />
              <span className="text-xs font-medium text-arctic-cyan tracking-wider uppercase">{t('hero.badge')}</span>
            </div>

            <h1 className="text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold leading-[1.08] tracking-tight text-carbon-navy">
              {t('hero.title1')}<br />
              <span className="text-gradient">{t('hero.title2')}</span><br />
              {t('hero.title3')}
            </h1>

            <p className="mt-2 text-lg text-arctic-cyan font-medium">
              {t('hero.subtitle')}
            </p>

            <p className="mt-6 text-base text-graphite/80 leading-relaxed max-w-lg">
              {t('hero.desc')}
            </p>

            <p className="mt-2 text-sm text-graphite/60">
              {t('hero.desc2')}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mt-8">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-deep-ocean text-white font-medium text-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-deep-ocean/20"
              >
                {t('hero.ctaStart')}
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/process"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-cool-silver text-carbon-navy font-medium text-sm hover:bg-mist-blue transition-all duration-300"
              >
                {t('hero.ctaProcess')}
              </Link>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-3 mt-8">
              {tags.map((tag, i) => (
                <motion.div
                  key={tag.key}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
                  className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/60 border border-cool-silver/60"
                >
                  <tag.icon size={14} className="text-arctic-cyan shrink-0" />
                  <div>
                    <span className="text-xs font-medium text-carbon-navy">{t(tag.key)}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Route Board with Status */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:flex flex-col gap-6"
          >
            {/* Route SVG */}
            <RouteSVG />

            {/* Status cards in a separate container below the SVG */}
            <div className="grid grid-cols-3 gap-2">
              {statusList.map((card, i) => (
                <motion.div
                  key={card.key}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.08, duration: 0.4 }}
                  className="flex items-center gap-1.5 px-2.5 py-2 rounded-lg bg-white/85 border border-cool-silver/60 backdrop-blur-sm shadow-sm"
                  style={{ animation: `float 3s ease-in-out infinite`, animationDelay: `${i * 0.3}s` }}
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-teal shrink-0" />
                  <span className="text-[11px] font-medium text-carbon-navy whitespace-nowrap">{t(card.key)}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function RouteSVG() {
  return (
    <svg className="w-full h-full" viewBox="0 0 580 320" fill="none">
      {/* Center Node glow */}
      <defs>
        <radialGradient id="centerGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#00A7C4" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#00A7C4" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="145" cy="160" r="70" fill="url(#centerGlow)" />

      {/* Center Node */}
      <motion.g
        animate={{ scale: [1, 1.04, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '145px 160px' }}
      >
        <rect x="95" y="130" width="100" height="60" rx="14" fill="#0B1F33" stroke="#00A7C4" strokeWidth="1" strokeOpacity="0.3" />
        <circle cx="145" cy="148" r="4" fill="#00A7C4">
          <animate attributeName="opacity" values="1;0.5;1" dur="2s" repeatCount="indefinite" />
        </circle>
        <text x="145" y="168" textAnchor="middle" fill="white" fontSize="12" fontWeight="700" fontFamily="Inter, sans-serif">China</text>
        <text x="145" y="182" textAnchor="middle" fill="white" fontSize="8" opacity="0.5" fontFamily="Inter, sans-serif">Supply Chain Hub</text>
      </motion.g>

      {/* Connection lines */}
      {nodes.map((node, i) => (
        <g key={`line-${i}`}>
          <path
            d={`M 195 160 C 260 ${(160 + node.y) / 2 - 15}, 260 ${(160 + node.y) / 2 + 15}, ${node.x} ${node.y}`}
            stroke={node.color}
            strokeWidth="1.5"
            strokeDasharray="6 4"
            fill="none"
            opacity="0.5"
          >
            <animate attributeName="strokeDashoffset" values="0;-20" dur="3s" repeatCount="indefinite" />
          </path>
          {/* Animated dot */}
          <circle r="3" fill={node.color} opacity="0.8">
            <animateMotion
              dur="3s"
              repeatCount="indefinite"
              begin={`${i * 0.3}s`}
              path={`M 195 160 C 260 ${(160 + node.y) / 2 - 15}, 260 ${(160 + node.y) / 2 + 15}, ${node.x} ${node.y}`}
            />
          </circle>
        </g>
      ))}

      {/* Destination nodes */}
      {nodes.map((node, i) => (
        <g key={`node-${i}`}>
          <motion.circle
            cx={node.x} cy={node.y} r="20"
            fill="white" stroke={node.color} strokeWidth="2"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5 + i * 0.15, type: 'spring' }}
          />
          <motion.circle
            cx={node.x} cy={node.y} r="4.5"
            fill={node.color}
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
          />
          <text x={node.x + 28} y={node.y + 3} fill={node.color} fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">
            {node.label}
          </text>
          <text x={node.x + 28} y={node.y + 18} fill="#334E68" fontSize="8" opacity="0.6" fontFamily="Inter, sans-serif">
            {node.sub}
          </text>
        </g>
      ))}

      {/* Decorative dashed arcs */}
      <path d="M 40 160 Q 80 40, 200 40" stroke="#CBD5E1" strokeWidth="0.5" strokeDasharray="3 3" fill="none" opacity="0.3" />
      <path d="M 40 160 Q 80 280, 200 280" stroke="#CBD5E1" strokeWidth="0.5" strokeDasharray="3 3" fill="none" opacity="0.3" />
    </svg>
  );
}

const nodes = [
  { x: 300, y: 50, label: 'Korea Market', sub: '韩国市场', color: '#00A7C4' },
  { x: 300, y: 115, label: 'Japan Market', sub: '日本市场', color: '#2563EB' },
  { x: 300, y: 180, label: 'Global Importers', sub: '全球进口商', color: '#0F9F8F' },
  { x: 300, y: 245, label: 'Amazon Sellers', sub: '亚马逊卖家', color: '#7C3AED' },
];
