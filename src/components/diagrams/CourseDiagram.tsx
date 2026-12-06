import React from 'react';
import { DiagramId } from '../../types/course';

const DIAGRAM_META: Record<DiagramId, { title: string; subtitle: string }> = {
  'ig-vs-fb-ecosystem': {
    title: '图解 1：为什么必须把 Instagram 从 Facebook 全版位混投中拆出来？',
    subtitle: '人群阈值、主页查证与“收藏 → 私信（DM）”决策链路对照',
  },
  'ig-profile-wireframe': {
    title: '图解 2：高转化 IG B2B 主页门面与九宫格（3:4 网格安全区）结构示意',
    subtitle: '名称大词 + 3 行 Bio + Link in Bio + 5 大 Highlights + 3 条王牌置顶',
  },
  'ig-format-safezones': {
    title: '图解 3：IG 三大主力广告格式画幅与安全区规范',
    subtitle: 'Reels 9:16 分段节奏 / 4:5 轮播图 2 二次曝光 / Stories 底部 20% 避让区',
  },
  'dm-manychat-flow': {
    title: '图解 4：Click-to-IG DM + ManyChat 24 小时自动筛客工作流',
    subtitle: '3 个破冰按钮 → 3 秒自动识别 Brand/Project vs Personal → 发画册并打标',
  },
  'ig-audience-pyramid': {
    title: '图解 5：1-3-3 赛马冷流量与 IG 独有“收藏/主页访客”再营销金字塔',
    subtitle: '85% 冷启动赛马测试 + 15% 收藏/访客/私信高意向暖池收割 + 1%–3% LAL 裂变',
  },
  'ig-metrics-funnel': {
    title: '图解 6：IG B2B 漏斗指标诊断流与 48–72 小时止损/扩量决策链',
    subtitle: 'CTR Link → Save Rate → Cost per DM → 有效 B 端率 → Frequency',
  },
  'packaging-case-30day': {
    title: '图解 7：广州定制礼盒包装厂 30 天实盘转型路径（$2,800 → $54,000）',
    subtitle: '避开 iPhone Boost $270 苹果税陷阱 → 第 1 轮重构 → 第 2 轮放量与 45 天签约 5 单',
  },
};

export const CourseDiagram: React.FC<{ id: DiagramId }> = ({ id }) => {
  const meta = DIAGRAM_META[id];

  return (
    <figure className="my-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-[#17181e] overflow-hidden">
      <figcaption className="border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#1c1e26] px-4 py-3">
        <div className="text-xs sm:text-sm font-bold text-zinc-900 dark:text-zinc-100">
          {meta.title}
        </div>
        <div className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">{meta.subtitle}</div>
      </figcaption>
      <div className="p-3 sm:p-5 overflow-x-auto clean-scroll">
        <div className="min-w-[300px]">
          {id === 'ig-vs-fb-ecosystem' && <SvgIgVsFb />}
          {id === 'ig-profile-wireframe' && <SvgProfileWireframe />}
          {id === 'ig-format-safezones' && <SvgFormatSafezones />}
          {id === 'dm-manychat-flow' && <SvgDmManychat />}
          {id === 'ig-audience-pyramid' && <SvgAudiencePyramid />}
          {id === 'ig-metrics-funnel' && <SvgMetricsFunnel />}
          {id === 'packaging-case-30day' && <SvgPackagingCase />}
        </div>
      </div>
    </figure>
  );
};

