import { ChapterData } from '../../types/course';

export const chapter1: ChapterData = {
  id: 'ch1',
  number: 1,
  slug: 'ch1-logic-and-products',
  stageId: 'stage-1',
  title: 'Instagram 投流底层逻辑、人群特征与高转化选品',
  subtitle: '厘清 IG 与 FB 混投的本质差异，识别 S/A/B/C 级 B2B 适配品类与三大转化链路',
  readTimeMinutes: 11,
  deliverable: '完成自身产品在 Instagram 的品类适配度评估，并选定最适合的 B2B 转化链路',
  learningObjectives: [
    '理解为什么必须把 Instagram 从 Facebook 全版位混投中“拆出来单独精投”',
    '掌握欧美、中东、澳新 IG 高净值买家的真实画像与“先看主页、再收藏、后私信”的决策习惯',
    '对照 S/A/B/C 四级品类矩阵，判断自家产品适不适合主投 Instagram，以及应该切入什么视觉角度',
    '分清 Click-to-IG DM、IG 即时表单（Instant Form）与独立站转化的适用客单价与账号条件',
  ],
  foundations: {
    intro: [
      '很多人以为“Instagram 和 Facebook 都归 Meta 管，广告都在同一个 Meta 广告管理后台（Ads Manager）里投，所以勾选默认全版位一起跑就行了”。这是外贸 B2B 投流最常见、也最烧钱的误区之一。',
      '在本章中，我们先用零基础也能听懂的语言，拆解 Instagram 用户的真实逛街逻辑——把 IG 想象成一个全球顶级品牌与设计师云集的“线下高级设计展厅”，而不是热闹的大集市。',
    ],
    concepts: [
      {
        term: '版位混投（Advantage+ / 自动全版位）',
        enTerm: 'Automatic Placements',
        plainExplain:
          '让系统自动把同一套图片或视频，同时塞进 Facebook、Instagram、Messenger 和站外联盟网络。看似省事，但两个平台用户的审美标准完全不同。',
        whyItMatters:
          '把 Facebook 上常见的大红大黄促销字海报直接混投给 Instagram 用户，会导致 IG 端划走率极高、预算被快速消耗却几乎没有有效询盘。',
      },
      {
        term: '收藏行为（Save）',
        enTerm: 'Post / Ad Save',
        plainExplain:
          'Instagram 每条帖子右下角都有一个“小书签”图标。用户点一下，就能把这条内容存进自己的灵感收藏夹，方便日后翻出来联系或对照。',
        whyItMatters:
          '对 B2B 买家（尤其是室内设计师、品牌主）来说，点赞只是随手客套，“收藏”才是把你的工厂列入“备选供应商资料库”的真实采购信号。',
      },
      {
        term: 'Instagram 私信（DM）',
        enTerm: 'Direct Message (IG DM)',
        plainExplain:
          'Instagram 内置的即时聊天工具，类似微信私聊，可以直接发文字、图片、10 秒小视频和参考链接。',
        whyItMatters:
          '欧美和中东年轻一代品牌主、买手和设计师极度习惯在 IG DM 里直接甩参考图、问最小起订量（MOQ）和索要样品，回复率往往比冷冰冰发邮件或填长表单高出 2–3 倍。',
      },
      {
        term: '独立品牌主（DTC / Shopify 创始人）',
        enTerm: 'Direct-to-Consumer Brand Founder',
        plainExplain:
          '直接面向海外消费者经营自己独立电商品牌的老板或团队，他们通常没有庞大的传统采购部，自己就在 IG 上找包装、找面料、找代工厂。',
        whyItMatters:
          '这类买家看重品质、定制灵活性（低 MOQ）与视觉高级感，对价格敏感度低于传统批发商，一旦合作成功复购率极高。',
      },
    ],
  },
  deepDive: [
    {
      id: 'ch1-split-ig-from-fb',
      title: '1.1 为什么必须把 Instagram 从 Facebook 混投中“拆出来单独精投”？',
      paragraphs: [
        '许多外贸投手习惯在 Meta 后台直接默认勾选“进阶赋能型全版位”，把同一套大红大黄促销图同时推给 Facebook 和 Instagram，结果 IG 版位烧钱极快却几乎零有效询盘。',
        '之所以必须拆开单独精投，是因为 Instagram 与 Facebook 两大平台生态存在三重根本差异：',
      ],
      bullets: [
        '1. 买家结构与审美阈值截然不同：Facebook 偏向传统重工、大龄贸易商与新兴市场大众；而 Instagram（尤其在美、英、澳、加、西欧、阿联酋、沙特）高度聚集 25–48 岁的独立品牌主（DTC/Shopify 创始人）、室内建筑设计师、精品酒店采购、时尚买手店老板与医美/餐饮店主。他们对视觉粗糙、牛皮癣贴字的广告极其反感，划走率极高。',
        '2. 独特的主页查证与“收藏（Save）”行为：IG 买家看到惊艳的产品或工厂工艺视频后，第一步往往不是立刻填表，而是先点进你的 IG 主页扫一眼九宫格调性，然后点击右下角“书签”收藏帖子，等有项目或备货需求时再发私信（DM）联系。',
        '3. 天然的“私信即商业沟通”土壤：欧美与中东年轻一代品牌主和设计师极度习惯直接在 Instagram DM（Direct Message）里发参考图、问起订量、要样品——比冷冰冰填表和发邮件回复率高出 2–3 倍。',
      ],
      diagramId: 'ig-vs-fb-ecosystem',
      comparisons: [
        {
          label: '核心维度对比：Facebook 混投 vs Instagram 单独精投',
          leftTitle: 'Facebook 传统混投逻辑',
          leftText:
            '偏向传统贸易商与大众人群，常使用高饱和度大字报、直接压价格促销；用户习惯看图填表单，但 IG 端看见大字报会直接划走。',
          rightTitle: 'Instagram 单独精投逻辑',
          rightText:
            '聚焦 25–48 岁高审美品牌主、设计师与精品买手；依赖自然光质感实拍 + 干净主页九宫格背书 + 收藏沉淀 + IG 私信（DM）深度破冰。',
        },
      ],
      callouts: [
        {
          kind: 'scope-note',
          title: '地区与行业人群差异提示',
          body: '上述高净值设计师与 DTC 品牌主密集特征，主要集中在欧美（美/加/英/西欧）、澳新与中东高端市场（阿联酋/沙特等）。不同国家和行业的 IG 活跃年龄与消费偏好会有差异，实操时需按目标国重新拆分组别。',
        },
      ],
    },
    {
      id: 'ch1-product-matrix',
      title: '1.2 哪些外贸与 B2B 品类在 Instagram 转化最强？（S/A/B/C 适配度矩阵）',
      paragraphs: [
        '并不是所有外贸产品都适合在 Instagram 上砸广告。Instagram 是一个高度依赖“看一眼就觉得高级”的视觉社区。选对品类并找准切入角度，往往决定投流是亏钱还是爆单。',
        '以下为经过外贸实盘验证的 Instagram B2B 品类适配度矩阵，请在投流前先给自己的产品对号入座：',
      ],
      table: {
        caption: 'Instagram 外贸与 B2B 品类适配度矩阵',
        headers: ['适配等级', '典型外贸/B2B 行业与产品', '核心爆发原因与切入角度'],
        rows: [
          [
            'S 级（绝对王者）',
            '高端建材与建筑装饰（极简系统门窗、微水泥、大理石岩板、木饰面、智能灯具）、商业/酒店/别墅定制家具、高端定制包装礼盒（美妆/珠宝/咖啡包装）、服装/运动服/首饰/美妆 OEM & ODM、美容院商用仪器',
            '产品本身具备极强美学表达与“空间/开箱/质感”吸引力，精准击中设计师、品牌主与沙龙老板的采购刚需。',
          ],
          [
            'A 级（非常适合）',
            '户外庭院与露营定制（遮阳棚、户外家具、充气艇）、宠物高端用品代工、精品咖啡机与网红餐饮设备、消费电子与时尚 3C 配件、汽车改装件',
            '适合用 4:5 高清细节轮播 + 15 秒实景使用 Reels 展示高级工艺，吸引海外中小品牌与垂直分销商。',
          ],
          [
            'B 级（辅助配合）',
            '小型创意加工设备（激光雕刻机、UV 打印机、咖啡烘焙机）、商业展柜与道具',
            '重点展示“这台机器做出来的精美成品”而非枯燥机身参数，同样能在 IG 吸引大量海外创业工作室老板。',
          ],
          [
            'C 级（不建议主投）',
            '灰黑笨重型传统矿山/农用重机、无外观展示价值的化工原料与基础紧固件',
            '缺乏视觉美感与 IG 人群契合度，建议主攻 YouTube、Google 搜索或 Facebook 垂直组。',
          ],
        ],
      },
      callouts: [
        {
          kind: 'tip',
          title: 'B 级设备厂家的破局心法：卖“成品画面”而不是卖“铁疙瘩”',
          body: '如果你的产品是激光雕刻机或 UV 打印机，千万不要只拍一台灰黑色机器的铭牌参数。拍它“10 秒在胡桃木或皮革上精雕出精致品牌 Logo”的治愈过程，就能立刻吸引大批海外手作工作室和定制礼品老板。',
        },
      ],
    },
    {
      id: 'ch1-conversion-funnels',
      title: '1.3 Instagram B2B 三大核心转化链路选型',
      paragraphs: [
        '在 Meta 广告后台新建广告时，最关键的一步是决定“用户点击广告后去哪里联系你”。Instagram B2B 投流主要有三条主力转化链路，各自对应不同的客单价和团队承接能力：',
      ],
      bullets: [
        '1. Click-to-Instagram DM（点击直连 IG 私信 — 王牌主力）：用户点 Send Message 直接弹出 IG 私信框触发预设破冰问题，搭配 ManyChat 自动化筛选机器人，既保留零阻力高回复率，又能自动问出采购量、公司名和邮箱，综合有效成本最优。',
        '2. Instagram Instant Form（站内高意向即时表单）：适合客单价超 $15,000、需要客户填写项目面积/预算/图纸需求的欧美工程类与大型 OEM 业务（务必开 Higher Intent 模式 + 2–3 个单选筛选题，提高表单门槛）。',
        '3. Website Conversions（独立站转化）：适合拥有极高视觉水准独立站（Lookbook 风格 + 清晰 MOQ/案例展示）并配齐 Meta Pixel + CAPI（转化 API）的成熟出海品牌。',
      ],
      callouts: [
        {
          kind: 'warning',
          title: '新手慎用“主页访问（Profile Visits）”作为核心广告目标',
          body: '虽然 IG 买家会看主页，但绝对不要直接把广告优化目标设为“主页访问”。这个目标只会让系统去买大量“纯好奇点进来看一眼就走”的廉价看客，很难产出直接的 B2B 询盘。',
        },
        {
          kind: 'scope-note',
          title: '功能权限与地区差异说明',
          body: '部分自动化私信接口与即时表单样式在不同国家/地区（如欧盟 EEA 地区受隐私合规影响，部分消息优化功能可能受限）或不同广告账号主体下展示名称略有差异。实际搭建时请以你当前广告账户后台可见选项为准。',
        },
      ],
    },
  ],
  practicalSteps: [
    {
      id: 'ch1-step-audit',
      title: '实操任务：5 分钟完成你的 IG 品类适配度与转化链路定型',
      summary: '在花出一分钱广告费之前，先按这 3 步确定自己产品在 IG 的切入角度和承接路径。',
      steps: [
        {
          stepNumber: 1,
          title: '对照 S/A/B/C 矩阵锁定视觉卖点',
          why: '避免把在工厂里看似厉害、但老外滑手机根本看不懂的“冷冰冰参数”直接拿去拍视频，导致浪费预算。',
          entryPath: '团队内部选品会 / 本章 1.2 适配度矩阵表',
          settings:
            '1) 若属 S/A 级：列出 3 个最有“空间效果/开箱质感/细节工艺”的爆款；2) 若属 B 级设备：列出 3 种该设备能加工出的高颜值成品；3) 若属 C 级重工/原料：停止重金主投 IG，改去布局 YouTube/Google 搜索。',
          expectedResult: '明确写出 1–3 款首推主力的“IG 视觉卖点清单”（例如：磁吸礼盒烫金细节 + 自然光开箱手感）。',
          verifySuccess: '把你想拍的画面口述给非本行业的同事听，对方能立刻脑补出“看起来很贵、很精致”的画面，即算过关。',
          troubleshooting:
            '若产品外观确实普通但下游成品很好看（如高端面料、五金配件），切忌只拍原料堆料，务必展示“成品应用场景 + 近景质感”。',
        },
        {
          stepNumber: 2,
          title: '根据客单价与网站基建选定唯一主攻转化链路',
          why: '零基础团队如果同时开私信、表单、独立站三个目标分散预算，每个广告组都攒不够转化样本。',
          entryPath: '本章 1.3 三大转化链路决策树',
          settings:
            '1) 定制包装、服装/首饰 OEM、中小建材配件：首选 Click-to-IG DM + ManyChat；2) 客单价 > $15,000 工程/大型定制设备：首选 Instant Form（开 Higher Intent 更高意向模式 + 2–3 个单选筛选题）；3) 已有精美 Lookbook 独立站且已装好 Meta Pixel + CAPI：可选 Website Conversions。',
          expectedResult: '确立冷启动期唯一的“核心转化事件”，并同步准备好对应的承接工具（ManyChat 流程或即时表单问卷）。',
          verifySuccess: '能够明确回答：客户点广告后第 1 秒看到什么？第 1 分钟怎么留下邮箱或采购量？',
          troubleshooting:
            '如果公司官网是几年前的老旧传统企业站、手机打开极慢，千万不要选“独立站转化”，直接改用 Click-to-IG DM 或站内即时表单，成交率更高。',
        },
      ],
    },
  ],
  realWorldApplication: {
    scenarioTitle: '案例对比：同样卖“定制包装”，为什么大字海报亏钱而开箱质感爆单？',
    context:
      '广东某定制礼盒包装厂最初和做传统批发的同行一样，用“大红底色 + 黄色粗体字写 Factory Direct Price 20% OFF”的图片，同时勾选 Facebook 和 Instagram 全版位投放。结果 Instagram 每天消耗预算飞快，却只有几个路人点赞，连一条品牌方的有效私信都没有。',
    walkthrough: [
      '第一步（拆分版位）：团队把 Instagram 从混投广告里拆出来，只针对美、英、澳、阿联酋 25–55 岁人群单独建组。',
      '第二步（切换视觉角度）：去掉大红大黄促销贴字，改拍自然光下“设计师拆开丝绒磁吸礼盒 + 烫金 Logo 特写”的 15 秒竖屏视频，以及带材质色卡和尺寸信息的 4:5 轮播图。',
      '第三步（改用 Click-to-IG DM）：把转化目标从瞎逛的“主页访问”改为“点击发 IG 私信”，让看中礼盒质感的美国护肤品牌创始人直接点击 Send Message 索要样盒目录。',
    ],
    whyItWorks:
      'Instagram 上的独立品牌主和设计师先看审美，再看主页九宫格，接着收藏帖子，最后用最顺手的 DM 发来参考图和采购量。顺应了 IG 的原生习惯，获客成本才有可能降下来。',
  },
  faq: [
    {
      question: '我们厂有 Facebook 广告在跑，能不能直接复用 FB 的素材去投 IG？',
      cause: '把两个平台的受众习惯混为一谈。FB 上偏直接的促销贴字在 IG 会显得廉价，拉低品牌可信度。',
      solution:
        '同一件产品可以投两个平台，但务必为 IG 单独制作干净的无衬线英文字幕（文字占比 ≤ 15%）、自然光质感画面，并在 Ads Manager 中将 IG 与 FB 拆开监测数据。',
    },
    {
      question: '我们没有英文官网，能不能做 Instagram 投流？',
      cause: '误以为做海外投流必须先花几万块建独立站。',
      solution:
        '完全可以！Instagram 最强的主力转化链路就是 Click-to-IG DM（点击直连 IG 私信）和站内 Instant Form（即时表单），客户不需要跳转外部网站就能完成提问和留资，只需先把 IG 主页门面和 PDF 电子画册准备好即可。',
    },
    {
      question: '客单价很高（比如 $20,000 以上的酒店工程家具），DM 私信会不会太儿戏？',
      cause: '担心高客单工程甲方不习惯在聊天框里敲字填长需求。',
      solution:
        '客单价超过 $15,000 的大型工程或大型 OEM 业务，可以优先使用 Instagram Instant Form（开启 Higher Intent 更高意向滑块确认 + 2–3 道项目面积/预算/图纸单选筛选题），或者先用 DM 破冰索要邮箱，再切入正式邮件发带图方案。',
    },
  ],
  summary: {
    keyTakeaways: [
      '不要在 Meta 后台用全版位把 FB 的粗糙大字图混投给 IG：IG 聚集了 25–48 岁高审美品牌主、设计师与精品买手。',
      'IG 买家典型路径是“看质感素材 → 查主页九宫格 → 点书签收藏（Save）→ 用 DM 沟通采购”。',
      'S 级视觉美学品类（高端建材软装、定制礼盒、服装/美妆/首饰 OEM、美容仪器）在 IG 爆发力最强；C 级重工灰黑机械不建议主投 IG。',
      'B2B 主力转化链路首选 Click-to-IG DM（配合 ManyChat），高客单工程选 Instant Form（Higher Intent），不要用 Profile Visits 买无效流量。',
    ],
    nextStepHint: '第 2 章将带你避开手机端 Boost Post 30% 苹果税大坑，并手把手完成 IG 商业账号绑定与九宫格门面装修。',
  },
};
