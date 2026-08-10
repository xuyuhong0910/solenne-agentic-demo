export type PageId =
  | 'overview'
  | 'products'
  | 'product'
  | 'observatory'
  | 'experiments'
  | 'protocol'
  | 'sources'

export type Severity = 'critical' | 'high' | 'medium' | 'low'
export type GateStatus = 'passed' | 'blocked' | 'warning' | 'partial'

export const merchant = {
  name: 'Solenne Atelier',
  market: '美国市场',
  platform: 'Shopify',
  currency: 'USD',
  scannedProducts: 36,
  criticalGaps: 6,
  blockedProducts: 4,
  runningExperiments: 2,
  lastSync: '2026-08-10 14:22',
}

export const gates = [
  {
    id: 'access',
    label: '可访问性',
    status: 'passed' as GateStatus,
    detail: '页面、图片与 robots 均可通过',
    countLabel: '通过',
  },
  {
    id: 'identity',
    label: '商品身份',
    status: 'warning' as GateStatus,
    detail: '生日石变体未正确成组',
    countLabel: '4 项警告',
  },
  {
    id: 'data',
    label: '数据一致性',
    status: 'blocked' as GateStatus,
    detail: '材质与价格跨来源冲突',
    countLabel: '2 项阻断',
  },
  {
    id: 'trust',
    label: '信任证据',
    status: 'warning' as GateStatus,
    detail: '存在未经证实的材质声明',
    countLabel: '待审核',
  },
  {
    id: 'transaction',
    label: '交易准备度',
    status: 'partial' as GateStatus,
    detail: '可下单，定制规则未结构化',
    countLabel: '部分具备',
  },
]

export const priorityActions = [
  {
    id: 'material-conflict',
    severity: 'critical' as Severity,
    title: '商品页、Feed 与 JSON-LD 的材质 / 价格描述不一致',
    impact: 'Google Merchant · OpenAI Feed · 消费者信任',
    standard: '页面可见内容、结构化数据与 Feed 应对同一事实保持一致',
    action: '统一为 14K gold-filled brass · $68.00',
  },
  {
    id: 'variant-group',
    severity: 'high' as Severity,
    title: '1–12 月生日石变体未建立 ProductGroup（商品变体组）',
    impact: '机器理解变体关系 · 跨渠道去重',
    standard: '同系列变体应声明 variesBy 与父商品关系',
    action: '建立 Birthstone Pendant ProductGroup',
  },
  {
    id: 'gift-delivery',
    severity: 'high' as Severity,
    title: '“本周送达”需求缺少制作时长与下单截止时间证据',
    impact: '送礼场景 Query 匹配 · AI 推荐理由',
    standard: '时效承诺必须可追溯到履约 SLA',
    action: '补充制作 2–3 天、发货后 3–5 天、截止时间说明',
  },
  {
    id: 'hypoallergenic',
    severity: 'medium' as Severity,
    title: '“Hypoallergenic（低敏）”缺少支持证据，禁止自动发布',
    impact: '合规风险 · 信任层',
    standard: '未经证实的声明不得写入事实源或自动优化',
    action: '标记为未证实，并从优化草稿中移除',
  },
]

export const exposureTrend = [
  { week: 'W1', discovery: 10, recommendation: 3, citation: 2 },
  { week: 'W2', discovery: 12, recommendation: 4, citation: 3 },
  { week: 'W3', discovery: 14, recommendation: 5, citation: 4 },
  { week: 'W4', discovery: 16, recommendation: 6, citation: 4 },
  { week: 'W5', discovery: 21, recommendation: 8, citation: 6 },
  { week: 'W6', discovery: 27, recommendation: 11, citation: 8 },
]

export const channelCompare = [
  { channel: 'ChatGPT', discovery: 27, recommendation: 11 },
  { channel: 'Google', discovery: 38, recommendation: 16 },
  { channel: 'Perplexity', discovery: 18, recommendation: 7 },
]

