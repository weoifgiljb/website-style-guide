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
  { id: 'feature-card', label: '正文', width: 1200 },
  { id: 'hero-content', label: 'Hero 内容', width: 1300 },
  { id: 'footer', label: '页脚', width: 1500 },
  { id: 'brand-wall', label: '品牌墙', width: 1700 }
]

export const sectionSpacing = [
  {
    label: '桌面', photo: 'brand-wall', width: 1440, height: 444,
    sidePadding: 32, topPadding: 96, horizontal: '32–80px', vertical: '96–128px'
  },
  {
    label: '手机', photo: 'brand-wall-mobile', width: 390, height: 389,
    sidePadding: 20, topPadding: 64, horizontal: '20–24px', vertical: '64–80px'
  }
]

export const cornerRadii = [
  { kind: 'primary', label: '主按钮', values: [12] },
  { kind: 'inverse', label: '反白 CTA', values: [16] },
  { kind: 'content', label: '内容卡片', values: [16, 28] },
  { kind: 'banner', label: '末段横幅', values: [30] },
  { kind: 'legacy', label: '传统大卡', values: [24, 48] }
]

export const componentImageGroups = [
  {
    title: '全局与基础',
    images: [
      { name: '顶部导航', photo: 'navbar', alt: '官网顶部导航、入口按钮与语言切换', specs: ['滚动 12px 转实色'] },
      { name: '全局页脚', photo: 'footer', alt: '官网五列导航页脚', specs: ['桌面 5 列', '手机 1–2 列'] }
    ]
  },
  {
    title: '内容与转化',
    images: [
      { name: '合作品牌墙', photo: 'brand-wall', alt: '双行横排的客户品牌标志', specs: ['中文 18 个／行', '国际 10 个／行'], example: 'M-13' },
      { name: '四阶段能力长卡', photo: 'journey', alt: '深色能力卡，左侧文案和指标，右侧产品界面图', specs: ['吸顶进度'], example: 'M-10', dark: true },
      { name: '全渠道图标墙', photo: 'channels', alt: '支持渠道的圆形图标和查看更多入口', specs: ['图标 72px', '悬停上移 4px'], example: 'S-04' },
      { name: '解决方案卡片', photo: 'solutions', alt: '官网解决方案角色切换与四列卡片', specs: ['角色 4 列', '行业 3 列'], example: 'S-13' },
      { name: '交替图文卡', photo: 'feature-card', alt: '全渠道功能页的图文大卡', specs: ['图文各半', '文字区内边距 48px'], example: 'S-03' },
      { name: '机会卡徽章', photo: 'opportunities', alt: '三列机会卡上的双层图标徽章', specs: ['外框 64px', '内框 48px'], example: 'S-02', dark: true },
      { name: '定价卡', photo: 'pricing', alt: '官网的套餐、周期和价格卡片', specs: ['4 档套餐'], example: 'S-12' },
      { name: '认证与评价', photo: 'testimonials', alt: '官网客户评价卡片和分页箭头', specs: ['桌面 3 × 2', '箭头 40px'], example: 'S-11' },
      { name: '常见问题', photo: 'faq', alt: '官网常见问题折叠列表和展开态', specs: ['圆角 24px', '强调线 2px'], example: 'S-14' },
      { name: '末段转化横幅', photo: 'final-cta', alt: '官网深蓝渐变转化横幅和双行动按钮', specs: ['56px 网格'], example: 'S-06', dark: true }
    ]
  }
]

export const componentNotes = [
  { name: '导航', detail: '从 md 以下使用菜单抽屉，语言切换放在顶部。' },
  { name: '区块导语', detail: '用 headingAs 控制语义，titleLevel 控制字号。空眉题和说明不占位。' },
  { name: '文字链接', detail: '箭头悬停位移 3px，开启减少动态效果时保持静态。' },
  { name: '试用与演示', detail: '新版至少 54px 高，反白组 60–68px，Legacy 48px。' }
]
