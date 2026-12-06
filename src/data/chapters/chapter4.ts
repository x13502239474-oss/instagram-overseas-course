import { ChapterData } from '../../types/course';

export const chapter4: ChapterData = {
  id: 'ch4',
  number: 4,
  slug: 'ch4-placements-and-dm',
  stageId: 'stage-2',
  title: 'Meta Ads Manager 纯 IG 版位搭建与 DM 自动化配置',
  subtitle: '电脑端手动锁死 4 大 IG 版位、配置 Click-to-IG DM + ManyChat 自动筛客与 6 项上线终检',
  readTimeMinutes: 14,
  deliverable: '在 Ads Manager 搭好纯 IG 版位测试架构，并跑通 24 小时自动过滤散客的 ManyChat 私信流程',
  learningObjectives: [
    '学会在广告组层级关闭自动版位，手动锁死仅投放 IG Feed、Explore、Reels 和 Stories 4 大纯 IG 版位',
    '理解为什么建议将 9:16 竖屏视频组（Reels/Stories）与 4:5 轮播图组（Feed/Explore）分开冷启动',
    '掌握 Click-to-IG DM 目标选择、3 个高频破冰按钮（Icebreakers）设置，以及 ManyChat 自动筛选 B2B 买家的完整工作流',
    '严格执行上线前 6 项 IG 专属终检清单（含关闭 Advantage+ Creative 自动音乐/滤镜/文本改写）',
  ],
  foundations: {
    intro: [
      '很多业务员最怕跑 IG 私信广告的原因有两个：第一是中美/中欧时差——老外半夜发来私信时业务员正在睡觉，早上回复人家早就找别人了；第二是大量问“能不能只买 1 个自用”的个人消费者刷屏，把销售精力消耗殆尽。',
      '这一章我们把最关键的两件工程做扎实：在后台彻底锁定纯 IG 版位避免预算漏去 Facebook，同时接入 ManyChat 自动问答机器人，让你睡觉时也有“24 小时金牌预审助理”帮你秒回客户并过滤掉零售散客。',
    ],
    concepts: [
      {
        term: '手动版位锁定（Manual Placements）',
        enTerm: 'Manual Placements (IG Only)',
        plainExplain:
          '在 Ads Manager 广告组里放弃系统默认的“Advantage+ 自动全版位”，改为人工只勾选 Instagram 下的 4 个位置，把 Facebook、Messenger 和 Audience Network 全部取消打勾。',
        whyItMatters:
          '这是保证每一分钱都精准打在高审美 Instagram 社区的唯一开关，彻底杜绝系统为了便宜曝光把预算偷偷分流给站外垃圾弹窗或无关平台。',
      },
      {
        term: '破冰问题按钮（Icebreakers / FAQ）',
        enTerm: 'IG DM Icebreakers',
        plainExplain:
          '客户点击广告上的 Send Message 弹出私信框时，底部预设好的 3 个可直接点击发送的快捷问题按钮。',
        whyItMatters:
          '大幅降低客户打字成本，不用想“第一句怎么开口”，点一下按钮就能发出如“给我发 2026 批发目录”的标准口令，精准触发机器人工作流。',
      },
      {
        term: 'ManyChat 自动筛客机器人',
        enTerm: 'ManyChat IG Automation',
        plainExplain:
          'Meta 官方认证的 Instagram 私信自动化工具。客户触发特定关键词或点击广告后，自动在 3 秒内用按钮交互提问、发 PDF 画册并打标签。',
        whyItMatters:
          '完美解决跨国时差与个人散客问题：买 1 件的自动礼貌劝退，明确为品牌/项目采购的 B2B 买家自动收齐采购量 + 邮箱/WhatsApp 并推送给业务员早上跟进。',
      },
      {
        term: '进阶赋能型创意（Advantage+ Creative）陷阱',
        enTerm: 'Advantage+ Creative Enhancements',
        plainExplain:
          'Meta 广告上传素材时默认会打开的一些“自动美化”开关，比如自动给你的视频配流行背景音乐、自动加滤镜或自动改写你的广告文案。',
        whyItMatters:
          '如果不关掉这些开关，系统常常会给高级极简工业视频配上土味洗脑电音，或者把精心打磨的英文 B2B 文案改乱，直接毁掉品牌调性。',
      },
    ],
  },
  deepDive: [
    {
      id: 'ch4-manual-placements',
      title: '4.1 强制锁定纯 IG 版位与冷启动拆分架构',
      paragraphs: [
        '在 Meta Ads Manager 中建完广告系列（Campaign）进入广告组（Ad Set）层级时，务必把默认版位改掉：',
      ],
      bullets: [
        '版位手动锁定：在广告组层级关闭自动版位，切换为 手动版位（Manual Placements），取消勾选 Facebook、Messenger 与 Audience Network，仅保留 Instagram Feed（信息流）、Instagram Explore（发现页）、Instagram Reels、Instagram Stories（快拍）。',
        '冷启动拆分建议：Reels/Stories（9:16 竖屏强视频流）与 Feed/Explore（4:5 轮播深度浏览流）用户心态不同，建议预算充足时拆成 2 个独立广告组，分别喂给最匹配的竖屏视频与 4:5 轮播图，转化率远高于混塞一组强行裁剪。',
      ],
      comparisons: [
        {
          label: '混塞一组强行裁剪 vs 按比例拆成 2 组独立投放',
          leftTitle: '把 4:5 图和 9:16 视频混塞在同一广告组',
          leftText:
            '系统会把 4:5 图片硬拉伸/加丑陋上下背景色块塞进 Reels，或者把 9:16 视频在信息流上下裁切掉一半，视觉美感直接毁灭。',
          rightTitle: '拆成 2 组（竖屏组 + 轮播组）各自匹配版位',
          rightText:
            '组 A 只投 Reels + Stories 并喂纯 9:16 视频；组 B 只投 IG Feed + Explore 并喂纯 4:5 轮播图，画幅 100% 满屏匹配，数据对比一目了然。',
        },
      ],
    },
    {
      id: 'ch4-click-to-dm-manychat',
      title: '4.2 Click-to-IG DM（点击发私信）+ ManyChat 24 小时自动筛客 SOP',
      paragraphs: [
        '跑纯 IG 私信广告最大的痛点是时差（欧美买家半夜发来消息，国内业务员在睡觉）以及混入问单件的个人消费者。通过结合 Meta 预设破冰按钮 + ManyChat（Meta 官方认证 IG 自动化工具）可完美实现全自动筛选。',
        '完整自动化链路分为 3 个衔接环节：',
      ],
      bullets: [
        '1. 在 Ads Manager 选对目标：营销目标选 互动（Engagement）→ 消息应用 → 仅勾选 Instagram Direct（或选潜在客户 Leads → 消息）。',
        '2. 设置 3 个高频破冰按钮（Icebreakers / FAQ）：\n  • 1. Send me 2026 Catalog & Price List (Wholesale/B2B)\n  • 2. I need Custom OEM / Logo Quote\n  • 3. What is your MOQ & DDP shipping time?',
        '3. 接入 ManyChat 自动过滤工作流（关键词与广告触发）：\n  • 客户点击广告按钮发出 Catalog → 机器人 3 秒内自动回复亲切问候，并弹出两个快捷按钮追问身份：Are you sourcing for a Brand/Project (B2B) or Personal use?；\n  • 若选 Personal → 礼貌告知工厂最小起订量并结束，不打扰业务员；\n  • 若选 Brand/Project → 自动追问 2 个问题（预计采购量 + 邮箱/WhatsApp）→ 瞬间自动发送精简 PDF 电子画册链接，并自动给该客户打上 Qualified B2B Lead 标签推送给业务员早上第一时间精准跟进！',
      ],
      diagramId: 'dm-manychat-flow',
      callouts: [
        {
          kind: 'scope-note',
          title: '账号权限与地区隐私合规提示',
          body: '① 连接 ManyChat 必须使用已绑定 Facebook 公共主页的 Instagram 商业账号（Business Account），且需在 IG 设置 → 消息和快拍回复 → 消息控制中开启“允许访问消息（Allow access to messages）”。\n② 部分欧洲经济区（EEA）或特定国家受当地隐私法规影响，部分点击发消息（Click-to-DM）广告的转化优化统计或交互按钮展示形式可能存在限制，投放欧洲多国时请留意后台提示并用即时表单或独立站作为补充。',
        },
      ],
    },
    {
      id: 'ch4-prelaunch-checklist',
      title: '4.3 上线前 6 项 IG 专属终检清单',
      paragraphs: [
        '点下绿色 Publish（发布）按钮之前，请花 3 分钟逐条核对以下 6 项 IG 专属终检清单，这能帮你挡掉 90% 的低级失误：',
      ],
      bullets: [
        '1. 核对身份栏（Identity）已准确选定你的 Instagram 商业账号，且已取消勾选所有非 IG 版位。',
        '2. 逐个点击右侧预览窗核查 Reels 与 Stories 的上下安全区，确保文字和 Logo 绝不被顶部账号栏与底部 Send Message 按钮遮挡。',
        '3. 关闭 Advantage+ Creative 中的自动添加音乐、画面滤镜与自动文本改写，守护辛苦拍出的高级视觉调性。',
        '4. 实测发送预览到自己手机 IG，亲手点一次按钮确认 DM 破冰问题与 ManyChat 自动回复无缝触发无卡顿。',
        '5. 确认表单/私信内已写清 B2B / Wholesale / MOQ 门槛词，避免个人散客刷屏。',
        '6. 确认无未授权大牌联名擦边图、无夸张绝对化违禁词，点击 Publish 等待 15 分钟–24 小时审核上线。',
      ],
    },
  ],
  practicalSteps: [
    {
      id: 'ch4-step-campaign',
      title: '实操一：在 Meta Ads Manager 搭建纯 IG 版位 Click-to-DM 广告架构',
      summary: '从新建广告系列到锁死纯 IG 版位、配置 3 个破冰按钮与关闭 Advantage+ Creative 干扰项。',
      steps: [
        {
          stepNumber: 1,
          title: '新建 Engagement（互动）或 Leads（潜在客户）消息广告系列',
          why: '告诉 Meta 算法你要找的是“愿意在 IG 里发私信咨询的买家”，而不是只会点点赞的围观路人。',
          entryPath: '电脑端打开 Meta Ads Manager → 点击绿色“+ 创建（Create）”按钮',
          settings:
            '购买类型选“竞拍（Auction）”；营销目标选择 互动（Engagement） 或 潜在客户（Leads），继续 → 选择“手动设置广告系列（Manual setup）”。若用 ABO（广告组预算优化）进行冷启动测试，先在广告系列层级保持 CBO 关闭。',
          expectedResult: '成功进入广告组（Ad Set）配置界面，左侧导航树呈现 1 个广告系列 + 1 个广告组 + 1 个广告层级。',
          verifySuccess: '确认广告系列目标显示为 Engagement / Leads，没有误选成 Traffic（仅买点击）或 Awareness（纯曝光）。',
          troubleshooting:
            '如果后台界面语言是全英文，可在浏览器左下角 Account settings 中切换界面语言，或对照英文括号里的单词（Engagement / Leads / Messaging apps）核对，切勿只看翻译猜测。',
        },
        {
          stepNumber: 2,
          title: '在广告组层级锁定 Messaging Apps → 仅 IG Direct，并配置纯 IG 手动版位',
          why: '防止预算漏到 Facebook、Messenger 或 Audience Network，同时保证素材 100% 匹配 IG 界面。',
          entryPath: '左侧导航选“广告组（Ad Set）” → “转化位置（Conversion location）” 与 “版位（Placements）”',
          settings:
            '1) 转化位置选“消息应用（Messaging apps）”；\n2) 广告类型选“点击发消息（Click to message）”；\n3) 在“消息应用”勾选框中，取消勾选 Messenger 和 WhatsApp，仅勾选 Instagram（Instagram Direct）；\n4) 下拉到“版位（Placements）”，点击“编辑”切换为 手动版位（Manual Placements）；\n5) 取消勾选 Facebook、Messenger、Audience Network，仅保留 Instagram；\n6) 若本组投 9:16 视频，勾选 Instagram Reels + Instagram Stories；若投 4:5 轮播，勾选 Instagram Feed + Instagram Explore。',
          expectedResult: '右侧预估受众覆盖提示中，版位总数仅显示选中的纯 IG 版位。',
          verifySuccess: '页面中再也看不到任何 Facebook 或 Messenger 的版位勾选框，预估日预算完全聚焦在 IG 上。',
          troubleshooting:
            '如果系统提示“必须保留 Facebook Feed 才能跑某些优化目标”，检查是不是在转化位置里没有把 Messenger 取消勾选。只勾选 Instagram Direct 即可解锁纯 IG 版位。',
        },
        {
          stepNumber: 3,
          title: '在广告层级配齐身份、关闭自动改写并填入 3 个 DM 破冰按钮',
          why: '守住视觉高级感，并让买家不用打字就能一键触发你的 ManyChat 筛选剧本。',
          entryPath: '左侧导航选“广告（Ad）” → 身份（Identity） / 广告创意（Ad creative） / 消息模板（Message template）',
          settings:
            '1) 身份栏：选定你的 Instagram 商业账号；\n2) 上传对应的 9:16 Reels 或 4:5 轮播图，并填入第 3 章写好的英文 B2B 文案；\n3) 在“进阶赋能型创意（Advantage+ creative）”设置中，逐项关闭自动音乐、画面滤镜与自动文本改写；\n4) 在“消息模板（Message template）”选“创建新模板 → 编辑”，依次填入 3 个破冰按钮：\n  • 1. Send me 2026 Catalog & Price List (Wholesale/B2B)\n  • 2. I need Custom OEM / Logo Quote\n  • 3. What is your MOQ & DDP shipping time?；\n5) 在右侧预览窗点击 Reels / Stories / Feed 逐一检查安全区，并用“在 Instagram 上预览（Preview in Instagram）”发送到自己手机实测。',
          expectedResult: '手机 IG 收到一条测试广告通知，点开 Send Message 能弹出 3 个清晰完整的英文破冰按钮。',
          verifySuccess: '自己点击按钮后，文案正常发送且无任何字体被系统底部按钮遮挡。',
          troubleshooting:
            '如果手机收不到广告预览推送，先在手机 IG 登录并确认该 IG 账号已在当前登录的 Meta 个人号控制权限内，稍等 1–2 分钟下拉刷新 IG 动态消息流即可看到带 Sponsored 标签的预览。',
        },
      ],
    },
    {
      id: 'ch4-step-manychat',
      title: '实操二：配置 ManyChat 3 秒自动筛客与发电子画册工作流',
      summary: '在 ManyChat 中搭建“问身份 → 筛掉个人散客 → 收集 B2B 采购量与邮箱 → 自动发 PDF Catalog”的自动化流程。',
      steps: [
        {
          stepNumber: 1,
          title: '连接 IG 商业号并设置广告/关键词触发器（Trigger）',
          why: '确保用户在半夜点击广告按钮发出 CATALOG 时，机器人 3 秒内自动接管对话。',
          entryPath: 'ManyChat 后台 → Settings → Channels → Instagram（授权连接） → Automation → + New Flow',
          settings:
            '在 Flow 起点点击“Add Trigger”：\n1) 添加触发器 User sends a message containing keywords：填入 CATALOG, Price list, Quote, Wholesale, MOQ；\n2) （可选进阶）同步添加 Instagram Ads 触发器，直接绑定你在 Ads Manager 建好的该条广告，实现 100% 精准触发。',
          expectedResult: 'Flow 起点亮起绿色 Active 触发标识，同时覆盖关键词与广告点击进入。',
          verifySuccess: '用个人小号在 IG 给商业号发送单词 CATALOG，3 秒内能收到第一条自动回复。',
          troubleshooting:
            '如果小号发消息没反应，回到 IG App → 设置 → 消息和快拍回复 → 消息控制，检查“允许访问消息（Connected tools / Allow access to messages）”开关是否处于开启状态。',
        },
        {
          stepNumber: 2,
          title: '搭建“B2B vs 个人自用”快捷分流节点并收集采购量与邮箱',
          why: '把占 60%–70% 精力的个人零售散客挡在门外，只把真正有采购量的 B 端买家信息整理好送给业务员。',
          entryPath: 'ManyChat Flow 画布 → 添加 Instagram Message 节点与 Quick Replies / User Input 节点',
          settings:
            '1) 第一条自动回复：亲切问候 + 弹出两个快捷按钮：\n   Question: "Are you sourcing for a Brand/Project (B2B) or Personal use?"\n   Button A: "Brand / Project (B2B)" | Button B: "Personal Use"；\n2) 分支 B（选 Personal Use）：发送礼貌婉拒话术（告知工厂为定制生产，最低起订量如 MOQ 50 pcs，暂不支持单件零售），结束流程不打扰销售；\n3) 分支 A（选 Brand / Project）：使用 User Input（等待用户输入）依次追问两个问题：\n   • Q1：预计首单采购数量（或项目规模）？\n   • Q2：接收完整报价单的邮箱或 WhatsApp 号码？\n4) 用户填完后，立即自动发出精简版 PDF 电子画册在线下载链接，并执行 Action：Add Tag → Qualified B2B Lead + Notify Assignees（通知业务员跟进）。',
          expectedResult: '整个对话流畅自然，从点击广告到拿到电子画册不到 40 秒。',
          verifySuccess: '用个人小号完整走一遍 Brand / Project 分支，能在 ManyChat Contacts 里看到自己被打上 Qualified B2B Lead 标签并成功记录了邮箱与数量。',
          troubleshooting:
            '不要一次性问 5 个以上的问题（如公司全称、网站、税号、目标价、交期全问一遍），买家会嫌烦直接退出！2 个核心问题（采购量 + 邮箱/WhatsApp）是完成率最高的黄金长度。',
        },
      ],
    },
  ],
  realWorldApplication: {
    scenarioTitle: '实盘场景：为什么半夜 3 点的纽约品牌主消息，早上 9 点能直接签样单？',
    context:
      '中美有 12–13 小时时差，国内业务员正常下班休息的时间，正好是美国和欧洲品牌主、设计师刷 IG 找供应商的黄金时段。',
    walkthrough: [
      '凌晨 2:15：纽约某独立护肤品牌主刷到 4:5 磁吸礼盒轮播图，点击 Send Message 按钮选了破冰词 1（2026 Catalog）。',
      '凌晨 2:15:03：ManyChat 3 秒内热情回复并询问 Brand/Project 还是 Personal Use；买家点击 Brand/Project，填下预计首单 500 套和工作邮箱，立刻下载了 8MB 精简 PDF 画册。',
      '早上 9:00：国内业务员上班打开后台，直接看到系统标好的 Qualified B2B Lead（包含对方 IG 主页链接、500 套意向与邮箱），立刻反查对方 IG 主页确认是真实在售品牌，随后直接带针对性 10 秒样品视频切入沟通。',
    ],
    whyItWorks:
      '机器负责“秒级响应 + 过滤散客 + 收集基础资质 + 发基础画册”，人类业务员负责“睡醒后用 10 秒实拍视频精准攻单”。人机配合彻底消除了时差流失和无效内耗。',
  },
  faq: [
    {
      question: 'ManyChat 是不是必须付费才能用？有没有免费版门槛？',
      cause: '担心刚起步就要承担高额第三方软件月费。',
      solution:
        'ManyChat 提供基础免费套餐（通常支持前 1,000 个联系人），足够零基础团队冷启动验证模型；等每天稳定涌入大量私信询盘需要更多高级字段和 CRM 同步时，再按需升级付费版（起步月费通常在十几美元级别）。也可以配合 Meta 原生内置的预设 FAQ/自动化规则做最基础的破冰。',
    },
    {
      question: '如果不小心在广告组里漏取消了 Audience Network 或 Facebook，会有什么后果？',
      cause: '以为“多几个版位曝光没坏处”，顺手保留了默认勾选。',
      solution:
        '一旦保留 Audience Network，算法极容易把大量预算倾泻给各种海外免费小游戏、手电筒 App 里的误触弹窗广告，点击率虚高但 100% 是无效流量；而保留 Facebook 会导致针对 IG 审美做的无大字极简素材在 FB 端跑偏。务必每次上线前第 1 步复查只剩纯 IG 4 个版位。',
    },
    {
      question: '为什么明明在广告层级选了关闭 Advantage+ Creative，发布后预览画面还是看着有点怪？',
      cause: '除了 Advantage+ Creative 外，可能同时存在“多版位自动裁剪”未单独替换尺寸。',
      solution:
        '检查广告素材上传框里，Reels/Stories 是否上传了纯 9:16 竖屏原片，Feed/Explore 是否上传了纯 4:5 图文。确保不同长宽比的素材不要混在同一个广告组里互相强行适配。',
    },
  ],
  summary: {
    keyTakeaways: [
      '在 Ads Manager 广告组务必切换为 Manual Placements（手动版位），取消 FB/Messenger/Audience Network，仅保留 IG Feed、Explore、Reels、Stories。',
      '9:16 视频（Reels/Stories）与 4:5 轮播（Feed/Explore）建议拆成 2 个独立广告组测试，避免画幅强行裁剪。',
      'Engagement/Leads → Messaging Apps → 仅选 IG Direct，配合 3 个明确 B2B 破冰按钮和 ManyChat 自动分流，彻底解决时差与个人散客问题。',
      '上线前严格走完 6 项终检清单：核对身份与纯 IG 版位、查安全区、关掉 Advantage+ Creative 自动音乐/滤镜/改写、手机实测触发、写清 MOQ 门槛、排查违禁元素。',
    ],
    nextStepHint: '广告架构和自动化接待台都搭好了，第 5 章我们将学习如何把广告精准推给欧美与中东的设计师、独立品牌主，并挖出 IG 含金量最高的“收藏过帖子”再营销暖池。',
  },
};