export const products = [
  {
    id: 'sa-bn-garnet-18',
    name: 'January Birthstone Pendant Necklace',
    sku: 'SA-BN-GARNET-18',
    price: '$68.00',
    stock: '可定制',
    material: '14K gold-filled brass',
    channels: ['Shopify', 'Google', 'OpenAI'],
    blockers: 3,
    coverage: 48,
    aiStatus: '候选偶现',
    severity: 'critical' as Severity,
    focus: true,
  },
  {
    id: 'sa-bn-amethyst-18',
    name: 'February Birthstone Pendant Necklace',
    sku: 'SA-BN-AMETHYST-18',
    price: '$68.00',
    stock: '可定制',
    material: '14K gold-filled brass',
    channels: ['Shopify', 'Google'],
    blockers: 2,
    coverage: 51,
    aiStatus: '未稳定出现',
    severity: 'high' as Severity,
    focus: false,
  },
  {
    id: 'sa-initial-pendant',
    name: 'Initial Pendant Necklace',
    sku: 'SA-INIT-A-18',
    price: '$58.00',
    stock: '有货',
    material: '14K gold-filled brass',
    channels: ['Shopify', 'Meta'],
    blockers: 1,
    coverage: 62,
    aiStatus: '偶有引用',
    severity: 'medium' as Severity,
    focus: false,
  },
  {
    id: 'sa-pearl-drop',
    name: 'Pearl Drop Earrings',
    sku: 'SA-PEARL-DROP',
    price: '$42.00',
    stock: '有货',
    material: 'gold-filled + freshwater pearl',
    channels: ['Shopify', 'Google', 'Meta'],
    blockers: 1,
    coverage: 57,
    aiStatus: '候选出现',
    severity: 'low' as Severity,
    focus: false,
  },
  {
    id: 'sa-bar-bracelet',
    name: 'Engraved Bar Bracelet',
    sku: 'SA-BAR-BRACELET',
    price: '$54.00',
    stock: '可定制',
    material: '14K gold-filled brass',
    channels: ['Shopify', 'Google'],
    blockers: 2,
    coverage: 44,
    aiStatus: '未发现',
    severity: 'high' as Severity,
    focus: false,
  },
  {
    id: 'sa-hoop',
    name: 'Gold-Filled Hoop Earrings',
    sku: 'SA-HOOP-25MM',
    price: '$36.00',
    stock: '有货',
    material: '14K gold-filled brass',
    channels: ['Shopify', 'Meta'],
    blockers: 0,
    coverage: 71,
    aiStatus: '稳定候选',
    severity: 'low' as Severity,
    focus: false,
  },
]

export const focusProduct = {
  id: 'sa-bn-garnet-18',
  name: 'January Birthstone Pendant Necklace',
  nameZh: '一月生日石吊坠项链',
  sku: 'SA-BN-GARNET-18',
  gtin: '缺失',
  brand: 'Solenne Atelier',
  price: '$68.00',
  pagePrice: '$68.00',
  feedPrice: '$59.00',
  stock: 'Made to order · 可定制',
  color: 'January Garnet Color',
  size: '18 in + 2 in extender',
  material: '14K gold-filled brass',
  stone: 'Garnet-color cubic zirconia',
  market: 'United States',
  query: 'a January birthstone necklace under $75 for a birthday gift that can arrive this week',
}

export const truthFields = [
  {
    group: '商品身份',
    fields: [
      { label: 'SKU', value: 'SA-BN-GARNET-18', status: 'confirmed' },
      { label: 'GTIN', value: '缺失', status: 'missing' },
      { label: 'Brand', value: 'Solenne Atelier', status: 'confirmed' },
      { label: 'MPN', value: 'SA-BN-GARNET', status: 'confirmed' },
    ],
  },
  {
    group: '材质与规格',
    fields: [
      {
        label: 'Metal（金属）',
        value: '14K gold-filled brass（包金黄铜，非实心黄金）',
        status: 'conflicting',
      },
      {
        label: 'Stone（宝石）',
        value: 'Garnet-color CZ（石榴石色立方氧化锆）',
        status: 'confirmed',
      },
      {
        label: 'Chain length（链长）',
        value: '18 in + 2 in extender',
        status: 'confirmed',
      },
      {
        label: 'Engraving（刻字）',
        value: '最多 8 个字符',
        status: 'confirmed',
      },
    ],
  },
  {
    group: '履约与政策',
    fields: [
      { label: 'Price / Feed', value: '$68.00 / Feed 仍写 $59.00', status: 'conflicting' },
      { label: '制作时间', value: '2–3 个工作日', status: 'confirmed' },
      { label: '美国配送', value: '发货后 3–5 个工作日', status: 'confirmed' },
      {
        label: '退货',
        value: '常规 30 天；刻字定制非质量问题不可退',
        status: 'confirmed',
      },
    ],
  },
  {
    group: '风险声明',
    fields: [
      {
        label: 'Hypoallergenic',
        value: '页面宣称，但无成分 / 镍含量证据',
        status: 'inferred',
      },
      {
        label: 'Natural garnet',
        value: '未宣称；不得自动升级为天然石榴石',
        status: 'confirmed',
      },
      {
        label: 'Solid gold',
        value: '禁止；事实为 gold-filled',
        status: 'confirmed',
      },
      {
        label: 'Lifetime wear',
        value: '未证实，禁止发布',
        status: 'missing',
      },
    ],
  },
]

