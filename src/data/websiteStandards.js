export const colorGroups = [
  { label: '主背景', values: ['#FFFFFF'], use: '页面与常规内容区' },
  { label: '分组浅灰', values: ['#F5F6F8', '#F8F9FA'], use: '首页 Hero、方案区、FAQ 与表头' },
  { label: '深色反转底', values: ['#040812', '#0D111A'], use: '传统首屏、Journey 与深色机会区' },
  { label: '浅底标题', values: ['#111936'], use: 'H1–H4 与核心文案' },
  { label: '浅底说明', values: ['#64748B'], use: '正文说明、副标题与辅助文字' },
  { label: '深底文字', values: ['#F1F5F9', '#94A3B8'], use: '深底标题与次要说明' },
  { label: '行动蓝', values: ['#1D4ED8', '#333BFA'], use: 'CTA、链接、勾选与高亮' },
  { label: '标签与边框', values: ['#DBEAFE', '#DCE2F2'], use: '角色标签、胶囊描边与卡片边框' }
]

export const typeStyles = [
  {
    token: 'home-v2-heading-1', sample: '首页', label: '新版首页首屏',
    kind: 'hero', weight: 800,
    mobile: { size: 42, height: '1.1', wideSize: 64, wideBreakpoint: 'sm' },
    desktop: { size: 84, height: '1.1', heightRange: '1.05–1.1' }
  },
  {
    token: 'website-heading-1', sample: '页面标题', label: '功能页与方案页主标题',
    kind: 'heading', weight: 700,
    mobile: { size: 36, height: '44px' }, desktop: { size: 48, height: '58px' }
  },
  {
    token: 'website-heading-2', sample: '区块标题',
    kind: 'heading', weight: 700,
    mobile: { size: 28, height: '36px' }, desktop: { size: 40, height: '48px' }
  },
  {
    token: 'website-heading-3', sample: '卡片标题',
    kind: 'heading', weight: 700,
    mobile: { size: 22, height: '30px' }, desktop: { size: 28, height: '36px' }
  },
  {
    token: 'website-body', sample: '正文与区块说明',
    kind: 'small', weight: 400,
    mobile: { size: 16, height: '28px' }, desktop: { size: 16, height: '28px' }
  },
  {
    token: 'website-eyebrow', sample: '眉题与标签',
    kind: 'small', weight: 600,
    mobile: { size: 14 }, desktop: { size: 14 }
  }
]

export const containerWidths = [
  { label: '正文', width: 1200 },
  { label: 'Hero 工作台', width: 1300 },
  { label: '页脚', width: 1500 },
  { label: '首页品牌墙', width: 1700 }
]

export const sectionSpacing = [
  { id: 'desktop', label: '桌面', horizontal: '32–80px', vertical: '96–128px' },
  { id: 'mobile', label: '手机', horizontal: '20–24px', vertical: '64–80px' }
]

export const cornerRadii = [
  { label: '主按钮', radius: 12 },
  { label: '反白 CTA', radius: 16 },
  { label: '内容卡片', radius: 28, min: 16 },
  { label: '末段横幅', radius: 30 },
  { label: '传统大卡', radius: 48, min: 24 }
]

export const componentGroups = [
  { id: 'shell', label: '全局与首屏' },
  { id: 'content', label: '内容展示' },
  { id: 'conversion', label: '信任与转化' }
]

