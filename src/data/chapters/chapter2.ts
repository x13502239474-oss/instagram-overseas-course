import { ChapterData } from '../../types/course';

export const chapter2: ChapterData = {
  id: 'ch2',
  number: 2,
  slug: 'ch2-account-and-grid',
  stageId: 'stage-1',
  title: 'Instagram 专业账号搭建、九宫格门面与资产绑定',
  subtitle: '彻底避开手机 Boost 30% 苹果税陷阱，完成商业号切换、BM 绑定与高转化九宫格装修',
  readTimeMinutes: 13,
  deliverable: '拥有一个无苹果税扣费、已完成 BM 授权、配齐 5 大 Highlights 与 9–12 条精选帖子的 B2B 专业主页',
  learningObjectives: [
    '彻底搞懂为什么严禁在 iPhone App 内点击 Boost Post（避开 30% 苹果通道费与简陋定向）',
    '学会在手机端把账号切换为“商业账号（Business Account）”，并在电脑端完成 Meta BM 企业资产绑定',
    '掌握高转化 B2B 主页的 5 大模块标准：@用户名与大词、3 行结构 Bio、Link in Bio 外链、5 大精选故事、前 9 宫格 + 3 条置顶',
    '了解 2025–2026 年 IG 主页网格已逐步转为 3:4 竖版预览的最新变化，避免帖子封面关键文字被裁切',
  ],
  foundations: {
    intro: [
      '在 Instagram 上，“广告只是把买家吸引到门口的传单，而你的 IG 主页就是你的移动端官网首页”。哪怕你的视频拍得再高级，只要买家点进主页看到一片杂乱、昏暗、像空壳小号，信任感瞬间清零。',
      '同时，新手在开始投钱之前，最容易在手机上随手点下“速推帖子（Boost Post）”，一开局就白白蒸发 30% 的预算。这一章我们先把账户底座和门面一次搭牢。',
    ],
    concepts: [
      {
        term: '一键速推（Boost Post）与 30% 苹果税',
        enTerm: 'iOS In-App Boost Fee',
        plainExplain:
          '直接在手机 Instagram App 的帖子右下角点击蓝色“Boost Post / 速推”按钮投钱。在 iPhone（iOS）App 内充值，苹果应用商店会当作应用内购直接抽走 30% 手续费。',
        whyItMatters:
          '充 $1,000 还没开始跑广告就先没了 $300，而且 Boost 只能选极其简陋的受众，无法配置高意向表单、无法精确过滤低质地区、也无法绑定转化数据。',
      },
      {
        term: '商业账号（Business Account）',
        enTerm: 'Instagram Business Account',
        plainExplain:
          'Instagram 专业账号分为“创作者号（Creator）”和“商业号（Business）”。做外贸工厂与品牌 B2B，必须切换为商业账号。',
        whyItMatters:
          '只有商业账号才完整支持外部 API 接入（如连接 ManyChat 自动私信机器人）、主页直接展示业务联系按钮，以及稳定的企业广告资产授权与数据洞察。',
      },
      {
        term: 'Meta Business Manager（BM）',
        enTerm: 'Meta Business Portfolio / Manager',
        plainExplain:
          'Meta 官方给企业用的“总控大管家后台”，用来统一管理公司的 Facebook 主页、Instagram 商业号、广告账户（比如国内代理商开的企业广告户）以及员工权限。',
        whyItMatters:
          '在电脑端把 IG 账号挂进公司 BM 并分配给企业广告账户，才能 100% 绕开苹果税、用正规企业户跑全球精准投流，且员工离职不会带走公司资产。',
      },
      {
        term: '精选故事（Highlights）',
        enTerm: 'Instagram Story Highlights',
        plainExplain:
          '普通快拍（Stories）24 小时后会消失，但你可以把它们归类存成主页简介正下方那一排“圆形图标合集”，一直固定展示在首屏。',
        whyItMatters:
          '对 B2B 买家来说，这就是最省时的“厂房验厂与目录快捷导航”——点进头像下方 5 个圆圈，30 秒看遍你的车间、目录、海外案例、好评和装柜实拍。',
      },
    ],
  },
  deepDive: [
    {
      id: 'ch2-no-boost-trap',
      title: '2.1 新手第一大坑：严禁在手机 App 点 Boost Post（一键速推）！',
      paragraphs: [
        '很多老板刚注册好 IG，发了几张产品图，看见帖子下面有个显眼的蓝色 Boost Post（速推帖子）按钮，觉得点一下就能花钱买流量，非常方便。但这是外贸 IG 投流的第一大深坑：',
      ],
      bullets: [
        '1. 白白多交 30% 苹果服务税：如果你在 iPhone 端 Instagram App 内直接点击 Boost 充值投流，苹果 App Store 会直接抽取 30% 通道费！$1,000 预算还没开跑就先蒸发 $300。',
        '2. 缺失核心转化优化目标：Boost 只能粗放选“更多主页访问/消息/网站访问”，无法绑定精细的 Pixel 表单转化事件、无法配置高意向即时表单、无法关闭低质版位。',
        '3. 受众定向极其简陋：无法精细排除低质地区、无法调用自定义客户名单与 1% 类似受众。',
      ],
      callouts: [
        {
          kind: 'warning',
          title: '唯一正确姿势：100% 在电脑浏览器登录 Meta Ads Manager（企业户）',
          body: '零苹果税且解锁全部精准定向与转化算法！如果你想在电脑端推广某条已经发在 IG 主页上的优质帖子，只需在 Ads Manager 广告层级选择“使用现有帖子（Use Existing Post）”即可，既保住原帖赞评收藏，又完全不交 30% 通道费。',
        },
        {
          kind: 'verified-2026',
          title: '2025–2026 平台规则核实：iOS 端内购 Boost 仍收 30% 费用',
          body: '截至 2025–2026 年，通过 iOS 版 Instagram 或 Facebook App 直接购买 Boost 仍适用苹果应用内购 30% 服务费规则。若确实需要在手机上操作，也必须通过浏览器登录 Ads Manager / 网页端或提前在电脑端预充广告账户余额，切勿在 iOS App 内直接付款速推。',
        },
      ],
    },
    {
      id: 'ch2-business-bm-binding',
      title: '2.2 切换专业账号与 BM 企业资产无缝绑定',
      paragraphs: [
        '搭建正规投流底座，只需做好三件事：切换商业账号、绑定进公司 BM、并与基础 Facebook 公共主页关联。',
        '注意：即便你的目标客户 100% 只活跃在 Instagram，也建议在 BM 中保留一个干净基础的 Facebook 公共主页与你的 IG 商业号绑定——之后在 Ads Manager 投放时，再把版位手动锁死为“仅 Instagram”即可，这样最稳定、功能权限最齐全。',
      ],
      callouts: [
        {
          kind: 'scope-note',
          title: '商业账号 vs 创作者账号权限边界',
          body: '请务必选“商业账号（Business）”而非“创作者（Creator）”。部分第三方自动化私信工具（如 ManyChat 的完整商业 API 触发器）与企业广告资产授权在创作者号上会受限或不稳定。',
        },
      ],
    },
    {
      id: 'ch2-profile-grid-sop',
      title: '2.3 高转化 IG 主页门面与“视觉九宫格”装修 SOP',
      paragraphs: [
        '在 IG 上，主页第一屏（Bio + 精选故事 + 前 9 宫格帖子）就是你的移动端官网首页。投流前务必按以下 5 大模块标准打磨完毕，绝不能用“空壳号”或随手拍的昏暗杂乱车间照直接开广告：',
      ],
      table: {
        caption: '高转化 IG B2B 主页门面 5 大模块装修标准',
        headers: ['门面模块', '高转化 B2B 黄金配置标准', '避坑要点'],
        rows: [
          [
            '名称与 @用户名',
            'Handle 简洁易记（如 @lumenstudio_lighting）；名称栏嵌入核心大词（如 Lumen | Architectural Lighting Factory），自带 IG 站内搜索流量',
            '切忌用一长串下划线、数字或生硬拼音厂名',
          ],
          [
            'Bio 简介（150 字内）',
            '三行清晰结构：\n第 1 行：源头定位（Direct Factory Since 2011 · ISO/CE）\n第 2 行：核心价值（Custom OEM/ODM · Low MOQ · Global DDP）\n第 3 行：行动指令（👇 DM \'CATALOG\' for 2026 Price List）',
            '避免密密麻麻写成一整段小作文，不放无意义的鸡汤口号',
          ],
          [
            '唯一外链 (Link in Bio)',
            '放专属精简转化页或 Linktree（内含 3 个按钮：Download 2026 Catalog / Get Custom Quote / WhatsApp Direct）',
            '不要直接甩一个手机端打开极慢、排版错乱的传统电脑版官网首页',
          ],
          [
            'Highlights 精选故事\n（5 大必设圆形图标）',
            '使用统一品牌色扁平图标，固定设置 5 个板块：① Factory（车间实拍） ② Catalog（爆款合集） ③ Projects（海外落地案例） ④ Reviews（客户开箱好评） ⑤ Shipping（包装装柜实景）',
            '零散乱拍、无封面图标的精选故事会瞬间拉低工厂档次',
          ],
          [
            '前 9 宫格 + 3 条置顶\n(Pinned Posts)',
            '投流前至少发满 9–12 条高质量统一色调帖子，并置顶最核心的 3 条：\n• 置顶 1：30 秒工厂实力与产线全貌 Reels\n• 置顶 2：核心产品线 + MOQ/定制流程 4:5 轮播\n• 置顶 3：欧美/中东代表性客户落地案例合集',
            '严禁空壳号或发满随手乱拍的昏暗杂乱车间照直接开广告',
          ],
        ],
      },
      diagramId: 'ig-profile-wireframe',
      callouts: [
        {
          kind: 'verified-2026',
          title: '2025–2026 界面更新核实：主页网格已变为 3:4 竖版 & Bio 原生支持最多 5 个外链',
          body: '① 主页网格比例变化：Instagram 已陆续将个人/商业主页九宫格预览从过去的 1:1 正方形调整为 3:4 竖版矩形（约 1080×1440 比例），这意味着 4:5 信息流帖子在主页网格中上下边缘会被轻微裁切。制作九宫格封面图时，务必把标题和核心产品放在画面居中安全区！\n② 外链入口变化：新版 IG 已支持在 Bio 栏原生添加最多 5 个外部链接，你既可以使用 Linktree 聚合页，也可以直接在原生多链接中放置 Catalog 与 WhatsApp 直链。',
        },
      ],
    },
  ],
  practicalSteps: [
    {
      id: 'ch2-step-account',
      title: '实操一：切换商业账号并完成 Meta BM 企业资产绑定',
      summary: '打通 IG 商业号与公司 BM、企业广告账户的授权链路，从此告别 30% 苹果税。',
      steps: [
        {
          stepNumber: 1,
          title: '在 Instagram App 将账号切换为商业账号（Business Account）',
          why: '普通个人号与创作者号无法顺畅使用完整商业数据洞察、行业联系按钮及 ManyChat 官方自动化接口。',
          entryPath: 'Instagram App 右下角个人主页 → 右上角三条横线菜单（≡） → 设置与隐私（Settings and privacy） → 账号类型和工具（Account type and tools）',
          settings:
            '点击“切换为专业账号（Switch to professional account）” → 选择最符合你工厂的行业类别（如 Manufacturer / Home Decor / Packaging 等，可选择是否公开展示） → 在“创作者 vs 商家”中坚定选择 商家 / 商业（Business）。',
          expectedResult: '主页头像下方出现行业标签，并多出“专业仪表盘（Professional dashboard）”与“联系（Contact）”按钮。',
          verifySuccess: '进入“编辑个人资料（Edit profile）”时，能看到“公开商业信息（Public business information）”下的联系方式与类别设置。',
          troubleshooting:
            '若提示“当前已是专业账号但不确定是创作者还是商业号”，在“账号类型和工具”里点击“切换账号类型”，确认当前激活状态为 Business。',
        },
        {
          stepNumber: 2,
          title: '在电脑端 Meta BM 添加 Instagram 账号并分配给企业广告账户',
          why: '只有通过电脑端 BM 授权给国内代理商开立的企业广告账户，才能在 Ads Manager 零苹果税投流并解锁全部优化目标。',
          entryPath: '电脑浏览器打开 business.facebook.com → 左下角“设置 / 业务设置（Business Settings）” → 左侧栏“账号（Accounts）” → “Instagram 账号（Instagram accounts）”',
          settings:
            '1) 点击蓝色“添加（Add）”按钮 → 点击“关联你的 Instagram 账号（Connect your Instagram account）” → 在弹窗中输入 IG 账号密码登录授权；\n2) 添加成功后，点击该 IG 账号 → 在右侧“分配人员（Assign people）”勾选运营管理员并开启全部控制权限；\n3) 切换到“已关联的资产（Connected assets）” → 勾选你的公司企业广告账户并保存。',
          expectedResult: '在 BM 的 Instagram 账号列表中看到你的 IG 头像与用户名，且“已关联的资产”下正确显示你的企业广告账户 ID。',
          verifySuccess: '打开 Meta Ads Manager 新建广告并进入最末层“广告（Ad）”编辑页时，在“身份（Identity）”的 Instagram 账号下拉菜单中能直接选中该账号。',
          troubleshooting:
            '若绑定时提示“该 IG 账号已被另一个未知 BM 占用”，通常是因为以前员工在手机端乱绑定过 FB 主页。先在 IG App 的“账号中心（Accounts Center）”检查已关联资产，解除旧个人主页关联后再在公司 BM 重新绑定。',
        },
        {
          stepNumber: 3,
          title: '关联公司基础 Facebook 公共主页',
          why: '在 Meta 生态中，IG 商业号配合干净的 FB 公共主页绑定，能确保 Instant Form、Pixel 事件与 ManyChat 授权最完整无报错。',
          entryPath: 'BM 业务设置 → 账号 → 公共主页（Pages） → 选中公司主页（或新建一个干净基础页） → 查看关联的 IG',
          settings:
            '按照向导确认 FB 公共主页与 IG 商业账号绑定为同一套公司资产。即使客户只在 IG 活跃，也保持此基础绑定即可。',
          expectedResult: 'FB 公共主页设置里的“已关联账号”显示 IG 已连接；后续在 Ads Manager 投流时只需手动关闭 FB 版位即可做到纯 IG 投放。',
          verifySuccess: '登录 ManyChat 选择连接 Instagram 时，系统能够顺利读取并授权你的 IG 商业号。',
          troubleshooting:
            '若提示权限不足，确认你的个人 FB 账号同时拥有该 FB 公共主页的“完全控制权（Full control）”。',
        },
      ],
    },
    {
      id: 'ch2-step-storefront',
      title: '实操二：按 B2B 黄金标准装修主页 Bio、Highlights 与九宫格',
      summary: '在开第一条广告前，把 IG 主页改造成让欧美品牌主和设计师看一眼就想发私信的专业门面。',
      steps: [
        {
          stepNumber: 1,
          title: '重写 Handle 用户名、名称大词与 3 行结构 Bio',
          why: '名称栏自带 IG 站内搜索权重；3 行清晰 Bio 让买家 3 秒看懂“你是源头工厂、能定制、怎么联系你”。',
          entryPath: 'IG App 主页 → 编辑个人资料（Edit profile）',
          settings:
            '1) 用户名（Username）：改成简短英文品牌词（如 @lumenstudio_lighting），去掉乱七八糟的数字和长串拼音；\n2) 名称（Name）：填入“品牌名 | 核心英文行业大词”（如 Lumen | Architectural Lighting Factory）；\n3) 个人简介（Bio，150 字符内）：严格分 3 行填写——第 1 行写源头定位（Direct Factory Since 2011 · ISO/CE），第 2 行写核心价值（Custom OEM/ODM · Low MOQ · Global DDP），第 3 行写行动指令（👇 DM \'CATALOG\' for 2026 Price List）；\n4) 链接（Links）：放入专属精简转化页或 Linktree（内含 3 个按钮：Download 2026 Catalog / Get Custom Quote / WhatsApp Direct）。',
          expectedResult: '主页顶部呈现清爽三行英文简介与明确行动号召，外链在手机浏览器秒开不卡顿。',
          verifySuccess: '用手机退出账号或让同事访问你的主页，不下滑屏幕就能完整看清你是做什么的、起订门槛与联系动作。',
          troubleshooting:
            '如果 Bio 总是保存失败或被折叠，检查是否超过 150 字符限制，或者包含了过多特殊符号/换行，精简多余修饰词即可。',
        },
        {
          stepNumber: 2,
          title: '上线统一品牌色的 5 大 Highlights 精选故事',
          why: '把关键验厂信息（车间、目录、工程案例、评价、发货）固定在首屏圆圈里，大幅缩短买家信任决策时间。',
          entryPath: 'IG App 主页 → 先发布对应实拍快拍（Story） → 点击快拍右下角“Highlight（精选）” → 新建合集 → 长按合集“编辑精选（Edit Highlight）”换统一封面图',
          settings:
            '固定设置这 5 个板块并换上统一品牌色扁平图标封面：\n① Factory（车间实拍）\n② Catalog（爆款合集）\n③ Projects（海外落地案例）\n④ Reviews（客户开箱好评）\n⑤ Shipping（包装装柜实景）。',
          expectedResult: 'Bio 下方整齐排列 5 个极简统一的圆形图标，点击任意一个都能看到真实的工厂与客户画面。',
          verifySuccess: '5 个圈圈排列在手机首屏一行内，标题简短不换行截断，封面风格高度统一。',
          troubleshooting:
            '没有设计团队怎么做扁平图标？可用 Canva 搜“Instagram Highlight Icons Minimal”，选 5 个同色系图标导出上传到主页封面即可（无需发成公开快拍）。',
        },
        {
          stepNumber: 3,
          title: '铺满 9–12 条高质量帖子并设置 3 条置顶（Pin）',
          why: '买家从广告点进主页时，第一眼扫的就是前 3 行九宫格（尤其是顶排 3 条置顶）。',
          entryPath: 'IG App 主页发布内容 → 打开要置顶的帖子 → 点击右上角三个点（...） → 选择“在个人主页置顶（Pin to your profile）”',
          settings:
            '发满至少 9–12 条统一自然光色调的高质帖子，然后按顺序置顶最重要的 3 条：\n• 置顶 1：30 秒工厂实力与产线全貌 Reels\n• 置顶 2：核心产品线 + MOQ/定制流程 4:5 轮播\n• 置顶 3：欧美/中东代表性客户落地案例合集。\n注意画面核心文字和 Logo 尽量放在居中安全区，避免在 3:4 网格预览时上下被切。',
          expectedResult: '主页前三格出现带“图钉”图标的 3 条王牌置顶帖，整体 9–12 宫格色调干净统一。',
          verifySuccess: '从另一个 IG 账号访问你的主页，前 3 条置顶清晰展示工厂实力、产品定制规则与海外案例，无昏暗杂乱废图。',
          troubleshooting:
            '如果早年发过很多乱七八糟的杂乱测试图，不要直接全删（容易触发风控），逐条点击右上角菜单选择“存档（Archive）”隐藏即可。',
        },
      ],
    },
  ],
  realWorldApplication: {
    scenarioTitle: '装修前后对比：一家灯具厂如何用 1 天时间省下 30% 冤枉钱并翻倍主页私信率？',
    context:
      '佛山某建筑装饰灯具厂原先用 @foshan_lighting_8899 账号，Bio 只有一句空洞的“We are professional manufacturer since 2005”，Highlights 零散放着几张员工聚餐图，老板还在 iPhone 上用 Boost 花了 $500 推帖子，结果几乎零询盘。',
    walkthrough: [
      '第一步：立刻停掉 iPhone 端 Boost，把账号切为 Business 商业号并绑定进公司 Meta BM 和代理商企业广告户，彻底省下 30% 苹果税。',
      '第二步：将用户名改为 @lumenstudio_lighting，名称改为 Lumen | Architectural Lighting Factory，Bio 改成 3 行清晰源头实力 + DM \'CATALOG\' 引导，Link in Bio 挂上手机秒开的 3 按钮精简转化页。',
      '第三步：归档旧杂图，重新整理出 Factory / Catalog / Projects / Reviews / Shipping 5 个统一图标精选故事，补发 9 条统一色调灯具工程实拍与 4:5 轮播，并置顶 3 条核心帖。',
    ],
    whyItWorks:
      '当美国室内设计师从广告点进主页，第一眼看到的是专业、克制、有案例、有车间、一眼知道怎么拿 2026 目录的源头设计品牌，而不是一个廉价微商号。门面立住后，后续广告投流的转化效率才能真正起飞。',
  },
  faq: [
    {
      question: '我如果在电脑网页版点 Boost（或用桌面端 Meta Business Suite），还会被收 30% 苹果税吗？',
      cause: '不清楚 30% 费用是苹果 App Store 内购收取，还是 Meta 收取。',
      solution:
        '30% 服务费是苹果 iOS App Store 的通道费，只要在电脑浏览器登录 Meta Ads Manager 投放（或通过桌面端浏览器充值），就不会产生苹果税。但即便在电脑端，我们依然强烈建议用功能最完整的 Ads Manager 建正规广告，而不要用简陋的 Boost 功能。',
    },
    {
      question: '为了配合 3:4 新版主页网格，我发帖子是不是也要全做成 3:4？',
      cause: '看到主页预览比例调整后，担心 4:5 会被裁切得面目全非。',
      solution:
        '在广告和信息流浏览场景中，4:5（1080×1350）依然能占据最大竖屏面积、拦截注意力；只需要在设计 4:5 封面图时，把核心标题和主体放在画面“中间安全区”，这样既能吃满信息流曝光，在 3:4 主页九宫格里也不会切掉重要文字。',
    },
    {
      question: 'Highlights 的 5 个圆形合集，每次添加内容是不是都要先发一条公开快拍打扰粉丝？',
      cause: '担心一下连发 20 条历史工厂照进快拍刷屏。',
      solution:
        '不必一次性刷屏！可以分 3–5 天每天发 2–3 条优质快拍再归入对应 Highlight；或者在发完快拍归入 Highlight 后，对于只是为了填充静态合集的内容，等 24 小时过期后依然会稳稳保留在 Highlight 圆圈里。',
    },
  ],
  summary: {
    keyTakeaways: [
      '严禁在 iPhone Instagram App 内直接点击 Boost Post，避免白白损失 30% 苹果通道费并失去精细定向和转化优化能力。',
      '务必切换为商业账号（Business Account），并在电脑端 Meta BM 中绑定企业广告账户与基础 FB 公共主页。',
      '主页门面按 5 大模块标准落地：大词名称与简洁 Handle、3 行结构 150 字内 Bio、Link in Bio 3 按钮转化页、5 大统一图标 Highlights、9–12 条高质量帖子 + 3 条王牌置顶。',
      '注意 2025–2026 主页网格已转向 3:4 竖版显示，核心文字与主体需留居中安全区。',
    ],
    nextStepHint: '门面和账号底座搭好了，第 3 章我们将学习如何用低成本自然光拍出老外愿意收藏的高审美 Reels、4:5 轮播、Stories 与达人白名单广告。',
  },
};