const SvgIgVsFb: React.FC = () => (
  <svg viewBox="0 0 720 260" className="w-full h-auto" role="img" aria-label="IG 与 FB 投流差异对比">
    <defs>
      <linearGradient id="igBar1" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#833AB4" />
        <stop offset="50%" stopColor="#E1306C" />
        <stop offset="100%" stopColor="#F77737" />
      </linearGradient>
    </defs>
    {/* Left FB Mixed */}
    <rect x="16" y="16" width="320" height="228" rx="14" className="fill-white dark:fill-[#121318] stroke-zinc-300 dark:stroke-zinc-700" strokeWidth="1.5" />
    <rect x="16" y="16" width="320" height="38" rx="14" className="fill-zinc-100 dark:fill-zinc-800" />
    <text x="176" y="40" textAnchor="middle" className="fill-zinc-800 dark:fill-zinc-200 text-[13px] font-bold">
      Facebook 混投全版位（常见误区）
    </text>
    <text x="34" y="82" className="fill-zinc-700 dark:fill-zinc-300 text-[12px] font-semibold">
      1. 人群：偏向传统重工、大龄贸易商与大众
    </text>
    <text x="34" y="114" className="fill-zinc-700 dark:fill-zinc-300 text-[12px]">
      2. 素材：大红大黄促销大字海报
    </text>
    <text x="34" y="146" className="fill-rose-600 dark:fill-rose-400 text-[12px] font-semibold">
      ✗ 在 IG 端被高审美用户直接划走
    </text>
    <rect x="34" y="170" width="284" height="54" rx="10" className="fill-rose-50 dark:fill-rose-950/30 stroke-rose-200 dark:stroke-rose-800/50" />
    <text x="176" y="194" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[12px] font-semibold">
      结果：IG 烧钱极快，几乎零有效询盘
    </text>
    <text x="176" y="213" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[11px]">
      （预算被视觉不匹配的曝光吞噬）
    </text>

    {/* Right IG Dedicated */}
    <rect x="384" y="16" width="320" height="228" rx="14" className="fill-white dark:fill-[#121318] stroke-pink-400/70" strokeWidth="1.8" />
    <rect x="384" y="16" width="320" height="38" rx="14" fill="url(#igBar1)" />
    <text x="544" y="40" textAnchor="middle" fill="#FFFFFF" className="text-[13px] font-bold">
      Instagram 单独精投（高转化链路）
    </text>
    <text x="402" y="82" className="fill-zinc-800 dark:fill-zinc-200 text-[12px] font-semibold">
      1. 25–48 岁 DTC 品牌主 · 室内/建筑设计师 · 买手
    </text>
    <text x="402" y="112" className="fill-zinc-700 dark:fill-zinc-300 text-[12px]">
      2. 行为路径：看高审美质感 → 查主页九宫格
    </text>
    <text x="402" y="140" className="fill-purple-700 dark:fill-purple-300 text-[12px] font-semibold">
      → 点右下角书签“收藏 (Save)”放入选型库
    </text>
    <rect x="402" y="164" width="284" height="60" rx="10" className="fill-emerald-50 dark:fill-emerald-950/30 stroke-emerald-300 dark:stroke-emerald-800" />
    <text x="544" y="190" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-300 text-[12px] font-bold">
      ✓ 直接在 IG DM 发参考图、问 MOQ、要样品
    </text>
    <text x="544" y="210" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-400 text-[11px]">
      回复率往往比冷冰冰填表/发邮件高出 2–3 倍
    </text>
  </svg>
);

