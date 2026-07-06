export interface SolutionItem {
  id: number;
  titleEn: string;
  titleZh: string;
  painPoint: { en: string; zh: string };
  painItems: string[];
  solutionItems: string[];
}

export const solutions: SolutionItem[] = [
  {
    id: 1,
    titleEn: 'Unreliable Suppliers',
    titleZh: '找不到靠谱工厂',
    painPoint: { en: 'First time sourcing in China. Unsure if factories are genuine. Worried about scams and middlemen.', zh: '第一次来中国采购，不知道工厂是否真实，担心被骗和中间商加价。' },
    painItems: ['First time sourcing in China 第一次来中国采购', 'Unsure if factories are real 不知道工厂是否真实', 'Worried about scams 担心被骗', 'Middleman price inflation 担心中间商加价'],
    solutionItems: ['Factory Screening 工厂筛选', 'Background Check 工厂背景调查', 'On-site Audit 实地验厂', 'Supplier Evaluation 供应商评估', 'Long-term Supply Network 长期合作供应链资源'],
  },
  {
    id: 2,
    titleEn: 'Slow Response',
    titleZh: '回复太慢',
    painPoint: { en: 'Emails go unanswered for days. Quotations take a week. Project progress is too slow.', zh: '发邮件三天没人回，报价一周出不来，项目推进太慢。' },
    painItems: ['Emails unanswered for days 发邮件三天没人回', 'Quotations take a week 报价一周出不来', 'Project progress too slow 项目推进太慢'],
    solutionItems: ['Fast Response Mechanism 快速响应机制', 'Quick Quotation 快速报价', 'Fast Factory Matching 快速工厂匹配', 'Rapid Sample Follow-up 快速样品跟进'],
  },
  {
    id: 3,
    titleEn: 'High MOQ',
    titleZh: 'MOQ 太高',
    painPoint: { en: 'Factories require 1000-5000 units. Importers face high startup pressure.', zh: '工厂要求 1000-5000 台，进口商启动压力大。' },
    painItems: ['Factory requires 1000 units 工厂要求 1000 台', 'Factory requires 2000 units 工厂要求 2000 台', 'Factory requires 5000 units 工厂要求 5000 台', 'High startup pressure 进口商启动压力大'],
    solutionItems: ['Find Suitable Factories 寻找合适工厂', 'Stock Solutions 寻找现货方案', 'Low MOQ Alternatives 寻找低 MOQ 方案', 'Lower Startup Risk 降低启动风险'],
  },
  {
    id: 4,
    titleEn: 'Unstable Quality',
    titleZh: '产品品质不稳定',
    painPoint: { en: 'First batch is good, second batch is bad. Customer complaints, returns, and negative reviews.', zh: '第一批好第二批差，客户投诉退货差评。' },
    painItems: ['First batch good, second bad 第一批好第二批差', 'Customer complaints 客户投诉', 'Returns 退货', 'Negative reviews 差评'],
    solutionItems: ['Production Tracking 生产跟踪', 'Pre-shipment Inspection 出货前验货', 'Quality Standard Confirmation 质量标准确认', 'Supplier Management 供应商管理'],
  },
  {
    id: 5,
    titleEn: 'Defective Products',
    titleZh: '不良品处理',
    painPoint: { en: 'Damaged goods, missing items, packaging damage, functional defects with no one taking responsibility.', zh: '坏货、漏发、包装损坏、功能异常，没人负责。' },
    painItems: ['Damaged goods 坏货', 'Missing items 漏发', 'Packaging damage 包装损坏', 'Functional defects 功能异常', 'No accountability 没人负责'],
    solutionItems: ['Defect Analysis 不良分析', 'Replenishment Plan 补货方案', 'Compensation Negotiation 赔偿协商', 'Factory Accountability 工厂责任追踪', 'After-sales Coordination 售后协调'],
  },
  {
    id: 6,
    titleEn: 'Exclusive Distribution Negotiation',
    titleZh: '包销谈判支持',
    painPoint: { en: 'Importers hesitate to place large orders, worried about market demand and inventory backlog.', zh: '客户不敢一次下大单，担心市场卖不动，担心库存积压。' },
    painItems: ['Hesitate to place large orders 不敢一次下大单', 'Worried about market demand 担心市场卖不动', 'Worried about inventory 担心库存积压'],
    solutionItems: ['Exclusive Agency Negotiation 独家代理谈判', 'Regional Agency Negotiation 区域代理谈判', 'Exclusive Distribution Agreement 包销协议', 'Market Protection 市场保护', 'Price Protection 价格保护'],
  },
  {
    id: 7,
    titleEn: 'Factory Bypass Risk',
    titleZh: '工厂绕过客户',
    painPoint: { en: 'After being introduced to the factory, the factory contacts the importer directly and steals the client.', zh: '客户介绍给工厂后，工厂私下联系客户抢客户。' },
    painItems: ['Factory contacts client directly 工厂私下联系客户', 'Factory tries to bypass agent 工厂抢客户'],
    solutionItems: ['Long-term Partnership 长期合作机制', 'Supply Chain Management 供应链管理', 'Project Coordination 项目协调', 'Business Confidentiality 商业保密', 'Cooperation Rules 合作规则管理'],
  },
  {
    id: 8,
    titleEn: 'KC Certification Risk',
    titleZh: 'KC 认证问题',
    painPoint: { en: 'Korean importers worry about KC certification failure, battery test issues, and re-testing delays.', zh: '韩国客户担心 KC 不通过，电池测试不过，重新测试浪费时间。' },
    painItems: ['KC certification failure worries KC 不通过', 'Battery test failure 电池测试不过', 'Charger test failure 充电器测试不过', 'Re-testing time waste 重新测试浪费时间'],
    solutionItems: ['KC Certification Consulting KC 认证咨询', 'Certification Planning 认证规划', 'Document Support 认证文件支持', 'Factory Coordination 工厂对接'],
  },
  {
    id: 9,
    titleEn: 'PSE Certification Risk',
    titleZh: 'PSE 认证问题',
    painPoint: { en: 'Japanese importers worry about PSE, METI documentation, UN38.3, and shipping compliance.', zh: '日本客户担心 PSE、METI 资料问题、UN38.3 运输合规问题。' },
    painItems: ['PSE certification worries PSE 认证', 'METI documentation issues METI 资料问题', 'UN38.3 transport issues UN38.3 运输资料', 'Shipping compliance 运输合规问题'],
    solutionItems: ['Certification Planning 认证规划', 'Testing Support 测试支持', 'Document Preparation 资料准备', 'Logistics Advice 物流建议'],
  },
  {
    id: 10,
    titleEn: 'Multi-Supplier Purchasing',
    titleZh: '多供应商采购',
    painPoint: { en: 'Power tools from one factory, packaging from another, accessories from different suppliers. Complex management.', zh: '电动工具来自一个工厂，包装盒来自另一个，管理复杂。' },
    painItems: ['Different suppliers for different items 不同供应商', 'Complex coordination 管理复杂'],
    solutionItems: ['Unified Purchasing Management 统一采购管理', 'Unified Inspection 统一验货', 'Unified Warehousing 统一仓储', 'Unified Shipping 统一发货'],
  },
  {
    id: 11,
    titleEn: 'Warehousing Complexity',
    titleZh: '仓储服务',
    painPoint: { en: 'Scattered goods, different factory shipping times, unfilled containers, high shipping costs.', zh: '货物零散，工厂发货时间不同，集装箱装不满，运费高。' },
    painItems: ['Scattered goods 货物零散', 'Different shipping times 发货时间不同', 'Unfilled containers 集装箱装不满', 'High shipping costs 运费高'],
    solutionItems: ['Yiwu Warehousing 义乌仓储', 'Receiving Service 代收货', 'Inspection 验货', 'Labeling 贴标', 'Box Changing 换箱', 'Consolidation 拼柜', 'Full Container Loading 整柜装箱'],
  },
  {
    id: 12,
    titleEn: 'Logistics Risk',
    titleZh: '物流风险',
    painPoint: { en: 'Lost goods, delays, cost increases, customs clearance issues.', zh: '货物丢失、延误、费用增加、清关问题。' },
    painItems: ['Lost goods 货物丢失', 'Delays 延误', 'Cost increases 费用增加', 'Customs issues 清关问题'],
    solutionItems: ['Logistics Planning 物流方案设计', 'Sea Shipping 海运', 'Air Shipping 空运', 'Express 快递', 'Door-to-Door 门到门', 'Tracking 物流跟踪'],
  },
  {
    id: 13,
    titleEn: 'New Product Development',
    titleZh: '新产品开发',
    painPoint: { en: 'Only an idea, no product yet, no factory connections.', zh: '只有想法，没有产品，没有工厂。' },
    painItems: ['Just an idea 只有想法', 'No product yet 没有产品', 'No factory connections 没有工厂'],
    solutionItems: ['Product Development 产品开发', 'Structure Optimization 结构优化', 'Packaging Design 包装设计', 'OEM OEM', 'ODM ODM'],
  },
  {
    id: 14,
    titleEn: 'Amazon Seller Support',
    titleZh: '亚马逊卖家支持',
    painPoint: { en: 'Unable to develop products, control costs, or manage factories effectively.', zh: '不会开发产品，不会控制成本，不会管理工厂。' },
    painItems: ['Cannot develop products 不会开发产品', 'Cannot control costs 不会控制成本', 'Cannot manage factories 不会管理工厂'],
    solutionItems: ['Product Selection Support 选品协助', 'Sampling 打样', 'Custom Packaging 定制包装', 'FBA Shipping Support FBA 发货支持', 'Supply Chain Management 供应链管理'],
  },
];

export const riskDashboard = [
  'Supplier Risk', 'Communication Risk', 'Quality Risk', 'MOQ Risk',
  'Certification Risk', 'Logistics Risk', 'After-Sales Risk',
];
