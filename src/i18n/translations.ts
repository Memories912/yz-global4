export type Lang = "en" | "zh";

export const translations: Record<string, { en: string; zh: string }> = {
  /* ─── Navbar ─── */
  "nav.home": { en: "Home", zh: "首页" },
  "nav.process": { en: "Process", zh: "业务流程" },
  "nav.solutions": { en: "Solutions", zh: "解决方案" },
  "nav.services": { en: "Services", zh: "服务项目" },
  "nav.guarantees": { en: "Guarantees", zh: "服务保障" },
  "nav.markets": { en: "Markets", zh: "市场支持" },
  "nav.contact": { en: "Contact", zh: "联系我们" },
  "nav.startProject": { en: "Start Project", zh: "开始项目" },
  "nav.subtitle": { en: "Supply Chain Control", zh: "供应链控制" },

  /* ─── Hero ─── */
  "hero.badge": { en: "Global Supply Chain Control", zh: "全球供应链控制" },
  "hero.title1": { en: "Control Your", zh: "掌控你的" },
  "hero.title2": { en: "Supply Chain", zh: "供应链" },
  "hero.title3": { en: "From China.", zh: "从中国开始。" },
  "hero.subtitle": { en: "从中国开始，掌控你的供应链。", zh: "Control Your Supply Chain From China." },
  "hero.desc": { en: "Y&Z Global helps Korea, Japan and global importers manage sourcing, supplier verification, quotation, sampling, production, inspection, warehousing, shipping and after-sales coordination.", zh: "Y&Z Global 帮助韩国、日本及全球进口商管理中国采购、供应商筛选、报价、打样、生产、验货、仓储、物流和售后协调。" },
  "hero.desc2": { en: "Y&Z Global 帮助韩国、日本及全球进口商管理中国采购、供应商筛选、报价、打样、生产、验货、仓储、物流和售后协调。", zh: "Y&Z Global helps Korea, Japan and global importers manage sourcing, supplier verification, quotation, sampling, production, inspection, warehousing, shipping and after-sales coordination." },
  "hero.ctaStart": { en: "Start Your Project", zh: "开始你的项目" },
  "hero.ctaProcess": { en: "View Our Process", zh: "查看业务流程" },
  "hero.tag_24h": { en: "24H Fast Response", zh: "24小时快速响应" },
  "hero.tag_verified": { en: "Verified Supplier Support", zh: "供应商筛选支持" },
  "hero.tag_cert": { en: "KC / PSE Coordination", zh: "KC / PSE 认证协调" },
  "hero.status_received": { en: "Request Received", zh: "需求已收" },
  "hero.status_matched": { en: "Supplier Matched", zh: "供应商匹配" },
  "hero.status_quote": { en: "Quote Ready", zh: "报价就绪" },
  "hero.status_sample": { en: "Sample Tracking", zh: "样品跟进" },
  "hero.status_inspection": { en: "Inspection Support", zh: "验货支持" },
  "hero.status_shipping": { en: "Shipping Coordination", zh: "物流协调" },
  "hero.svg_korea": { en: "Korea Market", zh: "韩国市场" },
  "hero.svg_japan": { en: "Japan Market", zh: "日本市场" },
  "hero.svg_global": { en: "Global Importers", zh: "全球进口商" },
  "hero.svg_amazon": { en: "Amazon Sellers", zh: "亚马逊卖家" },
  "hero.svg_china": { en: "China", zh: "中国" },
  "hero.svg_hub": { en: "Supply Chain Hub", zh: "供应链枢纽" },

  /* ─── FastQuoteControlBar ─── */
  "fastTrack.label": { en: "Fast Track", zh: "快速通道" },
  "fastTrack.title": { en: "Fast Quote Control Bar", zh: "快速报价控制条" },
  "fastTrack.step1": { en: "Send Image", zh: "客户发图片" },
  "fastTrack.step2": { en: "Quote", zh: "24H内报价" },
  "fastTrack.step3": { en: "Sample", zh: "3-7天样品" },
  "fastTrack.step4": { en: "Confirm Order", zh: "确认订单" },
  "fastTrack.step5": { en: "Production", zh: "生产" },
  "fastTrack.step6": { en: "Inspection", zh: "验货" },
  "fastTrack.step7": { en: "Shipping", zh: "发货" },
  "fastTrack.step2value": { en: "24H", zh: "24H" },
  "fastTrack.step3value": { en: "3-7 Days", zh: "3-7天" },

  /* ─── ControlModule ─── */
  "control.label": { en: "Control Panel", zh: "控制面板" },
  "control.title": { en: "Supply Chain Control Modules", zh: "供应链控制模块" },
  "control.desc": { en: "We help importers manage the key stages that create risk, delay and cost.", zh: "我们帮助进口商管理容易产生风险、延误和成本失控的关键环节。" },
  "control.status_active": { en: "Active", zh: "活跃" },
  "control.status_managed": { en: "Managed", zh: "管控中" },
  "control.status_support": { en: "Support", zh: "支持" },

  /* ─── RiskPreview ─── */
  "risk.label": { en: "Risk Awareness", zh: "风险认知" },
  "risk.title": { en: "The Real Risks Importers Face", zh: "进口商真正担心的风险" },
  "risk.desc": { en: "Sourcing from China comes with real challenges. Understanding them is the first step to building a reliable supply chain.", zh: "中国采购面临真实挑战。了解它们是构建可靠供应链的第一步。" },
  "risk.cta": { en: "View Full Solutions", zh: "查看完整解决方案" },
  "risk.item1": { en: "Fake or unreliable suppliers", zh: "不靠谱供应商" },
  "risk.item2": { en: "Slow communication", zh: "沟通太慢" },
  "risk.item3": { en: "Unstable product quality", zh: "品质不稳定" },
  "risk.item4": { en: "Certification and logistics risk", zh: "认证与物流风险" },

  /* ─── MarketFocus ─── */
  "marketFocus.label": { en: "Market Focus", zh: "市场聚焦" },
  "marketFocus.title": { en: "Focused on Korea, Japan and Global Importers", zh: "专注韩国、日本及全球进口商" },

  /* ─── HomeCTA ─── */
  "cta.title": { en: "Start Your Supply Chain Project", zh: "开始你的供应链项目" },
  "cta.desc": { en: "Send us your product image, link or idea. We will help evaluate feasibility, suppliers, quotation, sampling and delivery.", zh: "发送产品图片、链接或想法，我们将帮助你评估可行性、供应商、报价、样品和交付方案。" },
  "cta.btn": { en: "Contact Y&Z Global", zh: "联系 Y&Z Global" },
  "cta.whatsapp": { en: "WhatsApp", zh: "WhatsApp" },
  "cta.wechat": { en: "WeChat", zh: "WeChat" },
  "cta.kakao": { en: "KakaoTalk", zh: "KakaoTalk" },
  "cta.email": { en: "Email", zh: "邮箱" },

  /* ─── PageShell ─── */
  "pageShell.page": { en: "Page", zh: "页面" },

  /* ─── PipelineProcess ─── */
  "pipeline.label": { en: "Pipeline", zh: "流程管线" },
  "pipeline.title": { en: "Business Process Pipeline", zh: "业务流程管线" },
  "pipeline.ctaTitle": { en: "Ready to move your project forward?", zh: "准备推进你的项目？" },
  "pipeline.ctaBtn": { en: "Contact Y&Z Global Today", zh: "立即联系 Y&Z Global" },

  /* ─── RiskDashboard ─── */
  "riskDashboard.title": { en: "Risk Dashboard", zh: "风险仪表盘" },
  "riskDashboard.managed": { en: "Managed", zh: "已管控" },
  "riskDashboard.item1": { en: "Supplier Risk", zh: "供应商风险" },
  "riskDashboard.item2": { en: "Communication Risk", zh: "沟通风险" },
  "riskDashboard.item3": { en: "Quality Risk", zh: "质量风险" },
  "riskDashboard.item4": { en: "MOQ Risk", zh: "MOQ 风险" },
  "riskDashboard.item5": { en: "Certification Risk", zh: "认证风险" },
  "riskDashboard.item6": { en: "Logistics Risk", zh: "物流风险" },
  "riskDashboard.item7": { en: "After-Sales Risk", zh: "售后风险" },

  /* ─── RiskSolutionItem ─── */
  "solution.painPoint": { en: "Pain Point", zh: "痛点" },
  "solution.ourSolution": { en: "Our Solution", zh: "我们的解决方案" },

  /* ─── ServiceControlPanel ─── */
  "service.status_active": { en: "Active", zh: "活跃" },
  "service.status_managed": { en: "Managed", zh: "管控中" },
  "service.status_support": { en: "Support", zh: "支持" },

  /* ─── ContactConsole ─── */
  "contact.formTitle": { en: "Project Intake Form", zh: "项目需求表" },
  "contact.formName": { en: "Name 姓名", zh: "Name 姓名" },
  "contact.formCompany": { en: "Company 公司", zh: "Company 公司" },
  "contact.formCountry": { en: "Country 国家", zh: "Country 国家" },
  "contact.formEmail": { en: "Email 邮箱", zh: "Email 邮箱" },
  "contact.formSocial": { en: "WhatsApp / WeChat / KakaoTalk", zh: "WhatsApp / WeChat / KakaoTalk" },
  "contact.formCategory": { en: "Product Category 产品类别", zh: "Product Category 产品类别" },
  "contact.formQuantity": { en: "Quantity 数量", zh: "Quantity 数量" },
  "contact.formImage": { en: "Product Image or Link 产品图片或链接", zh: "Product Image or Link 产品图片或链接" },
  "contact.formMarket": { en: "Target Market 目标市场", zh: "Target Market 目标市场" },
  "contact.formCert": { en: "Certification Requirement 认证要求", zh: "Certification Requirement 认证要求" },
  "contact.formMessage": { en: "Message 留言", zh: "Message 留言" },
  "contact.formPlaceholder": { en: "Describe your product or requirements...", zh: "描述你的产品或需求..." },
  "contact.formMethod": { en: "Preferred Contact Method 首选联系方式", zh: "Preferred Contact Method 首选联系方式" },
  "contact.submit": { en: "Submit Project Request 提交项目需求", zh: "Submit Project Request 提交项目需求" },
  "contact.quickTips": { en: "Fast Quotation Tips", zh: "快速报价提示" },
  "contact.quickTipsSub": { en: "To get a faster quotation, please send:", zh: "为了更快获取报价，请发送：" },
  "contact.tip1": { en: "Product image 产品图片", zh: "Product image 产品图片" },
  "contact.tip2": { en: "Product link 产品链接", zh: "Product link 产品链接" },
  "contact.tip3": { en: "Quantity 数量", zh: "Quantity 数量" },
  "contact.tip4": { en: "Target market 目标市场", zh: "Target market 目标市场" },
  "contact.tip5": { en: "Packaging requirements 包装要求", zh: "Packaging requirements 包装要求" },
  "contact.tip6": { en: "Certification requirements 认证要求", zh: "Certification requirements 认证要求" },
  "contact.channels": { en: "Contact Channels", zh: "联系方式" },
  "contact.afterSubmit": { en: "After You Submit", zh: "提交之后" },
  "contact.step1": { en: "Request Review", zh: "需求评估" },
  "contact.step2": { en: "Supplier Matching", zh: "供应商匹配" },
  "contact.step3": { en: "Quotation", zh: "报价" },
  "contact.step4": { en: "Sampling Plan", zh: "打样方案" },
  "contact.step5": { en: "Next Step Confirmation", zh: "确认下一步" },

  /* ─── MarketRouteCard ─── */
  "market.concerns": { en: "Main Concerns", zh: "主要关注" },
  "market.support": { en: "Y&Z Support", zh: "Y&Z 支持" },
  "market.certification": { en: "Certification:", zh: "认证：" },

  /* ─── TrustProtocol ─── */
  "trust.protocol": { en: "Protocol", zh: "协议" },

  /* ─── Footer ─── */
  "footer.tagline": { en: "Control Your Supply Chain From China.", zh: "从中国开始，掌控你的供应链。" },
  "footer.pages": { en: "Pages", zh: "页面" },
  "footer.services": { en: "Services", zh: "服务" },
  "footer.contact": { en: "Contact", zh: "联系方式" },
  "footer.email": { en: "contact@yzglobal.com", zh: "contact@yzglobal.com" },
  "footer.social": { en: "WhatsApp / WeChat / KakaoTalk", zh: "WhatsApp / WeChat / KakaoTalk" },
  "footer.startProject": { en: "Start Project", zh: "开始项目" },
  "footer.rights": { en: "© Y&Z Global. All rights reserved.", zh: "© Y&Z Global. 保留所有权利。" },
  "footer.subtitle": { en: "Global Supply Chain Control Partner", zh: "全球供应链控制合作伙伴" },
  "footer.linkProcess": { en: "Process", zh: "业务流程" },
  "footer.linkSolutions": { en: "Solutions", zh: "解决方案" },
  "footer.linkServices": { en: "Services", zh: "服务项目" },
  "footer.linkMarkets": { en: "Markets", zh: "市场支持" },
  "footer.svcSourcing": { en: "Sourcing Control", zh: "采购控制" },
  "footer.svcQuality": { en: "Quality Control", zh: "质量控制" },
  "footer.svcWarehouse": { en: "Warehouse Control", zh: "仓储控制" },
  "footer.svcLogistics": { en: "Logistics Control", zh: "物流控制" },
  "footer.svcCompliance": { en: "Compliance Support", zh: "合规支持" },

  /* ─── Pages ─── */
  "pages.services.title": { en: "Supply Chain Services", zh: "供应链服务" },
  "pages.services.subtitle": { en: "Control every key stage from sourcing to delivery. · 控制从采购到交付的每一个关键环节。", zh: "Control every key stage from sourcing to delivery. · 控制从采购到交付的每一个关键环节。" },
  "pages.process.title": { en: "Business Process Pipeline", zh: "业务流程管线" },
  "pages.process.subtitle": { en: "A clear pipeline from product request to delivery and long-term support. · 从产品需求到交付和长期合作的清晰流程管线。", zh: "A clear pipeline from product request to delivery and long-term support. · 从产品需求到交付和长期合作的清晰流程管线。" },
  "pages.solutions.title": { en: "Risk Control Solutions", zh: "风险控制解决方案" },
  "pages.solutions.subtitle": { en: "We solve the problems that create delay, cost and uncertainty in China sourcing. · 我们解决中国采购中造成延误、成本增加和不确定性的真实问题。", zh: "We solve the problems that create delay, cost and uncertainty in China sourcing. · 我们解决中国采购中造成延误、成本增加和不确定性的真实问题。" },
  "pages.guarantees.title": { en: "Trust & Support Protocol", zh: "信任与支持协议" },
  "pages.guarantees.subtitle": { en: "We do not promise impossible perfection. We provide real support, clear communication and reliable coordination. · 我们不承诺不现实的 100% 完美，而是提供真实可执行的支持、清晰沟通和可靠协调。", zh: "We do not promise impossible perfection. We provide real support, clear communication and reliable coordination. · 我们不承诺不现实的 100% 完美，而是提供真实可执行的支持、清晰沟通和可靠协调。" },
  "pages.markets.title": { en: "Global Market Routes", zh: "全球市场路线" },
  "pages.markets.subtitle": { en: "Focused supply chain support for Korea, Japan and global importers. · 专注支持韩国、日本及全球进口商。", zh: "Focused supply chain support for Korea, Japan and global importers. · 专注支持韩国、日本及全球进口商。" },
  "pages.contact.title": { en: "Project Intake Console", zh: "项目需求控制台" },
  "pages.contact.subtitle": { en: "Send us your product image, link or idea. · 发送产品图片、链接或想法，我们将帮助你评估可行性、供应商、报价、样品和交付方案。", zh: "Send us your product image, link or idea. · 发送产品图片、链接或想法，我们将帮助你评估可行性、供应商、报价、样品和交付方案。" },
};
