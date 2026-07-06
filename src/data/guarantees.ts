export interface GuaranteeItem {
  id: number;
  titleEn: string;
  titleZh: string;
  commitmentEn: string;
  commitmentZh: string;
}

export const guarantees: GuaranteeItem[] = [
  {
    id: 1,
    titleEn: 'Fast Response Guarantee',
    titleZh: '快速响应保障',
    commitmentEn: 'We respond quickly on working days and keep your project moving.',
    commitmentZh: '工作日快速回复客户询盘，及时跟进项目进度。',
  },
  {
    id: 2,
    titleEn: 'Transparent Communication',
    titleZh: '透明沟通保障',
    commitmentEn: 'Project progress is transparent. Issues are reported promptly. No hiding production problems or delivery risks.',
    commitmentZh: '项目进度透明，问题及时反馈，不隐瞒生产问题和交期风险。',
  },
  {
    id: 3,
    titleEn: 'Quality Inspection Support',
    titleZh: '出货前验货支持',
    commitmentEn: 'Pre-shipment inspection including appearance, function, packaging, quantity check with photo and video feedback.',
    commitmentZh: '支持产品验货、功能检查、包装检查、数量核对、图片与视频反馈。',
  },
  {
    id: 4,
    titleEn: 'Supplier Verification',
    titleZh: '供应商筛选保障',
    commitmentEn: 'Help clients screen factories, suppliers and long-term partners to reduce sourcing risk.',
    commitmentZh: '帮助客户筛选工厂、供应商和长期合作伙伴，降低采购风险。',
  },
  {
    id: 5,
    titleEn: 'After-Sales Coordination',
    titleZh: '售后协调保障',
    commitmentEn: 'Coordinate with factories to resolve defective products, missing items, packaging issues and shipping problems.',
    commitmentZh: '出现不良品、漏发、包装问题、运输问题时，协助客户与工厂沟通解决。',
  },
  {
    id: 6,
    titleEn: 'Warehousing & Consolidation',
    titleZh: '仓储拼柜支持',
    commitmentEn: 'Multi-factory receiving, Yiwu warehousing, labeling, box changing, consolidation and unified shipping.',
    commitmentZh: '支持多工厂收货、义乌仓储、贴标、换箱、拼柜和统一发货。',
  },
  {
    id: 7,
    titleEn: 'Certification Support',
    titleZh: '认证协调支持',
    commitmentEn: 'KC, PSE, CE, CB, UN38.3 certification consulting and coordination support.',
    commitmentZh: '支持 KC、PSE、CE、CB、UN38.3 等认证咨询与协调。',
  },
  {
    id: 8,
    titleEn: 'Exclusive Distribution Negotiation',
    titleZh: '区域代理与包销支持',
    commitmentEn: 'Assist clients in negotiating exclusive agency, regional distribution, market protection and price protection.',
    commitmentZh: '协助客户与工厂沟通独家代理、区域代理、包销合作、市场保护和价格保护。',
  },
  {
    id: 9,
    titleEn: 'Long-Term Partnership',
    titleZh: '长期合作伙伴',
    commitmentEn: 'We do not chase one-time transactions. We are committed to being your long-term China supply chain partner.',
    commitmentZh: '我们不追求一次性交易，致力于成为客户长期中国供应链合作伙伴。',
  },
];
