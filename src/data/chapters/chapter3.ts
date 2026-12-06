import { ChapterData } from '../../types/course';

export const chapter3: ChapterData = {
  id: 'ch3',
  number: 3,
  slug: 'ch3-visual-creatives',
  stageId: 'stage-2',
  title: 'Instagram 高审美视觉素材创作（Reels + Carousel + Stories）',
  subtitle: '掌握“真实工厂 + 极简美学”黄金平衡、三大主力格式结构、Partnership Ads 与英文文案模板',
  readTimeMinutes: 15,
  deliverable: '产出可直接投放的 12–25 秒 9:16 Reels、5–7 张 4:5 收藏型轮播脚本及合规英文广告文案',
  learningObjectives: [
    '掌握 IG 视觉铁律：如何用自然光 + 百元补光灯 + ≤15% 极简无衬线英文字幕拍出高级工厂感',
    '吃透 Reels（9:16 拓客引擎）、Carousel（4:5 二次曝光与收藏神器）、Stories（9:16 再营销收割）的尺寸与分段脚本',
    '学会 Partnership Ads（海外设计师/行业达人白名单广告）的低成本合作与联合署名投流打法',
    '直接套用高转化 Instagram B2B 英文文案模板，并避开 80 字符折叠陷阱与 20+ 垃圾 Hashtag 误区',
  ],
  foundations: {
    intro: [
      '在 Instagram 投广告，素材本身就是最大的定向工具。很多工厂拍视频总想找专业影视公司做几万块的大片，或者直接用阿里国际站的“五颜六色大字参数表”，这两种做法在 IG 上转化率往往都不理想。',
      '这一章我们把最有效、成本最低的 IG 视觉内容公式拆开讲透：不用花哨特效，用手机就能拍出让欧美设计师愿意“点收藏”和“发私信”的素材。',
    ],
    concepts: [
      {
        term: 'IG Reels（竖屏短视频）',
        enTerm: 'Instagram Reels (9:16)',
        plainExplain:
          '类似抖音/TikTok 的全屏竖屏短视频（1080×1920）。在 Instagram 当前的流量分配中，Reels 拥有最大的曝光倾斜。',
        whyItMatters:
          'Reels 往往能拿到比普通图文信息流低 25%–40% 的千次展示成本（CPM），是冷启动快速破圈拉新最划算的引擎。',
      },
      {
        term: '4:5 轮播图（Carousel）',
        enTerm: '4:5 Carousel Ads / Posts',
        plainExplain:
          '在一个帖子里放 5–7 张可以左右滑动的竖版图片（1080×1350），每张图按逻辑讲述一个完整故事。',
        whyItMatters:
          '它有两个隐藏王牌：第一，用户滑过第 1 张没互动，下次刷新时 IG 算法常会把第 2 张图重新推到首页给你免费二次曝光；第二，它是全格式里“收藏率（Save Rate）”最高的载体。',
      },
      {
        term: '达人白名单合作广告（Partnership Ads）',
        enTerm: 'Partnership Ads (formerly Branded Content)',
        plainExplain:
          '以前叫 Branded Content Whitelisting。你给海外垂直领域的真实设计师或创业博主寄样/付少许合作费，拿到授权码后，在你的广告后台用“达人账号 + 你的工厂账号联合署名”把他们的测评视频拿去付费投流。',
        whyItMatters:
          '本土专业人士的真实开箱与审美背书，比工厂自卖自夸更有说服力。根据教程实盘经验，往往能明显抬升点击率并压低有效 B 端询盘成本。',
      },
      {
        term: '安全区（Safe Zone）',
        enTerm: 'UI Safe Zone',
        plainExplain:
          '竖屏 Reels 或 Stories 播放时，屏幕最上方会有账号头像名称，最下方会有广告文案和“Send Message”按钮。不能放重要文字和 Logo 的遮挡区域之外的中央区域，就是安全区。',
        whyItMatters:
          'Stories 底部如果不留足至少 20% 空间，你的关键报价引导或按钮提示就会被系统的“发送消息”按钮死死挡住。',
      },
    ],
  },
  deepDive: [
    {
      id: 'ch3-visual-iron-law',
      title: '3.1 IG 视觉铁律：“工厂硬核真实感 + 极简高级审美”',
      paragraphs: [
        '做 IG B2B 素材最容易走两个极端：要么拍成毫无质感的昏暗流水线加红黄粗体贴字（欧美设计师直接划走），要么全用假大空的 3D 渲染效果图（买家怀疑你是贸易商没工厂）。',
        '最高转化的黄金平衡点是：“干净自然光下的工厂实景特写 + 极简克制的无衬线英文字幕”。不用昂贵器材，只要盯紧下面两条拍摄规范：',
      ],
      bullets: [
        '光线与构图：车间拍摄尽量利用窗边自然光或架设一盏百元级 LED 补光灯，擦干净镜头、清理周围杂物废料，画面干净利落即显大厂实力。',
        '字体排版：统一使用干净现代的无衬线英文字体（如 Montserrat、Inter、Helvetica），白字配柔和半透明深色底框，画面文字占比严控在 15% 以内。',
      ],
      comparisons: [
        {
          label: '常见翻车误区 vs 黄金平衡点',
          leftTitle: '两大翻车极端',
          leftText:
            '极端 A：昏暗凌乱车间 + 大红大黄粗体贴字，欧美设计师觉得像低端地摊货；极端 B：全用网图/3D 渲染效果图，买家怀疑你是没有实体的中间贸易商。',
          rightTitle: 'IG 高转化黄金平衡点',
          rightText:
            '擦净镜头 + 清理工位杂物 + 窗边自然光实拍真实工艺细节，搭配 ≤ 15% 画面占比的无衬线白字 + 半透明深色底框，既真实又有设计感。',
        },
      ],
    },
    {
      id: 'ch3-three-formats',
      title: '3.2 IG 三大主力广告格式制作指南（Reels + Carousel + Stories）',
      paragraphs: [
        '不同版位的用户浏览心态完全不同。请按照下表的尺寸、时长与内容结构模板，针对性生产三大主力格式素材：',
      ],
      table: {
        caption: 'Instagram B2B 三大主力广告格式与脚本模板',
        headers: ['格式与最佳尺寸', 'IG 平台独特算法红利', 'B2B 高转化内容结构模板'],
        rows: [
          [
            '1. IG Reels 竖屏视频\n9:16（1080×1920）\n建议时长 12–25 秒',
            'IG 当前流量倾斜最大、CPM 最低（常比信息流低 25%–40%）的冷启动拓客引擎。',
            '• 0–2s：高颜值成品特写 / 丝滑开箱 / 极速安装瞬间 + 极简大字钩子；\n• 3–15s：快切 4 个匠心工艺特写（材质纹理、精密打磨、质检、Logo 烫金定制）；\n• 16–22s：车间全景/装柜背书 + DM \'CATALOG\' for Factory Price List。',
          ],
          [
            '2. IG Carousel 轮播图\n4:5（1080×1350）\n建议 5–7 张',
            'IG 隐藏神技：若用户滑过图 1 没互动，下次刷新 IG 会自动把图 2 推到首页进行免费二次曝光！且收藏率（Save Rate）全格式最高。',
            '• 图 1：杂志级高清场景主图 + 定位短标题（Custom Luxury Packaging · Direct Factory）；\n• 图 2：材质色卡/核心结构微距细节；\n• 图 3：定制选项展示（Logo/尺寸/MOQ 50 起）；\n• 图 4：干净整洁的现代化生产车间；\n• 图 5：欧美真实落地项目或品牌开箱反馈；\n• 图 6：清晰报价引导页。',
          ],
          [
            '3. IG Stories 快拍\n9:16（1080×1920）\n建议 10–15 秒',
            '全屏沉浸且紧邻好友日常动态，最适合做熟客再营销与限时活动收割。',
            '采用手机原生第一视角实拍（如 Just loaded 2 containers for Miami designers today! Tap below for our 2026 catalog），底部留足 20% 空间防按钮遮挡。',
          ],
        ],
      },
      diagramId: 'ig-format-safezones',
      callouts: [
        {
          kind: 'benchmark-note',
          title: '关于“Reels CPM 低 25%–40%”的数据说明',
          body: 'Reels 相比信息流低 25%–40% CPM 属于教程作者实盘经验参考值；实际千次展示成本会随目标国（如美国 vs 阿联酋）、投放旺季（如 Q4 黑五圣诞前）及素材完播率波动，并非固定常数。',
        },
      ],
    },
    {
      id: 'ch3-partnership-ads',
      title: '3.3 进阶王牌：Partnership Ads（海外设计师/行业达人白名单广告）',
      paragraphs: [
        '当你的自主广告跑通基础模型后，Partnership Ads（合作广告 / 原 Branded Content Whitelisting）是欧美市场撬动高客单品牌方与设计师的降维武器。',
        '具体操作分成 3 步跑通：',
      ],
      bullets: [
        '1. 在 IG 筛选 3–5 位目标国垂直领域的中小型行业达人（如粉丝 1 万–10 万的美国室内设计师、小众独立品牌创业博主、包装开箱测评师，合作费低至免费寄样或 $200–$600/条）。',
        '2. 寄送高品质样品，请他们以真实第三方视角拍一条 20 秒开箱/材质测评 Reels，并向其申请开通 Partnership Ad 广告授权码（Ad Code）。',
        '3. 在你的 Meta Ads Manager 中直接以“达人账号 + 你的工厂账号联合署名”形式付费投流。借助本土专业人士的审美与信用背书，点击率通常提升 40%+、有效 B 端询盘成本直降 25%–35%！',
      ],
      callouts: [
        {
          kind: 'scope-note',
          title: '达人白名单适用范围与效果说明',
          body: '① 权限条件：使用 Partnership Ads 需要达人方在其专业账号的“品牌合作内容 / Partnership Ads”设置中开启广告主授权或生成 Partnership Ad Code，且部分功能在不同国家及账号资质下入口位置可能略有不同。\n② 效果基准：上述“点击率 +40%+、询盘成本降 25%–35%”为成熟欧美垂类合作后的参考表现，前提是选对垂直达人且样品品质过硬。',
        },
      ],
    },
    {
      id: 'ch3-ad-copy-hashtags',
      title: '3.4 IG 专属英文文案结构与标签规范',
      paragraphs: [
        'IG 信息流折叠极快（仅显示前 1–2 行约 80 字符，后面就会被折叠成 "...more"），因此文案前两句必须直接点明“源头工厂 + 只服务 B2B/品牌方”并抛核心利益，正文排版呼吸感要强，多用短行和破折号列表。',
        '关于标签（Hashtag）：只需放 3–5 个精准垂直行业 Hashtag 辅助系统进行语义识别即可，严禁堆砌 20–30 个无关大热词（如 #love #instagood #fyp），那样既显廉价又会引来大批刷赞僵尸粉。',
      ],
      copyTemplates: [
        {
          id: 'ig-b2b-ad-copy',
          title: '高转化 Instagram B2B 广告文案模板（配合 Click-to-DM / 表单）',
          badge: '直接套用英文模板',
          context: '将方括号 [Product]、[Brand Name] 替换为你的实际产品与品牌名称，前 80 字符直接筛掉非 B 端散客。',
          content: `Sourcing custom [Product] directly from the factory? (B2B & Brands Only)

Skip trading companies and elevate your margin with [Brand Name] — 12+ years crafting bespoke [Product] for 300+ US, UK & UAE brands & studios.

- Low MOQ from 50 pcs for custom logo & finishes
- Free 3D mockup & physical sample ready in 7 days
- Worldwide DDP door-to-door delivery

Tap 'Send Message' and reply 'CATALOG' to get our 2026 Lookbook & Factory Price List instantly.

#custompackaging #luxurypackagingfactory #b2bwholesale #brandpackaging`,
          notes: '前两行约 80 字符内即点出 B2B & Brands Only，结尾用明确的口令 CATALOG 配合后续 ManyChat 自动发画册。',
        },
      ],
    },
  ],
  practicalSteps: [
    {
      id: 'ch3-step-shooting',
      title: '实操：零专业摄影棚拍出一条 20 秒高审美 Reels + 一套 6 张 4:5 轮播',
      summary: '用一台手机 + 窗边自然光（或百元 LED 灯），半天拍完冷启动测试所需的全部核心视觉素材。',
      steps: [
        {
          stepNumber: 1,
          title: '拍摄 12–25 秒 9:16 竖屏 Reels（三段式分镜）',
          why: 'Reels 是目前 IG 获客 CPM 最低的冷启动拓客引擎，前 2 秒的视觉质感直接决定用户划走还是停下。',
          entryPath: '手机竖屏相机（建议 1080p 60fps） + 剪映/CapCut 国际版剪辑',
          settings:
            '1) 拍前擦干镜头，清理工作台杂物，利用窗边自然光或架设百元级 LED 补光灯；\n2) 0–2 秒：拍高颜值成品特写 / 丝滑开箱 / 极速安装瞬间，配极简无衬线大字钩子（如 B2B Custom Packaging · Direct Factory）；\n3) 3–15 秒：快切 4 个匠心工艺特写（材质纹理、精密打磨、质检、Logo 烫金定制）；\n4) 16–22 秒：车间全景或装柜背书 + 结尾文字引导 DM \'CATALOG\' for Factory Price List。\n字幕统一用 Montserrat / Inter / Helvetica，白字配柔和半透明深色底框，文字占比 ≤ 15%。',
          expectedResult: '导出 1080×1920（9:16）MP4 视频，节奏紧凑、质感高级，没有廉价红黄闪烁花字。',
          verifySuccess: '关闭声音预览一遍，仅靠画面和≤15%的极简字幕就能看懂“这是一家环境整洁的实力源头工厂，且起订灵活”。',
          troubleshooting:
            '如果车间光线实在昏暗发黄，不要硬调滤镜！直接在车间靠窗找一块干净水泥墙或白色工作台当微距布景台，打一盏冷白光（5500K）LED 灯单独拍开箱和工艺细节。',
        },
        {
          stepNumber: 2,
          title: '制作 6 张一组 4:5（1080×1350）收藏型轮播图',
          why: '4:5 轮播图在信息流占屏面积最大、收藏率全格式最高，且滑过图 1 未互动时 IG 还会把图 2 推回首页二次曝光。',
          entryPath: 'Canva / Photoshop / Figma 新建 1080×1350 px 画布（共 6 页）',
          settings:
            '按 6 页标准化结构排版（核心文字留居中安全区兼顾主页 3:4 预览）：\n• 图 1：杂志级高清场景主图 + 定位短标题（Custom Luxury Packaging · Direct Factory）；\n• 图 2：材质色卡/核心结构微距细节（这张图最容易让人点收藏！）；\n• 图 3：定制选项展示（Logo 工艺/尺寸/MOQ 50 起）；\n• 图 4：干净整洁的现代化生产车间；\n• 图 5：欧美真实落地项目或品牌开箱反馈；\n• 图 6：清晰报价引导页（Tap Send Message & Reply CATALOG）。',
          expectedResult: '导出 6 张 1080×1350 高清 PNG/JPG 图，逻辑从吸睛到信任再到报价一气呵成。',
          verifySuccess: '把 6 张图发给自己手机按顺序左右滑动看一遍：图 2 有明确的“选型/材质参考价值”，图 6 有明确的“DM 行动指令”。',
          troubleshooting:
            '如果图 1 被划走率高，重点优化第 1 张场景图构图和第 2 张材质色卡图（因为算法二次曝光经常展示第 2 张）。',
        },
        {
          stepNumber: 3,
          title: '申请并挂载 Partnership Ad 达人白名单授权码（进阶）',
          why: '借用美国/欧洲本地设计师或博主账号联合署名投放，破除海外买家对中国新号的天然防备心。',
          entryPath: '达人 IG App 发布合作帖后 → 帖子右上角菜单 → 合作广告（Partnership ads）→ 获取授权码 → 交给你的 Ads Manager 广告层级启用 Partnership Ad',
          settings:
            '筛选 3–5 位粉丝 1 万–10 万的垂类小达人（免费寄样或 $200–$600/条），确认视频时长 ~20 秒且包含清晰开箱与材质测评，授权后在 Ads Manager 打开 Partnership Ad 开关并填入达人授权码（或选已有联合帖）。',
          expectedResult: '广告预览上方同时显示“达人账号名 with 你的工厂账号名”的联合署名。',
          verifySuccess: '能在 Ads Manager 后台以低成本直接投放该达人的高信任度评测视频，数据独立可追踪。',
          troubleshooting:
            '若达人找不到授权码按钮，确认达人账号已切为专业账号（Creator 或 Business），且已在账号设置中允许品牌合作广告（Branded content / Partnership ads）。',
        },
      ],
    },
  ],
  realWorldApplication: {
    scenarioTitle: '素材改造实战：一套 6 张 4:5 材质轮播图如何跑出 0.92% 高收藏率？',
    context:
      '某美妆包装盒厂此前只发单张“产品白底图”，点赞寥寥无几，几乎没人收藏也没人问价。',
    walkthrough: [
      '第 1 张：改用晨光木桌上摆放的“莫兰迪色系磁吸护肤品礼盒”场景大图，只写一行居中极简英文 Custom Luxury Packaging · Direct Factory。',
      '第 2 张：专门铺开 8 种特种纸质感色卡 + 烫金/击凸工艺微距特写，标上英文工艺名称（Soft-touch lamination / Hot foil stamping）。',
      '第 3–6 张：依次补充 MOQ 50 起定制流程、干净的无尘模切车间、加州客户开箱反馈截图，以及最后一页 DM \'CATALOG\' 引导页。',
    ],
    whyItWorks:
      '独立美妆品牌创始人和设计师平时做包装选型时，最缺的就是“带有真实工艺名称与色卡对比的现成参考图”。第 2 张工艺色卡直接触发了大量的“收藏（Save）”，同时为后续广告系统的二次曝光与再营销沉淀了极高含金量的暖受众。',
  },
  faq: [
    {
      question: '视频字幕如果全用英文，我们业务员英语口语不好、视频里需要配音吗？',
      cause: '担心英文口播不地道影响海外买家印象。',
      solution:
        '不需要强行中文口音配英文旁白！Instagram B2B 视频完全可以采用“真实工厂原声（ASMR 级开箱声、机械轻响）+ 干净轻快的无版权背景音乐 + 极简无衬线英文字幕”。质感真实的画面配合地道英文短字幕，专业度远高于生硬配音。',
    },
    {
      question: '我听说 Stories（快拍）也可以单投，冷启动一上来就要单独拍 Stories 吗？',
      cause: '不知道三个格式在预算有限时应该先做哪个。',
      solution:
        '冷启动阶段先把精力集中在 9:16 Reels（1–2 条）和 4:5 Carousel（1 套 5–7 张）上。同一条 9:16 的 Reels 素材本身也能投放到 Stories 版位（注意底部留出 20% 安全区即可）；等积累了一批主页访客和收藏受众后，再专门用手机原生第一视角拍 Stories 做再营销收割。',
    },
    {
      question: 'Hashtag 标签到底放多少个合适？听说放满 30 个可以蹭更多免费流量？',
      cause: '受早年 IG 涨粉老攻略误导，喜欢一次性堆砌二三十个泛词标签。',
      solution:
        '在现代付费投流语境下，广告文案放 3–5 个高度精准的垂直行业 Hashtag（如 #custompackaging #b2bwholesale）辅助语义识别就足够了。堆砌 20–30 个 #business #success 之类的大水词不仅显得极不专业，还容易招来大批刷赞僵尸号。',
    },
  ],
  summary: {
    keyTakeaways: [
      'IG 视觉铁律：自然光/补光灯实拍的真实工厂 + 极简无衬线英文字幕（Montserrat/Inter/Helvetica），画面文字占比 ≤ 15%。',
      '三大核心格式：Reels 9:16（12–25s，拉新低 CPM 引擎）、Carousel 4:5（5–7 张，图 2 二次曝光 + 最高收藏率）、Stories 9:16（底部留 20% 安全区，适合第一视角再营销）。',
      'Partnership Ads 用 1 万–10 万粉本土垂类达人合作测评 + 联合署名投流，是打破信任壁垒的高阶利器。',
      '英文文案前 80 字符决定生死，开头直白写明 B2B & Brands Only，文末配 3–5 个精准行业 Hashtag 即可。',
    ],
    nextStepHint: '视觉素材和文案全部就位！第 4 章我们进入 Meta Ads Manager 电脑端后台，锁死纯 IG 版位，并把 Click-to-IG DM + ManyChat 24 小时自动筛客配置跑通。',
  },
};
