import { ChapterData } from '../../types/course';

export const chapter6: ChapterData = {
  id: 'ch6',
  number: 6,
  slug: 'ch6-metrics-and-scaling',
  stageId: 'stage-3',
  title: 'IG 专属指标诊断矩阵与稳步扩量 SOP',
  subtitle: '用 CTR、收藏率（Save Rate）、DM 成本与频次四维定位病灶，执行铁血止损与双引擎抗衰减扩量',
  readTimeMinutes: 13,
  deliverable: '学会对照健康基准诊断广告异常、执行 48–72 小时止损线并按节奏稳定放大冠军组预算',
  learningObjectives: [
    '熟记 IG B2B 5 大核心漏斗指标及教程参考基准：链接点击率、收藏率（Save Rate）、单条 DM 成本、DM 有效 B 端转化率、频次（Frequency）',
    '学会通过指标组合快速诊断问题出在哪里（素材土？缺选型资料？缺 DM 诱饵？没写 MOQ 门槛？还是审美疲劳？）',
    '掌握 48–72 小时铁血止损线，不盲目对亏损广告恋战',
    '掌握“纵向温和加钱（每 2–3 天 +20%–30%）+ 横向复制（1%–3% LAL 与多国扩张）+ 每 2 周上新素材抗衰减”的扩量纪律',
  ],
  foundations: {
    intro: [
      '新手看广告后台最容易犯两个错误：要么只盯着“花了多少钱”和“点赞多不多”瞎焦虑；要么明明一天没出一单有效询盘，却安慰自己“再等等看说不定明天就好了”，结果白白烧掉几千美金。',
      'Instagram 有一套非常明确的漏斗指标密码。就像医生看化验单一样，哪个指标不达标，就对应改哪个环节，完全不用靠猜。',
    ],
    concepts: [
      {
        term: '链接点击率（CTR Link）',
        enTerm: 'CTR (Link Click-Through Rate)',
        plainExplain:
          '看到你广告的人里面，有多少比例的人真的点击了 Send Message 或行动按钮（不是仅仅点开图片看或点赞）。计算方式：链接点击次数 ÷ 展示次数。',
        whyItMatters:
          '直接检验你的首图或视频前 2 秒的审美质感、钩子够不够吸引欧美品牌主和设计师停下并行动。',
      },
      {
        term: '收藏率（Save Rate）',
        enTerm: 'Saves ÷ Impressions',
        plainExplain:
          '每 1000 次展示里，有多少人点击了帖子右下角的“书签”收藏。计算方式：收藏次数 ÷ 展示次数 × 100%。',
        whyItMatters:
          '这是 IG 独有的 B2B 黄金晴雨表！点赞多但收藏少，说明图只是看着顺眼，没有采购参考价值；收藏率达到 0.3%–0.8%（优秀轮播可达 1%+），说明买家正把你的工艺或色卡存进备选方案库。',
      },
      {
        term: 'DM 有效 B 端转化率',
        enTerm: 'Qualified B2B Lead Rate',
        plainExplain:
          '所有发来私信的对话里，经过 ManyChat 过滤并真正符合工厂起订量、来自品牌方/设计工作室的比例。',
        whyItMatters:
          '光看单条私信便宜没用！如果 $3 一条私信全是个人买 1 件礼物的散客，有效转化率不到 10%，算下来真实 B 端获客成本高达 $30+；反之哪怕 $10 一条私信但 40% 是真实品牌主，真实有效成本只有 $25。',
      },
      {
        term: '频次（Frequency）',
        enTerm: 'Ad Frequency',
        plainExplain:
          '平均每个人看到你这条广告的次数（展示次数 ÷ 触达人数）。',
        whyItMatters:
          'IG 用户对视觉重复的审美疲劳速度比 Facebook 更快！冷启动期频次一般要控制在 2.2 以内，稳态不超过 3.2；一旦破 3.0 且 DM 成本上涨 30%，就必须立刻上新视觉素材。',
      },
    ],
  },
  deepDive: [
    {
      id: 'ch6-metrics-table',
      title: '6.1 Instagram 专属核心漏斗指标诊断表',
      paragraphs: [
        '在 Meta Ads Manager 后台自定义数据列（Customize Columns），把 CTR (Link)、Saves（收藏数）、Impressions、Messaging Conversations Started（发起消息对话数）、Cost per Messaging Conversation Started 以及 Frequency（频次）拉到最前面每天复盘。',
        '对照下表（均为教程实盘参考基准），一分钟锁定异常环节并执行对应修复动作：',
      ],
      table: {
        caption: 'Instagram B2B 核心漏斗指标诊断矩阵（教程实盘参考基准）',
        headers: ['核心指标', 'IG B2B 健康基准', '异常症状与立即可执行的精准修复动作'],
        rows: [
          [
            '链接点击率 (CTR Link)',
            'Feed 轮播 > 1.2%\nReels 视频 > 1.0%',
            '低于 0.7% = 视觉质感不够高级、前 2 秒平淡无奇或贴字太土！立刻更换干净自然光实拍主图与更强开场动作。',
          ],
          [
            '收藏率 (Save Rate)\n(Saves ÷ Impressions)',
            '> 0.3% – 0.8%\n（优秀轮播可达 1%+）',
            '点赞多但收藏极少 = 内容像随手划过的普通图，缺乏“参考/选型/方案资料”价值！在轮播图中加入材质色卡、尺寸表与工艺结构拆解。',
          ],
          [
            '单条私信成本 (Cost per DM)',
            '新兴/中东 $2 – $7\n欧美澳 $6 – $18',
            '点击高但没人发消息 = 缺少明确发私信理由！把泛泛的 Contact us 改为具体诱饵 DM \'CATALOG\' for 2026 Price List & Free Sample Policy。',
          ],
          [
            'DM 有效 B 端转化率',
            '经 ManyChat 筛选后 30% – 50%',
            '低于 15% = 个人消费者泛滥！在首图/视频第 1 秒醒目标注 B2B & Brands Only · MOQ 50+，并开启自动问询过滤。',
          ],
          [
            '频次 (Frequency)',
            '冷启动 < 2.2；稳态 < 3.2',
            'IG 用户审美疲劳速度比 FB 更快！频次破 3.0 且 DM 成本上涨 30% 时，立刻上新全新视觉角度的 Reels 或轮播图。',
          ],
        ],
      },
      diagramId: 'ig-metrics-funnel',
      interactiveWidgetId: 'metrics-diagnoser',
      callouts: [
        {
          kind: 'benchmark-note',
          title: '基准数值适用范围声明',
          body: '上表中的点击率（>1.0%–1.2%）、收藏率（>0.3%–0.8%）、单条私信成本（$2–$7 / $6–$18）及有效率（30%–50%）均来自教程实战经验参考值，不可视为所有行业在所有季节的绝对标准。最终是否健康，必须结合你自身产品的客单价、毛利率与算出来的 CPQL（单条有效询盘成本上限）综合判定。',
        },
      ],
    },
    {
      id: 'ch6-stoploss-and-scaling',
      title: '6.2 铁血止损与双引擎扩量纪律',
      paragraphs: [
        '数据看懂之后，最考验执行力的是两件事：亏钱的果断砍掉，赚钱的稳步放大。千万不要一次性把 $80/天的预算翻倍暴拉到 $300/天，那会直接打乱 Meta 机器学习模型导致成本失控。',
      ],
      bullets: [
        '48–72 小时止损线：单条素材耗满目标单条 DM/表单成本的 1.5 倍且 CTR < 0.8%、无收藏无私信，果断关停；单组跑满 3 天有效 B 端成本超红线 50%，直接停组复盘。',
        '纵向温和加钱 + 横向复制：冠军组连续 3 天达标后，每 2–3 天提预算 20%–30%；横向复制至 1%–3% 收藏/私信类似受众、拓展英澳阿联酋等高审美市场，并保持每 2 周至少更新 2 套新视觉轮播 + 2 条新 Reels 对抗审美疲劳。',
      ],
      comparisons: [
        {
          label: '新手暴冲式加预算 vs 专业团队双引擎扩量',
          leftTitle: '错误扩量（预算翻倍暴拉）',
          leftText:
            '看到昨天出了几条好询盘，今天直接把组预算从 $50 暴涨到 $200，系统被迫重新进入学习期去买高价泛流量，次日成本翻倍崩盘。',
          rightTitle: '正确双引擎扩量（温和纵向 + 复制横向）',
          rightText:
            '连续 3 天达标后，每 2–3 天只加 20%–30% 预算（纵向）；同时把冠军素材复制新建到 1%–3% LAL 与其他高审美国家组（横向），每 2 周上新素材防衰减。',
        },
      ],
    },
  ],
  practicalSteps: [
    {
      id: 'ch6-step-columns',
      title: '实操一：在 Ads Manager 配置 IG B2B 专属数据看板列并做每日诊断',
      summary: '5 分钟自定义好数据看板，从此每天早上只看 6 个关键数字就能做完投放决策。',
      steps: [
        {
          stepNumber: 1,
          title: '自定义保存“IG B2B 诊断视图”数据列',
          why: 'Ads Manager 默认视图会隐藏“帖子收藏数（Post Saves）”和精细的链接点击率，看不到最关键的 IG 指标。',
          entryPath: 'Meta Ads Manager 主表格右上角“列（Columns）”下拉菜单 → 自定义列（Customize columns）',
          settings:
            '勾选并按顺序拖动排列以下核心字段，然后点击左下角“保存为预设（Save as preset）”命名为 IG_B2B_View：\n1) Amount spent（已花费）\n2) Impressions（展示次数）\n3) Frequency（频次）\n4) CTR (link click-through rate)（链接点击率）\n5) Post saves（帖子收藏数，可配合计算 Save Rate = Saves ÷ Impressions）\n6) Messaging conversations started（发起私信对话数）\n7) Cost per messaging conversation started（单条私信成本）。',
          expectedResult: '每天打开 Ads Manager 切到 IG_B2B_View，一行数据就能看清点击、收藏、私信成本和频次。',
          verifySuccess: '能够直接用 Excel 或心算出每条素材的 Save Rate（Saves ÷ Impressions × 100%）并与 ManyChat 打标的 Qualified B2B Lead 数量对齐。',
          troubleshooting:
            '如果单条广告拆跑多个版位想看是 Reels 还是 Feed 贡献了更多收藏，点击表格右上角“细分（Breakdown） → 按交付方式（By delivery） → 版位（Placement）”即可拆开看。',
        },
        {
          stepNumber: 2,
          title: '执行 48–72 小时止损与每 2–3 天 +20%–30% 扩量操作',
          why: '用冷冰冰的数字纪律替代情绪化盯盘，保住利润池。',
          entryPath: 'Meta Ads Manager → 广告系列 / 广告组 / 广告开关与预算栏',
          settings:
            '1) 先算出你的单条有效 B 端询盘成本红线（CPQL 上限，如第 7 章包装厂为 $30）；\n2) 每日早会核对：单条素材花满目标 DM 成本 1.5 倍仍 CTR < 0.8% 且零收藏零私信 → 直接关掉该素材开关；\n3) 单广告组跑满 3 天，结合 ManyChat 有效率算出的真实有效 B 端成本超出红线 50%（如超 $45） → 停组复盘；\n4) 达标冠军组连续稳住 3 天后：点击预算右侧编辑铅笔图标，按当前日预算 × 1.25（20%–30% 幅度）上调，同时复制一套到新受众组（如 1%–3% 收藏/私信 Lookalike 或英/澳/阿联酋独立组）。',
          expectedResult: '预算自然向低成本高质量的冠军素材与受众汇聚，且不触发剧烈学习期波动。',
          verifySuccess: '扩量后的第 2–3 天，单条 DM 成本维持在目标区间内波动，没有出现断崖式翻倍。',
          troubleshooting:
            '若发现某条王牌素材跑了两周后频次逼近 3.0 且单条 DM 成本突然暴涨 30%，不要硬加钱挽救！保留原组的同时，立刻把提前备好的 2 套新轮播 + 2 条新 Reels 上传进新测试组接力跑。',
        },
      ],
    },
  ],
  realWorldApplication: {
    scenarioTitle: '指标排雷实战：为什么点赞 200+、点击率 1.5%，却几乎没人发有效 B 端私信？',
    context:
      '一家户外遮阳棚与铝合金凉亭厂家跑 IG 轮播广告 4 天，花掉 $240，发现 CTR 有 1.5% 很不错，但私信只有 8 条且大部分是问“我家后院装一个多少钱”的北美个人房主，有效 B 端只有 1 条，且收藏率仅 0.12%。',
    walkthrough: [
      '诊断 1（看收藏率 0.12% < 0.3%）：说明 4:5 轮播图全是大场景效果图，缺少让设计师、别墅工程商保存的“尺寸规范、型材截面结构与风速承重色卡”，他们看完觉得好看点个赞就走了。',
      '诊断 2（看 DM 有效率 12.5% < 15%）：广告首图和视频前 2 秒没有写明 B2B 批发门槛，引来了大量C端自装房主。',
      '修复落地：在轮播图第 1 张加上“B2B & Contractors Only · MOQ 5 Sets”，第 2–3 张换成“型材壁厚结构图 + 8 种粉末喷涂色卡 + 商用酒店遮阳尺寸对照表”，结尾改为 DM \'CATALOG\' for Trade Price List。一周后收藏率升至 0.68%，有效 B 端占比拉到 40%。',
    ],
    whyItWorks:
      '数据不会骗人：CTR 看首图吸引力，Save Rate 看资料参考价值，Cost per DM 看钩子诱饵，B 端转化率看门槛过滤，Frequency 看素材寿命。顺着漏斗一层层修，问题必定迎刃而解。',
  },
  faq: [
    {
      question: '一条刚上线 12 小时花了 $15 还没出 DM 的素材，要不要马上关掉？',
      cause: '盯盘过度频繁，没给系统留出基本的数据采样窗口。',
      solution:
        '切忌上线几小时就乱关！必须严格遵守 48–72 小时止损原则：至少等到单条素材花费达到你目标单条 DM 成本的 1.5 倍（例如目标 DM 成本 $10，至少花满 $15–$20 且观察完整投放周期），如果此时依然 CTR < 0.8%、零收藏零私信，再果断关停。',
    },
    {
      question: '为什么有时候 CTR 很高（1.8%），但点进来的几乎不发私信（Cost per DM 极高）？',
      cause: '前端画面漂亮吸引了点击，但客户点按钮后不知道发什么能换回什么价值，或者害怕一发消息就被销售骚扰。',
      solution:
        '把泛泛的 Contact us / Learn more 换成极度具体的“利益诱饵 + 低阻力口令”，例如在图文结尾和按钮前明确写明：DM \'CATALOG\' for 2026 Price List & Free Sample Policy（发 CATALOG 立即领取 2026 报价表与免费打样政策），给客户一个立刻发私信的明确回报。',
    },
    {
      question: '我们产品比较单一，每 2 周就要更新 2 套新轮播 + 2 条新 Reels 会不会拍不出那么多花样？',
      cause: '把“更新新素材”理解成每次都要重新研发新产品。',
      solution:
        '不需要换产品，只需换“视觉开场钩子和切入角度”！比如本周拍“开箱+烫金特写”，下两周可以拍“客户真实落地安装对比”、“工厂质检跌落/防水测试”、“色卡质感特写混剪”或“装柜发货第一视角”，对 IG 用户来说这就是全新的视觉刺激。',
    },
  ],
  summary: {
    keyTakeaways: [
      '盯紧 IG B2B 五大参考指标：CTR Link（轮播 >1.2% / Reels >1.0%）、Save Rate（>0.3%–0.8%，优秀 1%+）、Cost per DM（中东/新兴 $2–$7，欧美澳 $6–$18）、有效 B 端率（30%–50%）、频次（冷启动 <2.2，稳态 <3.2）。',
      '记住异常排查口诀：CTR 低改首图/前 2 秒质感；收藏少加色卡/尺寸结构图；点击高不发 DM 给具体口令诱饵；散客多在首屏标 B2B & MOQ；频次破 3 立刻上新。',
      '严格执行 48–72 小时止损红线；冠军组连续 3 天达标后每 2–3 天温和加预算 20%–30%，配合 1%–3% LAL 与多国复制扩量，每 2 周更新 ≥2 轮播 + 2 Reels。',
    ],
    nextStepHint: '最后一步就是把高意向私信变成真金白银的订单！第 7 章教你欧美品牌主最受用的 IG DM 3 步聊天话术，并完整复盘 $2,800 撬动 $54,000 的定制礼盒包装厂 30 天实盘全记录。',
  },
};