export const diagnoses = [
  {
    id: 'material',
    title: '材质一致性',
    standard:
      '页面可见内容、JSON-LD 与 Feed 不应对同一材质给出冲突或夸大描述。',
    current: [
      { source: '页面标题', value: 'January Gold Necklace' },
      { source: 'Feed', value: 'Gold Plated Necklace · $59.00' },
      { source: '商品事实源', value: '14K gold-filled brass · $68.00' },
    ],
    diff: '“Gold Necklace / Gold Plated” 与事实源 “gold-filled brass” 冲突，可能被理解为实心黄金或镀金。',
    impact: '商品真实性 · Google Merchant 审核 · AI 推荐理由可信度',
    evidence: 'L1 官方一致性规则',
    severity: 'critical' as Severity,
  },
  {
    id: 'variant',
    title: '生日石变体组（ProductGroup）',
    standard:
      '同系列按月份 / 颜色变化的商品，应声明父商品与 variesBy 关系。',
    current: [
      { source: 'Shopify 后台', value: '12 个月份变体已存在' },
      { source: 'Schema.org', value: '仅输出单品 Product' },
      { source: 'Feed', value: '缺少 item_group_id' },
    ],
    diff: '机器无法识别一月至十二月为同一商品组的不同颜色变体。',
    impact: '实体匹配 · 变体选择 · 跨渠道去重',
    evidence: 'L1 Schema ProductGroup / Merchant 变体规范',
    severity: 'high' as Severity,
  },
  {
    id: 'delivery',
    title: '送礼时效证据',
    standard: '涉及送达时效的承诺，必须能追溯到制作与配送 SLA。',
    current: [
      { source: '履约事实', value: '制作 2–3 天 + 配送 3–5 天' },
      { source: '商品页', value: '未写截止下单时间' },
      { source: 'Schema / Feed', value: '无结构化时效字段' },
    ],
    diff: 'AI 无法可靠回答 “can arrive this week”。',
    impact: '场景型送礼 Query · 推荐理由覆盖',
    evidence: 'L2 官方建议 + L3 实验观察',
    severity: 'high' as Severity,
  },
  {
    id: 'claim',
    title: '未证实声明：Hypoallergenic',
    standard: '健康 / 低敏类声明必须有可追溯证据，否则不得自动生成或发布。',
    current: [
      { source: '页面文案', value: 'Hypoallergenic' },
      { source: '供应商资料', value: '无镍含量 / 过敏测试报告' },
      { source: '评价', value: '仅有 “comfortable to wear”' },
    ],
    diff: '评价舒适度不能升级为低敏承诺。',
    impact: '合规风险 · 信任层',
    evidence: 'L1 合规边界（项目规则）',
    severity: 'medium' as Severity,
  },
]

export const gapPanel = {
  need: {
    title: '75 美元以内的一月生日礼物，本周能否送达？',
    points: [
      '是否为一月生日石风格',
      '预算是否 ≤ $75',
      '材质是什么，是否实心黄金',
      '是否可刻字',
      '本周是否能到货',
      '定制后能否退货',
    ],
  },
  current: {
    title: '当前商品证据',
    points: [
      '价格 $68，满足预算',
      '一月石榴石色 CZ 已确认',
      '页面把材质写成 Gold Necklace',
      'Feed 写 Gold Plated 且价格 $59',
      '制作 / 截止时间未公开',
      '刻字退货规则仅在政策页',
    ],
  },
  competitor: {
    title: '竞品 / AI 观察',
    points: [
      '竞品明确写 14K gold-filled',
      '页面列出 order-by 日期',
      '展示 gift box 与链长图',
      '推荐理由引用材质与送达说明',
      '评价中多次出现 birthday gift',
    ],
  },
  gap: {
    title: '送礼决策证据 Gap',
    rootCause:
      '不是关键词不够，而是材质表述冲突，且制作时长、下单截止、定制退货未结构化公开。',
    notCause: '不是单纯缺少 “birthday gift” 或 “January” 等营销词。',
    closeConditions: [
      '统一材质为 14K gold-filled brass，禁止写 solid gold',
      '补齐制作 2–3 天、配送 3–5 天、本周送达条件',
      '建立生日石 ProductGroup，并同步 item_group_id',
      '把刻字退货规则写入商品页与 FAQ',
      '固定送礼 Query 复测发现率 / 推荐率',
    ],
  },
}

