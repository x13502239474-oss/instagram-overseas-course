import { ChapterData } from '../../types/course';

export const chapter5: ChapterData = {
  id: 'ch5',
  number: 5,
  slug: 'ch5-targeting-and-retargeting',
  stageId: 'stage-3',
  title: 'Instagram 精准买家定向与高价值暖池搭建',
  subtitle: '三大高精准 B2B 定向组合（1-3-3 赛马架构）与 IG 独有“收藏/主页访客”再营销金矿',
  readTimeMinutes: 13,
  deliverable: '搭好按 CPM 梯队分组的 1-3-3 测试架构，并创建 4 类 IG 独有自定义暖受众与 1%–3% 类似受众',
  learningObjectives: [
    '掌握冷启动基础必设门槛：按 CPM 梯队拆分国家组、年龄锁死 25–55 岁、非英语国家限定 English (All)',
    '学会配置 1-3-3 赛马架构中的 3 组精准定向：垂直行业审美词、独立品牌与商业身份词、广泛定向（视觉筛人）',
    '深入理解为什么“过去 60 天收藏过帖子的人”是全 Instagram 含金量最高的自定义受众',
    '按 15% 预算比例搭建 IG 暖池再营销，并利用高质量种子人群裂变 1%–3% Lookalike 类似受众',
  ],
  foundations: {
    intro: [
      '在 Instagram 上投 B2B 广告，千万不能按“大众购物兴趣”去圈人，否则系统会推给一大群只喜欢看漂亮图片的普通路人。',
      '同时，IG 有一项 Facebook 几乎无法比拟的独有宝藏：系统能帮你单独把“收藏过你帖子（Save）”以及“专门点进你 IG 主页看九宫格”的人群沉淀下来，用 15% 的小预算做精准二次触达（再营销）。',
    ],
    concepts: [
      {
        term: 'CPM 国家梯队拆分',
        enTerm: 'Country Tiering by CPM',
        plainExplain:
          '不同国家的广告曝光单价（千次展示成本 CPM）相差很大。把单价接近的国家放在同一个广告组里，才不会发生“便宜国家把预算全吃光、贵价国家分不到钱”的现象。',
        whyItMatters:
          '欧美（美/加/英/澳）一组、中东富裕国（阿联酋/沙特/卡塔尔）一组、西欧一组，各自独立算账，精准对比哪个高客单市场 ROI 最高。',
      },
      {
        term: '1-3-3 赛马测试架构',
        enTerm: '1-3-3 Testing Structure',
        plainExplain:
          '1 个广告系列，下设 3 个不同定向逻辑的测试广告组（垂直行业词 vs 商业身份词 vs 广泛定向），每组配约 3 条核心视觉素材同场赛马，看谁跑出最低的有效 B 端询盘成本。',
        whyItMatters:
          '不靠拍脑袋瞎猜“哪个受众更好”，让真实数据跑 3 天直接给出优胜者，把预算集中投喂给冠军组。',
      },
      {
        term: 'IG 自定义暖受众（Custom Audience）',
        enTerm: 'Instagram Engagement Custom Audience',
        plainExplain:
          '让 Meta 后台把过去 30–90 天内和你 IG 商业账号产生过特定高意向互动（收藏、访问主页、发过私信）的人打包成一个专属名单。',
        whyItMatters:
          '这些人已经认识你、看过你的作品甚至研究过你的九宫格，再营销转化成交的门槛远低于初次见面的冷流量。',
      },
      {
        term: '类似受众（Lookalike / LAL 1%–3%）',
        enTerm: 'Lookalike Audience (1%–3%)',
        plainExplain:
          '把已经给你发过有效私信、收藏过帖子以及历史真实成交老客户的名单作为“种子”，让 Meta 算法在目标国家里找出特征最相似的那 1%–3% 新人群。',
        whyItMatters:
          '种子质量越高，放量裂变出来的新买家审美和采购力越接近你的真实客户。',
      },
    ],
  },
  deepDive: [
    {
      id: 'ch5-base-filters-and-133',
      title: '5.1 三大高精准 B2B 定向组合（1-3-3 赛马架构）',
      paragraphs: [
        '在设置任何一组受众之前，务必先锁死基础必设门槛，先把大量低预算学生、纯追星路人和语言不通的人挡在外面：',
      ],
      bullets: [
        '基础必设门槛：目标国家优先按 CPM 梯队拆分（美加英澳一组、阿联酋/沙特/卡塔尔一组、西欧一组）；年龄统一锁定 25–55 岁（剔除 18–24 岁纯追星/学生人群）；非英语国家做英文沟通时限定 English (All)。',
      ],
      table: {
        caption: 'Instagram B2B 1-3-3 赛马架构三大测试广告组配置',
        headers: ['测试广告组', '核心定向词与受众组合示例', '人群特征与实操定位'],
        rows: [
          [
            '组 1：审美与垂直行业词\n(Vertical Industry)',
            '例（软装建材）：Interior design、Architecture、Hospitality design、Custom home building\n例（包装/OEM）：Cosmetics packaging、Fashion design、Boutique、Jewelry design',
            '直接命中正在 IG 上天天找灵感、看供应商案例的垂直设计师与行业买家。',
          ],
          [
            '组 2：独立品牌与商业身份词\n(Brand & Business Owners)',
            'Shopify、Small business owners、E-commerce、Wholesale、Entrepreneurship、Facebook/Instagram Page Admins',
            '精准网罗欧美中小 DTC 品牌创始人、独立站卖家与线下精品店主。',
          ],
          [
            '组 3：广泛定向（视觉筛人）\n(Broad Targeting)',
            '仅限国家 + 25–55 岁 + 语言，不加任何兴趣限制',
            '当你的 4:5 轮播与 Reels 美学钩子和 B2B 字幕足够锋利时，广泛定向往往在中后期跑出最稳最低的扩量成本。',
          ],
        ],
      },
      callouts: [
        {
          kind: 'tip',
          title: '为什么组 3“不加兴趣标签”反而能中后期胜出？',
          body: '现代广告算法非常擅长“以图找人”。只要你的 Reels 前 2 秒大字和文案开头就写着 B2B & Brands Only · MOQ 50+，只有真正做生意、关心包装或建材的人才会停下、收藏或发私信，算法收到正反馈后会自动把后续曝光精准推给同类老板，受众池更大且单价更稳。',
        },
        {
          kind: 'scope-note',
          title: '部分兴趣词后台可见性说明',
          body: 'Meta Ads Manager 会定期精简或合并部分细分兴趣标签（Detailed Targeting）。如果在后台搜不到某个完全同名的词，选择语义最接近的官方大词（如 Shopify / E-commerce / Interior architecture）或参考系统右侧推荐词即可；另外针对商业身份词如 Facebook/Instagram Page Admins，部分账号区域下归类在“行为（Behaviors）”菜单中。',
        },
      ],
    },
    {
      id: 'ch5-ig-custom-audiences',
      title: '5.2 IG 独有超高含金量自定义受众与再营销',
      paragraphs: [
        '在 Meta 受众管理中创建 自定义受众 → 来源选 Instagram 账号（Instagram Account），重点沉淀以下四类超精准暖流量池（建议拿出总预算 15% 单独跑再营销）：',
      ],
      bullets: [
        '1. 过去 60 天收藏过你任意帖子或广告的人（People who saved any post or ad）：全 IG 含金量最高的动作！路人只会随手点赞，只有真正打算采购或放进项目方案库的设计师与老板才会点击“收藏”！',
        '2. 过去 30 天访问过你 IG 商业主页的人（Everyone who visited your professional account profile）：看过你的广告后专门点进九宫格考察实力的高度意向者。',
        '3. 过去 90 天给你的 IG 发过私信但尚未成交的人：用装柜实拍、客户好评与限时打样活动 Stories 再次温和提醒，激活沉默询盘。',
        '4. 类似受众（Lookalike 1%–3%）：以“发过有效私信 + 收藏过帖子 + 历史老客户名单”为高质量种子，在美、英、澳、中东裂变海量高审美新买家。',
      ],
      diagramId: 'ig-audience-pyramid',
      callouts: [
        {
          kind: 'scope-note',
          title: '自定义受众最小规模与地区合规提醒',
          body: '① 起投前提：冷启动第 1 天通常还没有足够的收藏和主页访客数据，不要刚开户就强行单建空再营销组（受众太小跑不动）。先跑冷流量 7–10 天沉淀出几百到上千名主页访客/收藏者后，再开启这 15% 预算的再营销组。\n② 地区与隐私限制：在部分隐私法规严格的国家/地区（如欧盟 EEA），基于消息互动或特定像素行为构建类似受众/再营销池可能受到样本量或合规弹窗影响，建议配合多国合并或老客户邮箱名单上传作为补充种子。',
        },
      ],
    },
  ],
  practicalSteps: [
    {
      id: 'ch5-step-targeting',
      title: '实操一：在 Ads Manager 按 CPM 梯队搭建 1-3-3 冷启动定向',
      summary: '正确配置基础门槛与三组赛马受众，避免不同价位国家互相抢预算、以及 18–24 岁学生路人刷屏。',
      steps: [
        {
          stepNumber: 1,
          title: '锁定目标国家 CPM 梯队、25–55 岁年龄与语言',
          why: '防止高 CPM 的美国和低 CPM 的其他国家混在一组导致美国零曝光，同时剔除无采购权的学生群体。',
          entryPath: 'Meta Ads Manager → 广告组（Ad Set） → 受众控制（Audience controls） / 细分受众（Advantage+ audience / Original audience）',
          settings:
            '1) 地区（Locations）：按 CPM 梯队只选一组国家测试，例如先建美国+加拿大+英国+澳大利亚组（中东高净值组单独另建系列，包含阿联酋/沙特/卡塔尔）；\n2) 年龄（Age）：手动拉到 25–55 岁（若后台默认开启 Advantage+ 受众建议年龄，请点击切换回“使用原始受众选项 Switch to original audience options”或明确设置年龄下限为 25 岁硬限制）；\n3) 语言（Languages）：若投非英语国家（如阿联酋、西欧）且素材/客服全英文，务必限定 English (All)。',
          expectedResult: '右侧预估受众规模清晰合理（通常在数百万至数千万级），没有被未成年或非目标语种污染。',
          verifySuccess: '复核广告组名称命名规范（例如：US-UK-AU-CA_25-55_IG-Carousel_Industry），一眼看清国家、年龄与受众类型。',
          troubleshooting:
            '新版 Meta Ads Manager 默认鼓励用 Advantage+ 受众把你选的年龄当成“参考建议”而非“硬边界”。如果发现后台老是放行 18–24 岁用户，找页面里的“进一步限制年龄/切换至原始受众（Switch to original audience）”做硬锁定。',
        },
        {
          stepNumber: 2,
          title: '复制生成 3 个同场赛马测试组（行业词 / 品牌主词 / 广泛定向）',
          why: '在同一批高质量素材下客观对比“兴趣圈人”与“视觉算法筛人”到底谁拿到的有效 B 端询盘更便宜。',
          entryPath: 'Ads Manager → 复制已配好纯 IG 版位的广告组 2 次 → 分别修改细分定向（Detailed Targeting）',
          settings:
            '• 组 1（垂直行业词）：在 Detailed Targeting 输入你所在行业的 3–5 个核心审美与行业词（如软装输入 Interior design, Architecture, Hospitality design；包装/OEM 输入 Cosmetics packaging, Boutique, Jewelry design）；\n• 组 2（品牌与商业身份词）：输入 Shopify, Small business owners, E-commerce, Wholesale, Entrepreneurship，并在 Browse → Behaviors 中勾选 Facebook/Instagram Page Admins；\n• 组 3（广泛定向）：细分定向栏完全留空，只保留国家 + 25–55 岁 + 语言。',
          expectedResult: '1 个广告系列下并排躺着 3 个预算相同（如每组 $25–$30/天）的 ABO 测试广告组，各自挂着完全相同的 2–3 条优质素材。',
          verifySuccess: '确认 3 个组除“细分定向”不同外，地区、年龄、版位（纯 IG）和素材完全一致，符合控制变量赛马要求。',
          troubleshooting:
            '注意不要把“行业词”和“品牌主词”用 AND（缩小受众）叠得太死，导致受众只剩几万人，CPM 会暴涨。组内各词保持“或（OR）”的并列关系即可。',
        },
      ],
    },
    {
      id: 'ch5-step-audiences',
      title: '实操二：创建 IG 4 大自定义暖受众与 1%–3% 类似受众',
      summary: '在跑通 7–10 天冷启动积累数据后，第一时间把收藏者、主页访客和历史私信人捞出来单独收割。',
      steps: [
        {
          stepNumber: 1,
          title: '新建“过去 60 天收藏过帖子/广告”和“30 天主页访客”自定义受众',
          why: '这是全 IG 含金量最高的两群准买家，用总预算的 15% 反复在他们面前展示装柜实拍与开箱好评，极易催单。',
          entryPath: 'Meta Ads Manager 左上角九宫格菜单（All tools） → 受众（Audiences） → 创建受众（Create audience） → 自定义受众（Custom audience）',
          settings:
            '1) 来源选择“Instagram 账号（Instagram account）”；\n2) 选择你的 IG 商业号；\n3) 分别创建 3 个独立受众包：\n  • 包 A：选择事件“People who saved any post or ad”，保留天数填 60 天，命名为 IG_Saved_60d；\n  • 包 B：选择事件“Everyone who visited your professional account profile”，保留天数填 30 天，命名为 IG_ProfileVisits_30d；\n  • 包 C：选择事件“People who sent a message to your professional account”，保留天数填 90 天，命名为 IG_Messaged_90d。',
          expectedResult: '受众列表中出现这 3 个自定义受众，状态显示“Populating（正在填充）”或就绪人数。',
          verifySuccess: '当任意暖受众或合并再营销包（如把 60 天收藏 + 30 天访客合并）累积达到可投放规模后，即可新建一个占总预算 ~15% 的再营销组，主投第一视角 Stories 装柜实拍与客户评价视频。',
          troubleshooting:
            '如果单选“60 天收藏”人数还不到几百人，可以把“60 天收藏 + 30 天主页访客 + 90 天私信”同时加进同一个再营销广告组里合并触达。',
        },
        {
          stepNumber: 2,
          title: '用高质量种子创建 1%–3% 类似受众（Lookalike）做扩量池',
          why: '当原有兴趣词跑出衰减时，基于真实有效客户和收藏者生成的 Lookalike 是最稳的横向扩量引擎。',
          entryPath: '受众（Audiences） → 创建受众 → 类似受众（Lookalike audience）',
          settings:
            '1) 类似受众来源（Select your lookalike source）：选中 IG_Saved_60d、IG_Messaged_90d 或你上传的历史成交客户邮箱名单（Customer list）；\n2) 目标地区：选择你的核心目标国（如 United States 或 United Kingdom）；\n3) 受众规模百分比：优先先建 1% Lookalike（最精准），放量期再测 1%–3%。',
          expectedResult: '系统自动生成一个百万级高相似度的精准冷流量包，随时可用于第 6 章横向复制扩量。',
          verifySuccess: '在受众列表看到“Lookalike (US, 1%) - IG_Saved_60d”就绪。',
          troubleshooting:
            '记住“垃圾进，垃圾出”原则：千万别拿“点过赞的人”做种子，很多点赞只是同行或刷量号；一定要拿“收藏者 / 发过有效私信 / 真实老客户名单”当种子！',
        },
      ],
    },
  ],
  realWorldApplication: {
    scenarioTitle: '暖池收割实战：15% 预算的“收藏+访客再营销组”如何激活沉默买家？',
    context:
      '一名澳洲精品咖啡品牌主在 10 天前刷到过你的 4:5 定制咖啡盒轮播图，当时觉得质感很好顺手点了“收藏（Save）”还逛了你的 IG 主页，但因为当时手头设计稿还没定稿就没有发私信。',
    walkthrough: [
      '第 11 天：你的再营销广告组（日预算占总盘 15%，定向 IG_Saved_60d + IG_ProfileVisits_30d）开始运行。',
      '第 13 天：这名澳洲买家在看好友动态的间隙刷到了你的 12 秒手机原生 Stories 快拍——画面是刚装好柜发往悉尼/墨尔本的货箱，配文 "Just shipped 2 containers of custom coffee boxes! Tap below if you need a free 3D dieline mockup for Q2."。',
      '结果：买家想起 10 天前收藏过的盒子，直接点击 Stories 底部按钮发来 DM，顺畅进入报价与打样环节。',
    ],
    whyItWorks:
      'B2B 采购周期本来就比消费品长。很多人收藏后不是不买，只是“还没到下单那一周”。用 15% 的极小预算持续在 60 天收藏者和 30 天访客面前刷出“真实出货 + 客户好评”，刚好接住他进入采购窗口的那一刻。',
  },
  faq: [
    {
      question: '再营销组里，要不要把“已经成交或已经发过有效 B 端私信加到 WhatsApp 的人”排除掉？',
      cause: '担心一直给已经聊上天的客户重复弹广告浪费钱。',
      solution:
        '非常有必要！对于已经发过有效询盘并成功转入邮件/WhatsApp 深度报价的客户，在初期你可以保留 90 天私信再营销去激活那些“问了一句就没下文”的沉默客；对于已明确下过单的客户名单，建议在受众排除栏（Exclude）里排除，避免无效损耗。',
    },
    {
      question: '组 1、组 2、组 3 跑了一周后发现广泛定向（Broad）比行业词更便宜，是不是以后都只投 Broad？',
      cause: '误以为赢了一组就可以把其他定向彻底废掉。',
      solution:
        '哪个组连续 3 天有效 B 端询盘成本最低且达标，就优先给哪个组温和加预算（第 6 章详解）。但行业词、品牌主词以及后续基于收藏/有效私信生成的 1%–3% 类似受众依然值得保留或分阶段重启，避免单一受众池长时间消耗后疲劳。',
    },
    {
      question: '如果我同时投美国、英国、阿联酋，预算每天只有 $80，怎么分配最好？',
      cause: '预算不多时纠结要不要一下把十几个国家拆成五六个系列。',
      solution:
        '预算有限（如 $80/天）时，千万不要把国家拆得太碎导致每组每天只分到 $10！可以先聚焦同一高审美梯队（例如先只投美加英澳，或按第 7 章实盘案例先用 2 个 $40/天的组跑通行业词 vs 品牌主词），等单组稳定达标后再复制拓展阿联酋等高净值市场。',
    },
  ],
  summary: {
    keyTakeaways: [
      '基础门槛必须设牢：国家按 CPM 梯队拆分、年龄锁死 25–55 岁、非英语区限定 English (All)。',
      '1-3-3 赛马测试三大定向：组 1 垂直行业审美词、组 2 独立品牌与商业身份词（Shopify/Wholesale/Page Admins 等）、组 3 广泛定向视觉筛人。',
      '“过去 60 天收藏过帖子/广告的人（Saved）”是全 IG 含金量最高的自定义受众，搭配 30 天主页访客与 90 天私信人群，拿总预算 15% 专跑再营销。',
      '使用“有效私信 + 收藏 + 老客户名单”优质种子创建 1%–3% 类似受众，为扩量提供高纯度新客池。',
    ],
    nextStepHint: '流量进来了，怎么一眼看穿是素材不够高级、缺收藏诱导还是散客太多？第 6 章带你用 IG 专属指标诊断矩阵精准排雷，并稳步放量。',
  },
};