const SvgProfileWireframe: React.FC = () => (
  <svg viewBox="0 0 720 310" className="w-full h-auto" role="img" aria-label="IG 主页门面与九宫格线框图">
    <defs>
      <linearGradient id="igRing" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0%" stopColor="#FCAF45" />
        <stop offset="50%" stopColor="#E1306C" />
        <stop offset="100%" stopColor="#833AB4" />
      </linearGradient>
    </defs>
    {/* Phone Mockup Left */}
    <rect x="20" y="10" width="250" height="290" rx="22" className="fill-white dark:fill-[#121318] stroke-zinc-300 dark:stroke-zinc-700" strokeWidth="2" />
    <text x="40" y="34" className="fill-zinc-900 dark:fill-zinc-100 text-[11px] font-bold">@lumenstudio_lighting</text>
    <circle cx="58" cy="68" r="22" fill="none" stroke="url(#igRing)" strokeWidth="3" />
    <circle cx="58" cy="68" r="17" className="fill-zinc-200 dark:fill-zinc-700" />
    <text x="95" y="60" className="fill-zinc-900 dark:fill-zinc-100 text-[10px] font-bold">Lumen | Architectural Lighting</text>
    <text x="95" y="74" className="fill-zinc-600 dark:fill-zinc-400 text-[9px]">Direct Factory Since 2011 · ISO/CE</text>
    <text x="95" y="87" className="fill-zinc-600 dark:fill-zinc-400 text-[9px]">Custom OEM/ODM · Low MOQ · DDP</text>
    <text x="95" y="100" className="fill-pink-600 dark:fill-pink-400 text-[9px] font-semibold">👇 DM 'CATALOG' for Price List</text>
    <rect x="34" y="110" width="222" height="18" rx="5" className="fill-zinc-100 dark:fill-zinc-800 stroke-zinc-300 dark:stroke-zinc-700" />
    <text x="145" y="122" textAnchor="middle" className="fill-sky-600 dark:fill-sky-400 text-[9px] font-semibold">🔗 Link in Bio (Catalog / Quote / WhatsApp)</text>

    {/* 5 Highlights */}
    {['Factory', 'Catalog', 'Projects', 'Reviews', 'Shipping'].map((label, idx) => {
      const cx = 52 + idx * 46;
      return (
        <g key={label}>
          <circle cx={cx} cy="150" r="14" className="fill-zinc-100 dark:fill-zinc-800" stroke="url(#igRing)" strokeWidth="1.5" />
          <text x={cx} y="174" textAnchor="middle" className="fill-zinc-600 dark:fill-zinc-400 text-[8px] font-medium">
            {label}
          </text>
        </g>
      );
    })}

    {/* 3:4 Grid (3 columns x 2 rows visible) */}
    {[0, 1, 2].map((col) => (
      <g key={`row1-${col}`}>
        <rect
          x={34 + col * 76}
          y="186"
          width="70"
          height="92"
          rx="4"
          className="fill-purple-50 dark:fill-purple-950/30 stroke-pink-400/70"
          strokeWidth="1.2"
        />
        <text x={69 + col * 76} y="202" textAnchor="middle" className="fill-pink-600 dark:fill-pink-400 text-[8px] font-bold">
          📌 置顶 {col + 1}
        </text>
        <rect x={42 + col * 76} y="210" width="54" height="44" rx="2" className="fill-white/80 dark:fill-zinc-800/80 stroke-dashed stroke-purple-400" strokeDasharray="3 2" />
        <text x={69 + col * 76} y="236" textAnchor="middle" className="fill-zinc-600 dark:fill-zinc-300 text-[7.5px]">
          居中安全区
        </text>
        <text x={69 + col * 76} y="269" textAnchor="middle" className="fill-zinc-500 dark:fill-zinc-400 text-[7.5px]">
          {col === 0 ? '30s 工厂全貌' : col === 1 ? '4:5 产品轮播' : '欧美落地案例'}
        </text>
      </g>
    ))}

    {/* Right Annotations */}
    <rect x="296" y="16" width="408" height="276" rx="14" className="fill-white dark:fill-[#121318] stroke-zinc-200 dark:stroke-zinc-800" />
    <text x="316" y="44" className="fill-zinc-900 dark:fill-zinc-100 text-[13px] font-bold">
      IG B2B 主页首屏 5 大黄金转化模块
    </text>
    <text x="316" y="76" className="fill-zinc-800 dark:fill-zinc-200 text-[12px]">
      ① @用户名简洁 + 名称嵌英文行业大词（自带 IG 站内搜索流量）
    </text>
    <text x="316" y="108" className="fill-zinc-800 dark:fill-zinc-200 text-[12px]">
      ② 150 字内 3 行 Bio：源头资质 → 核心价值/MOQ → DM 行动指令
    </text>
    <text x="316" y="140" className="fill-zinc-800 dark:fill-zinc-200 text-[12px]">
      ③ Link in Bio 放手机秒开的 3 按钮精简页（勿甩卡顿 PC 官网）
    </text>
    <text x="316" y="172" className="fill-zinc-800 dark:fill-zinc-200 text-[12px]">
      ④ 5 个统一品牌色圆形 Highlights（车间/目录/案例/好评/装柜）
    </text>
    <text x="316" y="204" className="fill-zinc-800 dark:fill-zinc-200 text-[12px]">
      ⑤ 发满 9–12 条统一色调高质帖 + 置顶 3 条王牌背书内容
    </text>
    <rect x="316" y="224" width="368" height="50" rx="8" className="fill-purple-50 dark:fill-purple-950/30 stroke-purple-200 dark:stroke-purple-800" />
    <text x="330" y="246" className="fill-purple-800 dark:fill-purple-300 text-[11px] font-bold">
      2025–2026 网格比例提示：主页预览已陆续转为 3:4 竖版
    </text>
    <text x="330" y="264" className="fill-purple-700 dark:fill-purple-400 text-[11px]">
      4:5 轮播封面核心文字与主体请留居中安全区，防止上下微裁切。
    </text>
  </svg>
);