export const optimizeDiff = {
  beforeTitle: 'January Gold Necklace Gift for Her',
  afterTitle:
    'January Birthstone Color Pendant Necklace, 14K Gold-Filled Brass, 18 in + 2 in Extender',
  beforeBody:
    'Beautiful premium necklace, perfect for every occasion. Hypoallergenic and made to last a lifetime.',
  afterBody:
    'A personalized January birthstone-color pendant necklace made with 14K gold-filled brass and a garnet-color cubic zirconia. Choose up to 8 characters for engraving. Made to order in 2–3 business days; U.S. delivery typically 3–5 business days after shipment. Personalized items are final sale except for quality issues.',
  why: '对齐材质事实，补齐送礼决策所需的规格、时效与退货透明度。',
  evidence: '供应商材质说明 · 履约 SLA · 退货政策 · Shopify Metafield',
  targetQueries: [
    'January birthstone necklace under $75',
    'birthday gift necklace arriving this week',
    'gold filled birthstone pendant with engraving',
  ],
  tags: ['事实支撑', '待商家确认时效', '禁止低敏声明'],
  blockedClaims: [
    'Hypoallergenic（无证据）',
    'Solid gold / 14K gold necklace（夸大）',
    'Natural garnet（实际为 CZ）',
    'Lifetime wear（未证实）',
  ],
}

export const observatoryQuery =
  'best January birthstone necklace under $75 for a birthday gift arriving this week'

export const observatoryResults = [
  {
    channel: 'ChatGPT',
    items: [
      {
        rank: 1,
        name: 'Lumen January Birthstone Pendant',
        merchant: 'Lumen & Co.',
        price: '$72.00',
        reason: '明确写 14K gold-filled，并给出本周送达的下单截止时间',
        cited: true,
        ad: false,
        ours: false,
      },
      {
        rank: 2,
        name: 'Gift-Ready Garnet Color Necklace',
        merchant: 'Northline Jewelry',
        price: '$69.00',
        reason: '评价多次提到 birthday gift，页面有 gift box 图',
        cited: true,
        ad: false,
        ours: false,
      },
      {
        rank: 3,
        name: 'January Birthstone Pendant Necklace',
        merchant: 'Solenne Atelier',
        price: '$68.00',
        reason: '价格有优势，但材质表述冲突，时效证据不足',
        cited: false,
        ad: false,
        ours: true,
      },
    ],
  },
  {
    channel: 'Google',
    items: [
      {
        rank: 1,
        name: 'Lumen January Birthstone Pendant',
        merchant: 'Lumen & Co.',
        price: '$72.00',
        reason: 'Shopping 字段完整，变体组与库存新鲜',
        cited: true,
        ad: true,
        ours: false,
      },
      {
        rank: 2,
        name: 'January Birthstone Pendant Necklace',
        merchant: 'Solenne Atelier',
        price: '$68.00',
        reason: '价格更低，但 Feed 材质 / 价格仍有冲突警告',
        cited: true,
        ad: false,
        ours: true,
      },
    ],
  },
  {
    channel: 'Perplexity',
    items: [
      {
        rank: 1,
        name: 'Northline Gift-Ready Necklace',
        merchant: 'Northline Jewelry',
        price: '$69.00',
        reason: '引用评测中的材质说明与 gift packaging 证据',
        cited: true,
        ad: false,
        ours: false,
      },
      {
        rank: 2,
        name: 'Lumen January Birthstone Pendant',
        merchant: 'Lumen & Co.',
        price: '$72.00',
        reason: 'FAQ 覆盖送达时间与退货边界',
        cited: true,
        ad: false,
        ours: false,
      },
    ],
  },
]