export const websiteComponents = [
  {
    name: '顶部导航',
    code: 'Navbar + HeaderTips',
    group: 'shell',
    use: '全站导航、活动入口与语言切换',
    detail: '活动倒计时可放在主导航上方。主导航包含品牌与合作标识、产品与解决方案菜单、资源、价格、登录、试用、预约演示与语言切换。随首屏选择浅色或深色主题，滚动超过 12px 转实色并保持吸顶。'
  },
  {
    name: '全局页脚',
    code: 'Footer',
    group: 'shell',
    use: '全站链接、社交媒体与合规信息',
    detail: '桌面端五列覆盖集成、热门功能、对比、资源和公司，手机端收成 1–2 列。下方展示社媒、认证与合作伙伴、联系邮箱、版权及备案信息。'
  },
  {
    name: '区块导语与眉题',
    code: 'SectionIntro + Eyebrow',
    group: 'shell',
    use: '新建功能页与解决方案页导语',
    detail: '眉题、标题和说明支持居中或左对齐，空眉题与空说明自动隐藏。Eyebrow 可用纯文字 label 或浅底描边 pill，深底可带呼吸蓝点。用 headingAs 控制标题语义，用 titleLevel 控制视觉档位。'
  },
  {
    name: '文字链接',
    code: 'TextLink',
    group: 'shell',
    use: '查看更多、次要跳转',
    detail: '品牌蓝配右箭头、尖角或右上箭头。悬停时箭头移动 3px，系统开启减少动态效果时保持静态。'
  },
  {
    name: '新版首页居中首屏',
    code: 'HomeV2 Hero',
    group: 'shell',
    use: '品牌门户或以产品工作台演示为主的页面',
    detail: '浅灰网格背景、居中眉题和主标题、双 CTA、信任背书与下方的宽工作台演示。',
    demoKey: 'LayoutS07CenteredHero'
  },
  {
    name: '传统深色分栏首屏',
    code: 'features/HeroSection',
    group: 'shell',
    use: '历史功能详情页或深色专题首屏',
    detail: '蓝黑渐变与底部蓝色光晕。桌面端左侧放眉题、主标题、说明与胶囊 CTA，右侧放产品图。手机端把文案排在产品图上方。',
    demoKey: 'LayoutS01HeroSplit'
  },
  {
    name: '合作品牌墙',
    code: 'BrandWall',
    group: 'content',
    use: '集中展示合作品牌 Logo',
    detail: '双行展示，中文站默认每行 18 个，国际站每行 10 个。Logo 默认灰度并以 70% 不透明度显示，悬停恢复原彩。开启自动滚动时两行反向移动，提供暂停控制并适配减少动态效果。'
  },
  {
    name: '四阶段能力长卡',
    code: 'Journey + LegacyJourneyCard',
    group: 'content',
    use: '长篇展示获客、接待转化、团队协同和持续增长',
    detail: '黑底区块配四阶段进度导航，滚动后顶部显示吸顶进度。28px 深色渐变卡片交错排列，承载能力标签、数据指标和产品图。',
    demoKey: 'LayoutS10StepFlow'
  },
  {
    name: '全渠道图标墙',
    code: 'ChannelsSection',
    group: 'content',
    use: '集中展示社媒和独立站接入渠道',
    detail: '白色圆形图标 72 × 72px，悬停上移 4px 并加强蓝色光影。图标进入对应集成页，未发布渠道自动隐藏，底部可查看全部渠道。',
    demoKey: 'LayoutS04ChannelGrid'
  },
  {
    name: '解决方案切换卡片',
    code: 'SolutionsSection + SolutionCard',
    group: 'content',
    use: '按团队角色或行业场景导览',
    detail: '浅灰区块用胶囊切换器选择分类。角色视图桌面四列，5∶3 封面圆角 18px，悬停放大 1.03 倍。行业视图桌面三列，卡片支持悬停浅蓝态与业务指标。',
    demoKey: 'LayoutS13SceneTabs'
  },
  {
    name: '交替图文卡',
    code: 'FeatureSection + FeatureCard',
    group: 'content',
    use: '解释功能详情中的 3–5 项子功能',
    detail: '浅灰卡片配轻边框，圆角从手机 24px 到桌面 48px。桌面图文各占一半，交错排列，文字区内边距 48px。',
    demoKey: 'LayoutS03AltRows'
  },
  {
    name: '三列机会卡',
    code: 'OpportunitySection + OpportunityCard + IconBadge',
    group: 'content',
    use: '展示服务保障、能力优势或方案入口',
    detail: '左对齐标题下方排列三列卡片，支持浅色与深色主题。徽章外框 64px、内框 48px，浅色用品牌蓝，深色用青绿 #14ECC5，可配文字链接。',
    demoKey: 'LayoutS02ThreeCards'
  },
  {
    name: '定价与功能对比',
    code: 'Pricing + Table',
    group: 'conversion',
    use: '比较订阅周期、方案及功能权益',
    detail: '付费周期与币种选择搭配 Free、Pro、Max、Custom 四列定价卡，可调成员和社媒账号数量。表头为 #F8F9FA，包含项使用品牌蓝勾选。',
    demoKey: 'LayoutS12PricingCards'
  },
  {
    name: '安全认证与客户评价',
    code: 'SecuritySection + CarouselArrowButton',
    group: 'conversion',
    use: '用安全资质和真实客户评价建立信任',
    detail: '6 枚 110 × 110px 徽标悬停恢复彩色。桌面评价格每页 3 × 2 条，采用 #F59E0B 星级、评价来源和客户信息。分页箭头为 40 × 40px 圆形按钮。',
    demoKey: 'LayoutS11Testimonials'
  },
  {
    name: '常见问题手风琴',
    code: 'FaqSection',
    group: 'conversion',
    use: '解答计费、接入条件或售后问题',
    detail: '桌面左侧标题与导语最大宽 480px，右侧是问题列表。展开态为 #F8F9FA 浅灰，圆角 24px，答案旁有 2px 蓝线，右侧加号旋转 45°。'
  },
  {
    name: '试用与演示按钮组',
    code: 'CtaGroup + LandingHeroCtaGroup',
    group: 'conversion',
    use: '引导免费试用和预约演示',
    detail: '新版 detail 使用实心蓝主按钮和灰色描边次按钮，至少 54px 高、12px 圆角。finalCta 使用白底蓝字与半透明白色次按钮，高 60–68px、圆角 16px。Legacy 使用 48px 高的白描边与蓝色胶囊按钮。沿用现有注册和预约演示回调。'
  },
  {
    name: '末段转化横幅',
    code: 'FinalCtaSection',
    group: 'conversion',
    use: '在正文末尾承接试用与演示',
    detail: '最大宽 1200px，30px 圆角，采用 #111D3C → #1E3C97 → #2458DB 渐变、56px 网格与柔光。居中排布眉题、页面提供的主标题、反白双 CTA 和卖点，空说明自动隐藏。',
    demoKey: 'LayoutS06BottomCta'
  }
]