const SvgFormatSafezones: React.FC = () => (
  <svg viewBox="0 0 720 260" className="w-full h-auto" role="img" aria-label="IG 三大格式尺寸与安全区">
    {/* Card 1: Reels */}
    <rect x="16" y="14" width="214" height="232" rx="14" className="fill-white dark:fill-[#121318] stroke-zinc-300 dark:stroke-zinc-700" />
    <text x="123" y="38" textAnchor="middle" className="fill-pink-600 dark:fill-pink-400 text-[12px] font-bold">1. Reels (9:16 · 12–25s)</text>
    <rect x="68" y="50" width="110" height="176" rx="10" className="fill-zinc-900 stroke-zinc-400" />
    <rect x="74" y="56" width="98" height="24" rx="4" fill="#833AB4" opacity="0.85" />
    <text x="123" y="71" textAnchor="middle" fill="#fff" className="text-[8.5px] font-bold">0–2s 开箱/成品强钩子</text>
    <rect x="74" y="86" width="98" height="72" rx="4" fill="#E1306C" opacity="0.85" />
    <text x="123" y="118" textAnchor="middle" fill="#fff" className="text-[8.5px] font-bold">3–15s 4 个工艺特写</text>
    <text x="123" y="133" textAnchor="middle" fill="#ffe4ef" className="text-[7.5px]">字幕 ≤15% 无衬线白字</text>
    <rect x="74" y="164" width="98" height="32" rx="4" fill="#F77737" opacity="0.9" />
    <text x="123" y="183" textAnchor="middle" fill="#fff" className="text-[8px] font-bold">16–22s 装柜+DM引导</text>
    <rect x="74" y="202" width="98" height="18" rx="3" fill="#27272a" />
    <text x="123" y="214" textAnchor="middle" fill="#a1a1aa" className="text-[7.5px]">UI 避让区</text>

    {/* Card 2: Carousel */}
    <rect x="252" y="14" width="216" height="232" rx="14" className="fill-white dark:fill-[#121318] stroke-zinc-300 dark:stroke-zinc-700" />
    <text x="360" y="38" textAnchor="middle" className="fill-purple-700 dark:fill-purple-400 text-[12px] font-bold">2. Carousel 4:5 (5–7 张)</text>
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <rect
          x={270 + i * 28}
          y={58 + i * 10}
          width="116"
          height="145"
          rx="8"
          className={i === 1 ? 'fill-pink-50 dark:fill-pink-950/50 stroke-pink-500' : 'fill-zinc-50 dark:fill-zinc-800 stroke-zinc-300 dark:stroke-zinc-600'}
          strokeWidth={i === 1 ? '2' : '1.2'}
        />
      </g>
    ))}
    <text x="384" y="114" textAnchor="middle" className="fill-zinc-900 dark:fill-zinc-100 text-[10px] font-bold">图 2 = 免费二次曝光</text>
    <text x="384" y="132" textAnchor="middle" className="fill-pink-600 dark:fill-pink-400 text-[9px] font-semibold">材质色卡 / 工艺结构微距</text>
    <text x="384" y="152" textAnchor="middle" className="fill-zinc-600 dark:fill-zinc-300 text-[8.5px]">收藏率 (Save Rate) 最高</text>
    <text x="360" y="232" textAnchor="middle" className="fill-zinc-500 dark:fill-zinc-400 text-[9.5px]">图1场景→图2色卡→图3 MOQ→图4车间→图5案例→图6报价</text>

    {/* Card 3: Stories */}
    <rect x="490" y="14" width="214" height="232" rx="14" className="fill-white dark:fill-[#121318] stroke-zinc-300 dark:stroke-zinc-700" />
    <text x="597" y="38" textAnchor="middle" className="fill-orange-600 dark:fill-orange-400 text-[12px] font-bold">3. Stories 快拍 (9:16)</text>
    <rect x="542" y="50" width="110" height="176" rx="10" className="fill-zinc-900 stroke-zinc-400" />
    <rect x="548" y="60" width="98" height="122" rx="6" className="fill-zinc-800 stroke-emerald-400/70" strokeDasharray="3 2" />
    <text x="597" y="106" textAnchor="middle" fill="#fff" className="text-[8.5px] font-bold">原生第一视角实拍</text>
    <text x="597" y="122" textAnchor="middle" fill="#d4d4d8" className="text-[7.5px]">装柜 / 客户好评</text>
    <text x="597" y="138" textAnchor="middle" fill="#34d399" className="text-[7.5px]">(适合暖池再营销)</text>
    <rect x="548" y="186" width="98" height="34" rx="4" fill="#ef4444" opacity="0.28" stroke="#f87171" />
    <text x="597" y="206" textAnchor="middle" fill="#fca5a5" className="text-[8px] font-bold">底部留 20% 防遮挡</text>
  </svg>
);

