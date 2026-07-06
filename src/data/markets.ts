export interface MarketItem {
  marketEn: string;
  marketZh: string;
  from: string;
  routeColor: string;
  concerns: string[];
  support: string[];
  certification: string;
  services: string[];
}

export const markets: MarketItem[] = [
  {
    marketEn: 'Korea Market',
    marketZh: '韩国市场',
    from: 'China Supply Chain Hub',
    routeColor: '#00A7C4',
    concerns: [
      'KC Certification KC 认证',
      'Battery Product Compliance 电池产品合规',
      'Charger Product Compliance 充电器产品合规',
      'Fast Quotation 快速报价',
      'After-Sales Support 售后处理',
      'Factory Stability 工厂稳定性',
    ],
    support: [
      'KC Certification Coordination KC 认证协调',
      'Fast Quotation 快速报价',
      'Sample Follow-up 样品跟进',
      'Quality Inspection 品质验货',
      'Defective Product Coordination 不良品协调',
      'Long-term Supply Chain Management 长期供应链管理',
    ],
    certification: 'KC, KC Battery, KC Charger',
    services: ['Sourcing Control', 'Quality Control', 'Compliance & Partnership'],
  },
  {
    marketEn: 'Japan Market',
    marketZh: '日本市场',
    from: 'China Supply Chain Hub',
    routeColor: '#2563EB',
    concerns: [
      'PSE Certification PSE 认证',
      'METI Documentation METI 资料',
      'UN38.3 Compliance UN38.3 合规',
      'Packaging Details 包装细节',
      'Quality Stability 品质稳定',
      'Delivery Accuracy 交期准确',
    ],
    support: [
      'PSE Certification Coordination PSE 认证协调',
      'METI Documentation Support METI 资料支持',
      'UN38.3 Transport Coordination UN38.3 运输资料协调',
      'Packaging Confirmation 包装确认',
      'Pre-shipment Inspection 出货前验货',
      'Logistics Advice 物流建议',
    ],
    certification: 'PSE, METI, UN38.3',
    services: ['Quality Control', 'Compliance & Partnership', 'Logistics Control'],
  },
  {
    marketEn: 'Global Importers',
    marketZh: '全球进口商',
    from: 'China Supply Chain Hub',
    routeColor: '#0F9F8F',
    concerns: [
      'Supplier Authenticity 供应商真实性',
      'Price Transparency 价格透明',
      'Quality Control 质量控制',
      'International Logistics 国际物流',
      'After-Sales Responsibility 售后责任',
      'Long-term Cooperation 长期合作',
    ],
    support: [
      'Supplier Screening 供应商筛选',
      'OEM / ODM OEM / ODM',
      'Quotation Analysis 报价分析',
      'Quality Inspection 质量验货',
      'Warehousing & Consolidation 仓储拼柜',
      'International Shipping 国际物流',
    ],
    certification: 'CE, CB, UN38.3',
    services: ['Sourcing Control', 'Warehouse Control', 'Logistics Control'],
  },
  {
    marketEn: 'Amazon Sellers',
    marketZh: '亚马逊卖家',
    from: 'China Supply Chain Hub',
    routeColor: '#7C3AED',
    concerns: [
      'Product Selection 选品',
      'Cost Control 成本控制',
      'Custom Packaging 定制包装',
      'FBA Shipping FBA 发货',
      'Quality Stability 品质稳定',
      'After-Sales Reviews 售后评价',
    ],
    support: [
      'Product Selection Support 选品协助',
      'Sampling 打样',
      'Custom Packaging 定制包装',
      'FBA Shipping Support FBA 发货支持',
      'Product Development 产品开发',
      'Supply Chain Management 供应链管理',
    ],
    certification: 'CE, FCC, UN38.3',
    services: ['Development Control', 'Quality Control', 'Logistics Control'],
  },
];
