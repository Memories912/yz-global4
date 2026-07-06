export interface ProcessStep {
  id: number;
  step: string;
  titleEn: string;
  titleZh: string;
  items: string[];
  resultEn: string;
  resultZh: string;
}

export const processSteps: ProcessStep[] = [
  {
    id: 1,
    step: 'Step 01',
    titleEn: 'Tell Us What You Need',
    titleZh: '客户提交需求',
    items: ['Product Image 产品图片', 'Product Link 产品链接', 'Product Idea 产品想法', 'Product Specs 产品参数'],
    resultEn: 'Feasibility Review',
    resultZh: '项目可行性评估',
  },
  {
    id: 2,
    step: 'Step 02',
    titleEn: 'Product Research',
    titleZh: '市场调研',
    items: ['Supplier Screening 供应商筛选', 'Factory Evaluation 工厂评估', 'Cost Analysis 成本分析', 'Competitor Analysis 竞品分析'],
    resultEn: 'Research Summary',
    resultZh: '调研结果',
  },
  {
    id: 3,
    step: 'Step 03',
    titleEn: 'Supplier Matching',
    titleZh: '供应商匹配',
    items: ['OEM Factory OEM 工厂', 'ODM Factory ODM 工厂', 'Stock Supplier 现货供应商'],
    resultEn: 'Supplier Options',
    resultZh: '供应商方案',
  },
  {
    id: 4,
    step: 'Step 04',
    titleEn: 'Quotation',
    titleZh: '报价确认',
    items: ['Product Price 产品价格', 'Packaging Price 包装价格', 'Mold Cost 模具费用', 'Certification Cost 认证费用', 'Shipping Budget 运费预算'],
    resultEn: 'Cost Breakdown',
    resultZh: '成本明细',
  },
  {
    id: 5,
    step: 'Step 05',
    titleEn: 'Sampling',
    titleZh: '打样确认',
    items: ['Appearance 外观', 'Packaging 包装', 'Function 功能', 'Specs 参数'],
    resultEn: 'Sample Confirmation',
    resultZh: '样品确认',
  },
  {
    id: 6,
    step: 'Step 06',
    titleEn: 'Production',
    titleZh: '订单生产',
    items: ['Progress Follow-up 跟进进度', 'Quality Check 检查质量', 'Delivery Assurance 确保交期'],
    resultEn: 'Production Updates',
    resultZh: '生产进度反馈',
  },
  {
    id: 7,
    step: 'Step 07',
    titleEn: 'Quality Inspection',
    titleZh: '出货前验货',
    items: ['Appearance Check 外观检查', 'Function Test 功能测试', 'Packaging Check 包装检查', 'Quantity Check 数量核对', 'Photo & Video Feedback 视频与照片反馈'],
    resultEn: 'Inspection Feedback',
    resultZh: '验货反馈',
  },
  {
    id: 8,
    step: 'Step 08',
    titleEn: 'Warehousing',
    titleZh: '义乌仓储服务',
    items: ['Receiving 收货', 'Inspection 验货', 'Repacking 换包装', 'Labeling 贴标', 'Consolidation 拼柜'],
    resultEn: 'Warehouse Consolidation',
    resultZh: '仓储与拼柜',
  },
  {
    id: 9,
    step: 'Step 09',
    titleEn: 'Shipping',
    titleZh: '国际物流',
    items: ['Sea Shipping 海运', 'Air Shipping 空运', 'Express 快递', 'Door-to-Door 门到门'],
    resultEn: 'Shipping Arrangement',
    resultZh: '物流安排',
  },
  {
    id: 10,
    step: 'Step 10',
    titleEn: 'After-Sales Support',
    titleZh: '售后支持',
    items: ['Product Feedback 产品反馈', 'Quality Improvement 品质改善', 'New Product Development 新产品开发', 'Long-Term Cooperation 长期合作'],
    resultEn: 'Long-Term Support',
    resultZh: '长期支持',
  },
];