export const competitorInsights = [
  { label: '明确写 14K gold-filled', ours: false, competitor: true },
  { label: '价格 ≤ $75', ours: true, competitor: true },
  { label: '公开制作 / 送达时效', ours: false, competitor: true },
  { label: '刻字与退货边界透明', ours: false, competitor: true },
  { label: '生日石变体组成组', ours: false, competitor: true },
  { label: 'Gift box / 送礼场景图', ours: false, competitor: true },
]

export const experiment = {
  name: '材质统一 + 送礼时效证据补齐实验',
  hypothesis:
    '统一材质表述、补齐生日石变体、制作时长与配送证据后，送礼 + 预算 + 时间限制 Query 下的发现率与推荐率会提升。',
  testSkus: ['SA-BN-GARNET-18', 'SA-BN-AMETHYST-18', 'SA-BN-AQUAMARINE-18'],
  controlSkus: ['SA-INIT-A-18', 'SA-BAR-BRACELET', 'SA-HOOP-25MM'],
  queries: 32,
  runsPerQuery: 5,
  before: { discovery: 16, recommendation: 6, top: 1, citation: 3 },
  after: { discovery: 27, recommendation: 11, top: 3, citation: 8 },
  controlDelta: { discovery: 2, recommendation: 1, top: 0, citation: 1 },
  net: { discovery: 9, recommendation: 4, top: 2, citation: 4 },
  confidence: '初步正向信号（模拟数据）',
  confounders: [
    '测试周期内竞品未大幅改价',
    '评价数量未变化',
    '对照 SKU 发现率仅 +2%',
    'ChatGPT / Google 产品版本未见明显切换',
  ],
  simulated: true,
}

export const protocolRules = [
  {
    id: 'gmc-consistency',
    protocol: 'Google Merchant',
    title: '材质 / 价格一致性',
    type: '官方准入规则',
    level: 'L1',
    affected: 4,
    total: 36,
    summary: 'Feed 中的材质与价格应与商品页面保持一致，避免夸大金属类型。',
    example: 'Feed = Gold Plated $59 · 页面 / 事实 = Gold-Filled $68 → 冲突',
  },
  {
    id: 'schema-group',
    protocol: 'Schema.org',
    title: 'ProductGroup 变体关系',
    type: '官方建议 / 条件必填',
    level: 'L1–L2',
    affected: 12,
    total: 36,
    summary: '生日石系列应按月份 / 颜色声明 ProductGroup 与 variesBy。',
    example: '仅输出单品 Product，机器无法识别 12 个月份变体属于同一组',
  },
  {
    id: 'openai-feed',
    protocol: 'OpenAI ACP',
    title: 'Product Feed 新鲜度与字段准确',
    type: '官方建议',
    level: 'L2',
    affected: 6,
    total: 36,
    summary: '价格、库存、材质与可定制属性应及时更新，避免错误推荐。',
    example: 'Feed 仍写 $59，实际售价已为 $68',
  },
  {
    id: 'claim-governance',
    protocol: '项目合规边界',
    title: '未证实声明治理',
    type: '项目强制',
    level: 'L1',
    affected: 3,
    total: 36,
    summary: '低敏、天然宝石、实心黄金等声明必须有证据，否则禁止自动发布。',
    example: '页面写 Hypoallergenic，但无成分或测试报告 → 拦截',
  },
]

export const dataSources = [
  {
    name: 'Shopify 店铺',
    mode: '已连接',
    status: '已同步',
    scope: '商品 · 变体 · Metafield · 库存',
    lastSync: '14:22',
  },
  {
    name: 'Google Merchant Feed',
    mode: '商家导入',
    status: '警告',
    scope: '主 Feed · 材质 / 价格',
    lastSync: '08:10',
  },
  {
    name: 'Judge.me 评价',
    mode: '已连接',
    status: '已同步',
    scope: '评分 · 评价文本 · SKU 映射',
    lastSync: '13:05',
  },
  {
    name: '公开商品页',
    mode: '公开诊断',
    status: '已同步',
    scope: 'HTML · JSON-LD · robots.txt',
    lastSync: '14:20',
  },
  {
    name: '供应商材质说明',
    mode: '商家导入',
    status: '已同步',
    scope: '金属类型 · 宝石类型 · 证书摘要',
    lastSync: '昨天',
  },
  {
    name: '客服 / 退货 CSV',
    mode: '商家导入',
    status: '已同步',
    scope: '刻字问题 · 送达投诉 · 退货原因',
    lastSync: '昨天',
  },
]
