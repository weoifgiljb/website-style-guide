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

export const componentRuleGroups = [
  {
    title: '全局与基础',
    rules: [
      { name: '顶部导航', code: 'Navbar + HeaderTips', detail: '随首屏切换浅色或深色。滚动超过 12px 后转实色。手机端从 md 以下使用菜单抽屉，语言切换放在抽屉顶部。' },
      { name: '全局页脚', code: 'Footer', detail: '桌面 5 列，手机 1–2 列。社媒、资质与备案信息置于导航下方。' },
      { name: '区块导语与眉题', code: 'SectionIntro + Eyebrow', detail: 'headingAs 控制标题语义，titleLevel 控制字号。眉题可用 label 或 pill，空眉题与空说明不占位。' },
      { name: '文字链接', code: 'TextLink', detail: '品牌蓝配箭头，悬停位移 3px。开启减少动态效果时保持静态。' },
      { name: '试用与演示按钮', code: 'CtaGroup + LandingHeroCtaGroup', detail: '新版至少 54px 高，长文案可撑高。反白组 60–68px，Legacy 胶囊 48px。沿用注册及预约演示回调。' }
    ]
  },
  {
    title: '内容与转化',
    rules: [
      { name: '合作品牌墙', code: 'BrandWall', detail: '双行 Logo，中文站每行 18 个，国际站 10 个。自动滚动时可暂停，并适配减少动态效果。', example: 'M-13' },
      { name: '四阶段能力长卡', code: 'Journey + LegacyJourneyCard', detail: '四阶段进度导航滚动后吸顶，深色渐变图文卡圆角 28px。', example: 'M-10' },
      { name: '全渠道图标墙', code: 'ChannelsSection', detail: '图标 72 × 72px，悬停上移 4px。未发布渠道自动隐藏。', example: 'S-04' },
      { name: '解决方案卡片', code: 'SolutionsSection + SolutionCard', detail: '桌面角色 4 列、行业 3 列。角色封面 5∶3，圆角 18px。', example: 'S-13' },
      { name: '交替图文卡', code: 'FeatureSection + FeatureCard', detail: '传统大卡在桌面图文各半，文字区内边距 48px。', example: 'S-03' },
      { name: '机会卡徽章', code: 'OpportunitySection + IconBadge', detail: '徽章外框 64px、内框 48px。浅色用品牌蓝，深色用青绿 #14ECC5。', example: 'S-02' },
      { name: '定价与对比', code: 'Pricing + Table', detail: '官网用 Free、Pro、Max、Custom 四档，可调成员数和社媒账号数。', example: 'S-12' },
      { name: '认证与评价', code: 'SecuritySection + CarouselArrowButton', detail: '认证徽标 110px，评价桌面每页 3 × 2 条，分页箭头 40px。', example: 'S-11' },
      { name: '常见问题', code: 'FaqSection', detail: '桌面导语最大宽 480px。展开态圆角 24px，答案旁为 2px 蓝线。', example: 'S-14' },
      { name: '末段转化横幅', code: 'FinalCtaSection', detail: '深蓝渐变叠 56px 网格。主标题由页面提供，空说明自动隐藏。', example: 'S-06' }
    ]
  }
]
