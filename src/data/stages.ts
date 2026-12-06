import { StageMeta } from '../types/course';

export const STAGES: StageMeta[] = [
  {
    id: 'stage-1',
    order: 1,
    badge: '第一阶段 · 视觉选品与商业基建',
    title: '视觉选品与 IG 商业基建',
    subtitle: '跳出 Facebook 粗糙混投误区，用高审美专业门面与电脑端正规架构抢占高净值买家',
    goal: '厘清 IG 与 FB 混投的本质差异；筛选高视觉溢价品类；拒绝 App 一键速推（省 30% 苹果税）；完成 IG 商业账号绑定、5 大精选故事（Highlights）与九宫格门面预热。',
    chapterSlugs: ['ch1-logic-and-products', 'ch2-account-and-grid'],
  },
  {
    id: 'stage-2',
    order: 2,
    badge: '第二阶段 · 高审美素材与纯版位实操',
    title: '高审美素材与纯版位实操',
    subtitle: '用 Reels 抓爆发流量、用 4:5 轮播收割深度收藏、用 Click-to-DM + ManyChat 24 小时自动筛出真买家',
    goal: '掌握 9:16 美学 Reels 与二次曝光神器 4:5 Carousel 轮播制作；学会 Partnership Ads 达人白名单；在电脑端锁死纯 IG 版位并打通 Click-to-DM + ManyChat 自动筛客。',
    chapterSlugs: ['ch3-visual-creatives', 'ch4-placements-and-dm'],
  },
  {
    id: 'stage-3',
    order: 3,
    badge: '第三阶段 · 精准定向与指标诊断',
    title: '精准买家定向与指标诊断',
    subtitle: '锁定设计师、独立品牌主与收藏过帖子的高意向暖池，用数据矩阵持续压低有效询盘成本',
    goal: '组合行业审美词与电商品牌主标签；挖掘高含金量的“收藏过帖子/访问主页”自定义受众做再营销；用 Save Rate（收藏率）与单条 DM 成本双维诊断并稳步放量。',
    chapterSlugs: ['ch5-targeting-and-retargeting', 'ch6-metrics-and-scaling'],
  },
  {
    id: 'stage-4',
    order: 4,
    badge: '第四阶段 · 私信成交与 30 天实盘复盘',
    title: 'IG 私信成交与工厂实盘复盘',
    subtitle: '掌握欧美品牌主与设计师最舒服的 DM 沟通节奏，还原 $2,800 撬动 $54,000 的完整案例',
    goal: '建立“短句 + 实拍细节视频 + 顺势导流邮箱/WhatsApp 发正式报价单”的成交闭环；完整复盘广州定制包装工厂从 Boost 亏钱转型 Ads Manager 月签 5 单的实盘全过程。',
    chapterSlugs: ['ch7-dm-closing-and-case'],
  },
];