const SvgDmManychat: React.FC = () => (
  <svg viewBox="0 0 720 245" className="w-full h-auto" role="img" aria-label="Click-to-IG DM 与 ManyChat 自动筛客流程">
    {/* Step 1 */}
    <rect x="14" y="62" width="136" height="106" rx="12" className="fill-white dark:fill-[#121318] stroke-purple-400" strokeWidth="1.5" />
    <text x="82" y="88" textAnchor="middle" className="fill-purple-700 dark:fill-purple-400 text-[11px] font-bold">1. 点击 IG 广告</text>
    <text x="82" y="110" textAnchor="middle" className="fill-zinc-700 dark:fill-zinc-300 text-[10px]">点 Send Message</text>
    <text x="82" y="128" textAnchor="middle" className="fill-zinc-600 dark:fill-zinc-400 text-[9.5px]">选 3 个破冰按钮之一</text>
    <text x="82" y="148" textAnchor="middle" className="fill-pink-600 dark:fill-pink-400 text-[9.5px] font-semibold">例如 'CATALOG'</text>

    <path d="M152 115 L176 115" className="stroke-zinc-400" strokeWidth="2" markerEnd="url(#arrow)" />

    {/* Step 2 */}
    <rect x="180" y="54" width="170" height="122" rx="12" className="fill-white dark:fill-[#121318] stroke-pink-500" strokeWidth="1.6" />
    <text x="265" y="80" textAnchor="middle" className="fill-pink-600 dark:fill-pink-400 text-[11px] font-bold">2. ManyChat 3 秒触发</text>
    <text x="265" y="102" textAnchor="middle" className="fill-zinc-700 dark:fill-zinc-300 text-[10px]">热情问候 + 弹出快捷选择：</text>
    <rect x="194" y="114" width="142" height="22" rx="6" className="fill-emerald-50 dark:fill-emerald-950/40 stroke-emerald-400" />
    <text x="265" y="129" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-300 text-[9.5px] font-semibold">Brand / Project (B2B)</text>
    <rect x="194" y="142" width="142" height="22" rx="6" className="fill-zinc-100 dark:fill-zinc-800 stroke-zinc-300 dark:stroke-zinc-600" />
    <text x="265" y="157" textAnchor="middle" className="fill-zinc-600 dark:fill-zinc-400 text-[9.5px]">Personal Use (个人)</text>

    {/* Branch Top -> B2B */}
    <path d="M352 125 L386 78" className="stroke-emerald-500" strokeWidth="1.8" />
    <rect x="390" y="20" width="314" height="110" rx="12" className="fill-emerald-50/70 dark:fill-emerald-950/25 stroke-emerald-400" strokeWidth="1.5" />
    <text x="547" y="44" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-300 text-[11px] font-bold">
      ✓ 选 Brand / Project → 自动收齐 2 项信息
    </text>
    <text x="547" y="66" textAnchor="middle" className="fill-zinc-700 dark:fill-zinc-300 text-[10px]">
      自动追问：① 预计采购量 ② 邮箱 / WhatsApp
    </text>
    <text x="547" y="88" textAnchor="middle" className="fill-zinc-700 dark:fill-zinc-300 text-[10px]">
      → 秒发精简 PDF 电子画册链接
    </text>
    <text x="547" y="112" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-400 text-[10px] font-bold">
      → 自动打标 Qualified B2B Lead 推业务早间跟进
    </text>

    {/* Branch Bottom -> Personal */}
    <path d="M352 153 L386 184" className="stroke-zinc-400" strokeWidth="1.6" />
    <rect x="390" y="150" width="314" height="72" rx="12" className="fill-zinc-100 dark:fill-zinc-800/70 stroke-zinc-300 dark:stroke-zinc-700" />
    <text x="547" y="178" textAnchor="middle" className="fill-zinc-700 dark:fill-zinc-300 text-[11px] font-bold">
      × 选 Personal Use → 礼貌自动结束
    </text>
    <text x="547" y="200" textAnchor="middle" className="fill-zinc-500 dark:fill-zinc-400 text-[10px]">
      告知工厂 MOQ 起订门槛并自动止步，完全不浪费业务员时间
    </text>
  </svg>
);

