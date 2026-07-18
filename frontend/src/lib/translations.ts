export type Lang = 'en' | 'zh'

const en = {
  nav: {
    about: 'About',
    services: 'Services',
    contact: 'Contact',
    cta: 'Get In Touch',
    brandTagline: 'Tax & Wealth Management',
  },

  hero: {
    eyebrow: 'Trusted Financial Professionals',
    titleTop: 'LGP Tax & Wealth',
    titleAccent: 'Management',
    tagline:
      'Trusted financial guidance for individuals and businesses — tax planning, wealth management, and strategic advisory under one roof.',
    ctaServices: 'Our Services',
    ctaContact: 'Get In Touch',
    stats: [
      { value: '8+', label: 'Years of Experience' },
      { value: '4', label: 'Certifications Held' },
      { value: 'Bilingual', label: 'English & Mandarin' },
    ],
  },

  whoWeAre: {
    eyebrow: 'Our Story',
    heading: 'Who We Are',
    paragraphs: [
      'LGP Tax & Wealth Management is led by Louisa G. Peng, CFP®, CMA, EA — an accomplished Senior Tax Accountant with cross-border experience spanning New York and Shanghai. Louisa specializes in complex tax compliance and advisory for individuals, businesses, and high-net-worth clients.',
      'Her expertise spans the full spectrum of U.S. federal tax returns — including Forms 1040/1040NR, 1120/1120S, 1065, and advanced gift and estate tax filings (Forms 709 and 706) — paired with a strong background in corporate accounting and payroll operations.',
      'Bilingual in English and Mandarin Chinese, Louisa brings a unique perspective to serving a diverse clientele. She is also an active CPA candidate, committed to the highest standards of professional excellence.',
    ],
    badges: ['Personalized Service', 'Transparent Fees', 'Fiduciary Standard'],
    stats: [
      { value: '8+', label: 'Years in Tax & Accounting' },
      { value: '4', label: 'Professional Certifications' },
      { value: '2', label: 'Languages Served' },
      { value: 'NYC', label: 'Metropolitan Area' },
    ],
  },

  certifications: {
    eyebrow: 'Credentials & Qualifications',
    heading: 'Professional Certifications',
    subheading:
      'Our credentials represent years of rigorous study, examination, and a continued commitment to the highest professional and ethical standards.',
    verify: 'Verify credential →',
    items: [
      {
        name: 'Certified Financial Planner',
        issuer: 'CFP Board',
        description:
          'Comprehensive financial planning credential covering investments, taxes, retirement, and estate planning strategies for individuals and families.',
      },
      {
        name: 'Financial Planning Certificate',
        issuer: 'CFP Board',
        description:
          'Certificate program covering the core competencies of financial planning, including investment, tax, retirement, and estate planning strategies.',
      },
      {
        name: 'Certified Management Accountant',
        issuer: 'Institute of Management Accountants (IMA)',
        description:
          'Advanced credential in financial management and strategy, covering corporate accounting, financial analysis, and decision-making.',
      },
      {
        name: 'Enrolled Agent',
        issuer: 'Internal Revenue Service (IRS)',
        description:
          'The highest credential awarded by the IRS, granting unlimited practice rights to represent taxpayers before the IRS nationwide.',
      },
    ],
  },

  experience: {
    eyebrow: 'Professional Background',
    heading: 'Experience & Expertise',
    subheading:
      'A career built on excellence, integrity, and a relentless commitment to client outcomes.',
    timeline: [
      {
        period: '2023 – Present',
        role: 'Senior Tax Accountant',
        organization: 'Barry M. Strauss Associates, Ltd — New York City',
        description:
          'Leads preparation and review of complex U.S. federal returns across multiple entity types — Forms 1040/1040NR, 1120/1120S/1120F, 1065, 709, and 706 — for individuals, businesses, and high-net-worth clients.',
      },
      {
        period: '2022 – 2023',
        role: 'Tax Accountant',
        organization: 'Freedman & Co., CPA, PC — New York City',
        description:
          'Prepared and reviewed multi-entity federal and state tax returns. Deepened expertise in complex individual and business filings, expanding knowledge of trust and estate taxation in a full-service CPA practice.',
      },
      {
        period: '2021 – 2022',
        role: 'Staff Tax Accountant',
        organization: 'AVASK Accounting & Business Consultants',
        description:
          'Prepared partnership, corporate, individual, and fiduciary tax returns, including federal and state income tax, sales tax, use tax, and payroll tax. Conducted tax research, assisted with IRS/state audits, and responded to client tax notices.',
      },
      {
        period: '2017 – 2021',
        role: 'Accountant',
        organization: 'JBAOXIN Health & Co Inc — Greater New York City Area',
        description:
          'Generated financial statements using QuickBooks, ensured GAAP compliance, and assisted external CPAs with tax return preparation. Responsible for revenue recognition, accrual accounting, and full-cycle bookkeeping.',
      },
    ],
  },

  servicesPage: {
    eyebrow: 'What We Offer',
    heading: 'Our Services',
    subheading:
      'Comprehensive financial solutions designed to protect, grow, and transfer your wealth across every stage of life.',
    learnMore: 'Learn More',
    ctaHeading: 'Not Sure Where to Start?',
    ctaText:
      "Schedule a complimentary consultation and we'll help you identify which services will have the greatest impact on your financial future.",
    ctaButton: 'Schedule a Consultation',
    items: [
      {
        title: 'Tax Planning',
        description:
          'Proactive, year-round tax strategies designed to legally minimize your tax burden — for individuals, families, and businesses at every income level.',
      },
      {
        title: 'Tax Preparation',
        description:
          'Accurate, timely preparation of federal and state returns for individuals, corporations, partnerships, trusts, and estates. No surprises at filing time.',
      },
      {
        title: 'Wealth Management',
        description:
          'Comprehensive portfolio oversight aligned with your risk tolerance and long-term goals — integrating investments, taxes, and estate considerations.',
      },
      {
        title: 'Retirement Planning',
        description:
          'Strategic planning to help you retire on your terms. We optimize Social Security timing, IRA strategies, and income distribution to maximize retirement security.',
      },
      {
        title: 'Investment Advisory',
        description:
          'Evidence-based, fiduciary investment guidance that prioritizes your financial interests. Asset allocation tailored to your time horizon and objectives.',
      },
      {
        title: 'Estate Planning',
        description:
          'Preserve and transfer your wealth according to your wishes. We coordinate wills, trusts, beneficiary designations, and gifting strategies to protect your legacy.',
      },
      {
        title: 'Business Tax Services',
        description:
          'Entity selection, payroll tax compliance, quarterly estimated payments, and exit-planning strategies for business owners and entrepreneurs.',
      },
      {
        title: 'Financial Planning',
        description:
          'A holistic financial roadmap that brings together every dimension of your financial life — cash flow, insurance, education funding, and long-term wealth building.',
      },
    ],
  },

  contactPage: {
    eyebrow: 'Reach Out',
    heading: 'Contact Us',
    subheading:
      "Ready to take control of your financial future? Send us a message and we'll be in touch within one business day.",
    infoHeading: 'Get In Touch',
    infoText:
      'We welcome new clients and inquiries. Reach out by form, phone, or email — we look forward to hearing from you.',
    labels: { email: 'Email', phone: 'Phone', office: 'Office', hours: 'Hours' },
    hoursValue: 'Mon – Fri: 9am – 5pm',
    disclaimer:
      'All consultations are confidential. No obligations. We serve clients across multiple states — virtual meetings available.',
  },

  contactForm: {
    heading: 'Send Us a Message',
    subheading: 'All fields are required. We typically respond within one business day.',
    nameLabel: 'Full Name',
    namePlaceholder: 'Jane Smith',
    emailLabel: 'Email Address',
    emailPlaceholder: 'jane@example.com',
    messageLabel: 'Message',
    messagePlaceholder: 'Tell us how we can help you...',
    errorName: 'Please enter your full name (at least 2 characters).',
    errorEmail: 'Please enter a valid email address.',
    errorMessage: 'Your message must be at least 10 characters.',
    serverErrorTitle: 'Something went wrong',
    serverErrorSuffix: '— please try again or email us directly.',
    dismissError: 'Dismiss error',
    submit: 'Send Message',
    submitting: 'Sending…',
    successTitlePrefix: 'Thank you, ',
    successBody1: 'Your message has been received. A member of our team will be in touch within ',
    successHighlight: '1–2 business days',
    successBody2: '.',
    reset: 'Send Another Message',
  },

  footer: {
    brandTagline: 'Tax & Wealth Management',
    description:
      'Professional financial guidance you can trust. Helping individuals and businesses achieve lasting financial clarity and security.',
    quickLinksHeading: 'Quick Links',
    quickLinks: ['About Us', 'Our Services', 'Contact'],
    servicesHeading: 'Services',
    services: [
      'Tax Planning & Preparation',
      'Wealth Management',
      'Retirement Planning',
      'Estate Planning',
      'Business Tax Services',
    ],
    contactHeading: 'Contact Us',
    copyright: 'LGP Tax & Wealth Management. All rights reserved.',
    disclaimer: 'Securities and investment advisory services are provided by registered professionals.',
  },
}

