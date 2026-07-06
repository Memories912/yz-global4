export interface ServiceItem {
  titleEn: string;
  titleZh: string;
  icon: string;
  status: string;
  items: { en: string; zh: string }[];
}

export const services: ServiceItem[] = [
  {
    titleEn: 'Sourcing Control',
    titleZh: '采购控制',
    icon: 'Search',
    status: 'Active',
    items: [
      { en: 'Product Sourcing', zh: '产品采购' },
      { en: 'Supplier Verification', zh: '供应商筛选' },
      { en: 'Factory Evaluation', zh: '工厂评估' },
      { en: 'Cost Analysis', zh: '成本分析' },
    ],
  },
  {
    titleEn: 'Development Control',
    titleZh: '开发控制',
    icon: 'Code',
    status: 'Managed',
    items: [
      { en: 'OEM Development', zh: 'OEM 开发' },
      { en: 'ODM Development', zh: 'ODM 开发' },
      { en: 'Packaging Design', zh: '包装方案' },
      { en: 'Sampling Support', zh: '打样跟进' },
    ],
  },
  {
    titleEn: 'Quality Control',
    titleZh: '质量控制',
    icon: 'ShieldCheck',
    status: 'Active',
    items: [
      { en: 'Production Follow-up', zh: '生产跟进' },
      { en: 'Pre-shipment Inspection', zh: '出货前验货' },
      { en: 'Function Testing', zh: '功能测试' },
      { en: 'Photo & Video Feedback', zh: '图片与视频反馈' },
    ],
  },
  {
    titleEn: 'Warehouse Control',
    titleZh: '仓储控制',
    icon: 'Warehouse',
    status: 'Managed',
    items: [
      { en: 'Yiwu Warehousing', zh: '义乌仓储' },
      { en: 'Receiving', zh: '代收货' },
      { en: 'Labeling', zh: '贴标' },
      { en: 'Repacking', zh: '换包装' },
      { en: 'Consolidation', zh: '拼柜' },
    ],
  },
  {
    titleEn: 'Logistics Control',
    titleZh: '物流控制',
    icon: 'Ship',
    status: 'Active',
    items: [
      { en: 'Sea Shipping', zh: '海运' },
      { en: 'Air Shipping', zh: '空运' },
      { en: 'Express', zh: '快递' },
      { en: 'Door-to-Door', zh: '门到门' },
      { en: 'Logistics Tracking', zh: '物流跟踪' },
    ],
  },
  {
    titleEn: 'Compliance & Partnership',
    titleZh: '合规与长期合作',
    icon: 'Handshake',
    status: 'Support',
    items: [
      { en: 'KC Certification Coordination', zh: 'KC 认证协调' },
      { en: 'PSE Certification Coordination', zh: 'PSE 认证协调' },
      { en: 'CE / CB Support', zh: 'CE / CB 支持' },
      { en: 'UN38.3 Support', zh: 'UN38.3 支持' },
      { en: 'After-Sales Coordination', zh: '售后协调' },
      { en: 'Distribution Negotiation', zh: '代理与包销谈判' },
    ],
  },
];