const SvgAudiencePyramid: React.FC = () => (
  <svg viewBox="0 0 720 250" className="w-full h-auto" role="img" aria-label="1-3-3 定向与 IG 再营销暖池结构">
    {/* Left 1-3-3 */}
    <rect x="16" y="16" width="330" height="218" rx="14" className="fill-white dark:fill-[#121318] stroke-zinc-300 dark:stroke-zinc-700" />
    <text x="181" y="42" textAnchor="middle" className="fill-zinc-900 dark:fill-zinc-100 text-[12px] font-bold">
      冷启动 85% 预算：1-3-3 赛马测试
    </text>
    <text x="181" y="62" textAnchor="middle" className="fill-zinc-500 dark:fill-zinc-400 text-[10px]">
      门槛：国家按 CPM 梯队拆分 + 25–55 岁 + English (All)
    </text>
    {[
      { title: '组 1：垂直行业审美词', sub: 'Interior design / Cosmetics packaging / Boutique' },
      { title: '组 2：独立品牌与商业身份词', sub: 'Shopify / Small business owners / Wholesale / Page Admins' },
      { title: '组 3：广泛定向（视觉筛人）', sub: '仅限国家 + 25–55 岁 + 语言，靠优质素材算法筛人' },
    ].map((g, idx) => (
      <g key={g.title}>
        <rect x="34" y={78 + idx * 48} width="294" height="40" rx="8" className="fill-purple-50 dark:fill-purple-950/30 stroke-purple-300 dark:stroke-purple-700" />
        <text x="48" y={95 + idx * 48} className="fill-purple-800 dark:fill-purple-300 text-[10.5px] font-bold">{g.title}</text>
        <text x="48" y={110 + idx * 48} className="fill-zinc-600 dark:fill-zinc-400 text-[9px]">{g.sub}</text>
      </g>
    ))}

    {/* Right Custom + LAL */}
    <rect x="374" y="16" width="330" height="218" rx="14" className="fill-white dark:fill-[#121318] stroke-pink-400/80" />
    <text x="539" y="42" textAnchor="middle" className="fill-pink-600 dark:fill-pink-400 text-[12px] font-bold">
      15% 预算暖池再营销 + 1%–3% 裂变扩量
    </text>
    <rect x="392" y="58" width="294" height="46" rx="8" className="fill-pink-50 dark:fill-pink-950/30 stroke-pink-400" />
    <text x="539" y="77" textAnchor="middle" className="fill-pink-700 dark:fill-pink-300 text-[11px] font-bold">
      ★ 过去 60 天收藏帖子/广告 (Saved) — 含金量最高
    </text>
    <text x="539" y="94" textAnchor="middle" className="fill-zinc-600 dark:fill-zinc-400 text-[9.5px]">设计师/老板存进选型库才点收藏</text>

    <rect x="392" y="112" width="142" height="48" rx="8" className="fill-zinc-50 dark:fill-zinc-800 stroke-zinc-300 dark:stroke-zinc-600" />
    <text x="463" y="132" textAnchor="middle" className="fill-zinc-800 dark:fill-zinc-200 text-[10px] font-bold">30 天主页访客</text>
    <text x="463" y="148" textAnchor="middle" className="fill-zinc-500 dark:fill-zinc-400 text-[8.5px]">逛过九宫格高意向人</text>

    <rect x="544" y="112" width="142" height="48" rx="8" className="fill-zinc-50 dark:fill-zinc-800 stroke-zinc-300 dark:stroke-zinc-600" />
    <text x="615" y="132" textAnchor="middle" className="fill-zinc-800 dark:fill-zinc-200 text-[10px] font-bold">90 天私信未成交</text>
    <text x="615" y="148" textAnchor="middle" className="fill-zinc-500 dark:fill-zinc-400 text-[8.5px]">Stories 装柜/好评激活</text>

    <rect x="392" y="170" width="294" height="48" rx="8" className="fill-emerald-50 dark:fill-emerald-950/30 stroke-emerald-400" />
    <text x="539" y="191" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-300 text-[10.5px] font-bold">
      高纯度种子 → Lookalike 1%–3% 类似受众
    </text>
    <text x="539" y="207" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-400 text-[9px]">
      种子：有效私信 + 收藏 + 老客户名单（美/英/澳/中东）
    </text>
  </svg>
);