export type Dictionary = typeof en

const zh: Dictionary = {
  nav: {
    about: '关于我们',
    services: '服务项目',
    contact: '联系我们',
    cta: '预约咨询',
    brandTagline: '税务与财富管理',
  },

  hero: {
    eyebrow: '值得信赖的财务专家',
    titleTop: 'LGP',
    titleAccent: '税务与财富管理',
    tagline:
      '为个人与企业提供值得信赖的财务指导——税务规划、财富管理与战略咨询，一站式服务。',
    ctaServices: '服务项目',
    ctaContact: '联系我们',
    stats: [
      { value: '8+', label: '年行业经验' },
      { value: '4', label: '项专业认证' },
      { value: '双语', label: '中英文服务' },
    ],
  },

  whoWeAre: {
    eyebrow: '我们的故事',
    heading: '关于我们',
    paragraphs: [
      'LGP 税务与财富管理由 Louisa G. Peng（CFP®、CMA、EA）主理——她是一位经验丰富的高级税务会计师，拥有横跨纽约与上海的跨境执业经验，专注于为个人、企业及高净值客户提供复杂的税务合规与咨询服务。',
      '她的专业领域涵盖美国联邦税表的全部范围——包括 1040/1040NR、1120/1120S、1065 表格，以及高级赠与税和遗产税申报（709 和 706 表格）——并具备扎实的企业会计与薪资运营背景。',
      'Louisa 精通中英双语，为多元化的客户群体带来独特的服务视角。她同时是一名积极备考的 CPA 候选人，始终致力于最高标准的专业卓越。',
    ],
    badges: ['个性化服务', '费用透明', '受托人标准'],
    stats: [
      { value: '8+', label: '税务与会计年资' },
      { value: '4', label: '项专业认证' },
      { value: '2', label: '种服务语言' },
      { value: '纽约', label: '大都会地区' },
    ],
  },

  certifications: {
    eyebrow: '资质与认证',
    heading: '专业认证',
    subheading: '我们的资质代表着多年的严格学习与考核，以及对最高专业与道德标准的持续承诺。',
    verify: '验证资质 →',
    items: [
      {
        name: '注册理财规划师',
        issuer: 'CFP 委员会',
        description:
          '涵盖投资、税务、退休与遗产规划策略的综合理财规划权威认证，服务于个人与家庭。',
      },
      {
        name: '理财规划证书',
        issuer: 'CFP 委员会',
        description: '涵盖理财规划核心能力的证书课程，包括投资、税务、退休及遗产规划策略。',
      },
      {
        name: '注册管理会计师',
        issuer: '美国管理会计师协会（IMA）',
        description: '财务管理与战略领域的高级认证，涵盖企业会计、财务分析与经营决策。',
      },
      {
        name: '注册税务师',
        issuer: '美国国税局（IRS）',
        description:
          'IRS 授予的最高资质，持有人拥有在全美范围内代表纳税人与 IRS 交涉的无限执业权。',
      },
    ],
  },

  experience: {
    eyebrow: '职业背景',
    heading: '经验与专长',
    subheading: '以卓越、诚信和对客户成果的不懈追求铸就的职业生涯。',
    timeline: [
      {
        period: '2023 – 至今',
        role: '高级税务会计师',
        organization: 'Barry M. Strauss Associates, Ltd — 纽约市',
        description:
          '主导编制和审核多种实体类型的复杂美国联邦税表——包括 1040/1040NR、1120/1120S/1120F、1065、709 及 706 表格——服务于个人、企业及高净值客户。',
      },
      {
        period: '2022 – 2023',
        role: '税务会计师',
        organization: 'Freedman & Co., CPA, PC — 纽约市',
        description:
          '编制并审核多实体的联邦及州税表。在全方位服务的 CPA 事务所中深化了复杂个人及企业申报的专业能力，拓展了信托与遗产税务知识。',
      },
      {
        period: '2021 – 2022',
        role: '税务会计师',
        organization: 'AVASK Accounting & Business Consultants',
        description:
          '编制合伙企业、公司、个人及信托税表，涵盖联邦和州所得税、销售税、使用税及薪资税。开展税务研究，协助 IRS 及州级审计，并处理客户税务通知。',
      },
      {
        period: '2017 – 2021',
        role: '会计师',
        organization: 'JBAOXIN Health & Co Inc — 大纽约地区',
        description:
          '使用 QuickBooks 编制财务报表，确保符合 GAAP 准则，并协助外部 CPA 编制税表。负责收入确认、权责发生制会计及全周期簿记。',
      },
    ],
  },

  servicesPage: {
    eyebrow: '我们的服务',
    heading: '服务项目',
    subheading: '全方位的财务解决方案，助您在人生每个阶段保护、增值并传承财富。',
    learnMore: '了解更多',
    ctaHeading: '不确定从何开始？',
    ctaText: '预约一次免费咨询，我们将帮助您确定哪些服务能为您的财务未来带来最大价值。',
    ctaButton: '预约咨询',
    items: [
      {
        title: '税务规划',
        description:
          '积极主动的全年税务策略，合法地最大限度降低您的税务负担——适用于各收入水平的个人、家庭与企业。',
      },
      {
        title: '税务申报',
        description:
          '准确、及时地编制个人、公司、合伙企业、信托及遗产的联邦和州税表。申报无忧，杜绝意外。',
      },
      {
        title: '财富管理',
        description:
          '与您的风险承受能力和长期目标相一致的全面投资组合管理——整合投资、税务与遗产考量。',
      },
      {
        title: '退休规划',
        description:
          '战略性规划，助您按自己的方式退休。我们优化社保领取时机、IRA 策略及收入分配，最大化您的退休保障。',
      },
      {
        title: '投资咨询',
        description:
          '以实证为基础、恪守受托人标准的投资指导，始终以您的财务利益为先。资产配置根据您的时间跨度与目标量身定制。',
      },
      {
        title: '遗产规划',
        description:
          '按照您的意愿保护并传承财富。我们统筹遗嘱、信托、受益人指定及赠与策略，守护您的家族传承。',
      },
      {
        title: '企业税务服务',
        description:
          '为企业主和创业者提供实体选择、薪资税合规、季度预估税及退出规划策略。',
      },
      {
        title: '财务规划',
        description:
          '一份涵盖您财务生活方方面面的整体路线图——现金流、保险、教育基金与长期财富积累。',
      },
    ],
  },

  contactPage: {
    eyebrow: '联系方式',
    heading: '联系我们',
    subheading: '准备好掌控您的财务未来了吗？给我们留言，我们将在一个工作日内回复。',
    infoHeading: '与我们联系',
    infoText: '我们欢迎新客户与各类咨询。您可以通过表单、电话或电子邮件联系我们——期待您的来信。',
    labels: { email: '电子邮箱', phone: '电话', office: '办公地址', hours: '营业时间' },
    hoursValue: '周一至周五 9:00 – 17:00',
    disclaimer: '所有咨询均严格保密，无任何附加义务。我们服务多个州的客户——支持线上会议。',
  },

  contactForm: {
    heading: '给我们留言',
    subheading: '所有字段均为必填。我们通常在一个工作日内回复。',
    nameLabel: '姓名',
    namePlaceholder: '张三',
    emailLabel: '电子邮箱',
    emailPlaceholder: 'zhangsan@example.com',
    messageLabel: '留言内容',
    messagePlaceholder: '请告诉我们如何为您服务…',
    errorName: '请输入您的姓名（至少 2 个字符）。',
    errorEmail: '请输入有效的电子邮箱地址。',
    errorMessage: '留言内容至少需要 10 个字符。',
    serverErrorTitle: '出错了',
    serverErrorSuffix: '——请重试，或直接给我们发送电子邮件。',
    dismissError: '关闭错误提示',
    submit: '发送留言',
    submitting: '发送中…',
    successTitlePrefix: '谢谢您，',
    successBody1: '您的留言已收到。我们的团队成员将在 ',
    successHighlight: '1–2 个工作日',
    successBody2: ' 内与您联系。',
    reset: '再发一条留言',
  },

  footer: {
    brandTagline: '税务与财富管理',
    description: '值得信赖的专业财务指导。帮助个人与企业实现持久的财务清晰与安全。',
    quickLinksHeading: '快速链接',
    quickLinks: ['关于我们', '服务项目', '联系我们'],
    servicesHeading: '服务项目',
    services: ['税务规划与申报', '财富管理', '退休规划', '遗产规划', '企业税务服务'],
    contactHeading: '联系我们',
    copyright: 'LGP 税务与财富管理。保留所有权利。',
    disclaimer: '证券及投资咨询服务由注册专业人士提供。',
  },
}

export const translations: Record<Lang, Dictionary> = { en, zh }