const SvgMetricsFunnel: React.FC = () => (
  <svg viewBox="0 0 720 220" className="w-full h-auto" role="img" aria-label="IG 漏斗指标诊断参考链">
    {[
      { x: 14, w: 128, label: 'CTR Link', bench: '轮播 >1.2% / Reels >1.0%', fix: '<0.7% 换自然光首图' },
      { x: 154, w: 128, label: 'Save Rate', bench: '>0.3%–0.8% (1%+优)', fix: '过低加色卡/尺寸表' },
      { x: 294, w: 132, label: 'Cost per DM', bench: '中东$2–7 / 欧美$6–18', fix: '高则加 CATALOG 诱饵' },
      { x: 438, w: 132, label: 'B 端有效率', bench: 'ManyChat 后 30%–50%', fix: '<15% 首屏标 MOQ50+' },
      { x: 582, w: 124, label: 'Frequency', bench: '冷<2.2 / 稳态<3.2', fix: '破 3.0 立刻上新视觉' },
    ].map((item, idx) => (
      <g key={item.label}>
        <rect x={item.x} y="24" width={item.w} height="132" rx="12" className="fill-white dark:fill-[#121318] stroke-zinc-300 dark:stroke-zinc-700" />
        <rect x={item.x} y="24" width={item.w} height="30" rx="12" className={idx % 2 === 0 ? 'fill-purple-600' : 'fill-pink-600'} />
        <text x={item.x + item.w / 2} y="43" textAnchor="middle" fill="#fff" className="text-[11px] font-bold">{item.label}</text>
        <text x={item.x + item.w / 2} y="78" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-400 text-[9.5px] font-bold">参考健康线</text>
        <text x={item.x + item.w / 2} y="96" textAnchor="middle" className="fill-zinc-800 dark:fill-zinc-200 text-[9.5px]">{item.bench}</text>
        <line x1={item.x + 10} y1="112" x2={item.x + item.w - 10} y2="112" className="stroke-zinc-200 dark:stroke-zinc-700" />
        <text x={item.x + item.w / 2} y="130" textAnchor="middle" className="fill-amber-700 dark:fill-amber-400 text-[9px] font-semibold">异常修复</text>
        <text x={item.x + item.w / 2} y="145" textAnchor="middle" className="fill-zinc-600 dark:fill-zinc-400 text-[9px]">{item.fix}</text>
      </g>
    ))}
    <rect x="14" y="172" width="692" height="34" rx="8" className="fill-zinc-100 dark:fill-zinc-800" />
    <text x="360" y="193" textAnchor="middle" className="fill-zinc-800 dark:fill-zinc-200 text-[11px] font-semibold">
      止损与扩量：48–72h 不达标果断止损 ｜ 冠军组稳 3 天后每 2–3 天 +20%–30% 预算 + 每 2 周上新 ≥2 轮播 + 2 Reels
    </text>
  </svg>
);

const SvgPackagingCase: React.FC = () => (
  <svg viewBox="0 0 720 230" className="w-full h-auto" role="img" aria-label="定制礼盒包装厂 30 天实盘对比">
    <rect x="16" y="18" width="214" height="194" rx="12" className="fill-rose-50/70 dark:fill-rose-950/25 stroke-rose-300 dark:stroke-rose-800" />
    <text x="123" y="42" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[12px] font-bold">上月踩坑：iPhone Boost</text>
    <text x="123" y="70" textAnchor="middle" className="fill-zinc-800 dark:fill-zinc-200 text-[11px]">花费 $900（苹果先抽走 $270）</text>
    <text x="123" y="96" textAnchor="middle" className="fill-zinc-600 dark:fill-zinc-400 text-[10px]">电脑大字促销海报一键速推全球</text>
    <text x="123" y="128" textAnchor="middle" className="fill-zinc-700 dark:fill-zinc-300 text-[10.5px]">300+ 点赞 / 40 条问买 2 个送女友</text>
    <text x="123" y="164" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[13px] font-bold">仅 2 条有效 B 端 → 亏损</text>

    <rect x="252" y="18" width="216" height="194" rx="12" className="fill-purple-50/70 dark:fill-purple-950/25 stroke-purple-300 dark:stroke-purple-800" />
    <text x="360" y="42" textAnchor="middle" className="fill-purple-700 dark:fill-purple-300 text-[12px] font-bold">第 1 轮（第 1–10 天）</text>
    <text x="360" y="70" textAnchor="middle" className="fill-zinc-800 dark:fill-zinc-200 text-[11px]">Ads Manager $80/天（耗 $800）</text>
    <text x="360" y="96" textAnchor="middle" className="fill-zinc-600 dark:fill-zinc-400 text-[10px]">九宫格+2 Reels+4:5 轮播+ManyChat</text>
    <text x="360" y="126" textAnchor="middle" className="fill-zinc-700 dark:fill-zinc-300 text-[10.5px]">86 条 DM ($9.3) → 31 条有效 B 端 (36%)</text>
    <text x="360" y="150" textAnchor="middle" className="fill-purple-700 dark:fill-purple-300 text-[10.5px] font-semibold">4:5 轮播 Save Rate 0.92%</text>
    <text x="360" y="180" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-400 text-[12px] font-bold">有效成本 $25.8（&lt; $30 达标）</text>

    <rect x="490" y="18" width="214" height="194" rx="12" className="fill-emerald-50/80 dark:fill-emerald-950/25 stroke-emerald-400 dark:stroke-emerald-700" />
    <text x="597" y="42" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-300 text-[12px] font-bold">第 2 轮（第 11–30 天）</text>
    <text x="597" y="70" textAnchor="middle" className="fill-zinc-800 dark:fill-zinc-200 text-[11px]">总耗 $2,800（含 $15/天暖池+达人）</text>
    <text x="597" y="96" textAnchor="middle" className="fill-zinc-700 dark:fill-zinc-300 text-[10.5px]">112 条有效 B 端询盘（均价 $25.0）</text>
    <text x="597" y="124" textAnchor="middle" className="fill-zinc-700 dark:fill-zinc-300 text-[10.5px]">当月寄出 22 套定制样盒</text>
    <text x="597" y="154" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-300 text-[11.5px] font-bold">45 天签约 5 单合计 $54,000</text>
    <text x="597" y="182" textAnchor="middle" className="fill-pink-600 dark:fill-pink-400 text-[14px] font-extrabold">首月 ROAS 19.3x</text>
  </svg>
);
