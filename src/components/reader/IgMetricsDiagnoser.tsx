import React, { useMemo, useState } from 'react';
import { Activity, AlertCircle, CheckCircle2 } from 'lucide-react';

export const IgMetricsDiagnoser: React.FC = () => {
  const [format, setFormat] = useState<'carousel' | 'reels'>('carousel');
  const [market, setMarket] = useState<'tier1' | 'emerging'>('tier1');
  const [ctr, setCtr] = useState('1.1');
  const [saveRate, setSaveRate] = useState('0.55');
  const [costPerDm, setCostPerDm] = useState('11');
  const [b2bRate, setB2bRate] = useState('35');
  const [frequency, setFrequency] = useState('1.9');

  const diagnosis = useMemo(() => {
    const numCtr = parseFloat(ctr) || 0;
    const numSave = parseFloat(saveRate) || 0;
    const numDmCost = parseFloat(costPerDm) || 0;
    const numB2b = parseFloat(b2bRate) || 0;
    const numFreq = parseFloat(frequency) || 0;

    const ctrMin = format === 'carousel' ? 1.2 : 1.0;
    const dmMax = market === 'tier1' ? 18 : 7;

    const issues: { metric: string; status: 'ok' | 'warn'; text: string }[] = [];

    if (numCtr < 0.7) {
      issues.push({
        metric: '链接点击率 (CTR Link)',
        status: 'warn',
        text: `当前 ${numCtr}%（低于 0.7% 警戒线，健康参考 ${format === 'carousel' ? '>1.2%' : '>1.0%'}）：视觉质感不够高级、前 2 秒平淡无奇或贴字太土！建议立即更换干净自然光实拍主图与更强开场动作。`,
      });
    } else if (numCtr < ctrMin) {
      issues.push({
        metric: '链接点击率 (CTR Link)',
        status: 'warn',
        text: `当前 ${numCtr}%，略低于参考基准（${format === 'carousel' ? '>1.2%' : '>1.0%'}），可重点微调前 2 秒开场钩子或首图居中标题。`,
      });
    } else {
      issues.push({
        metric: '链接点击率 (CTR Link)',
        status: 'ok',
        text: `当前 ${numCtr}% 达到健康基准（${format === 'carousel' ? '>1.2%' : '>1.0%'}），前端视觉吸睛力过关。`,
      });
    }

    if (numSave < 0.3) {
      issues.push({
        metric: '收藏率 (Save Rate)',
        status: 'warn',
        text: `当前 ${numSave}%（低于 0.3% 参考下限）：点赞可能不少但缺乏“选型/方案资料”价值。建议在 4:5 轮播中加入材质色卡、尺寸表与工艺结构拆解。`,
      });
    } else {
      issues.push({
        metric: '收藏率 (Save Rate)',
        status: 'ok',
        text: `当前 ${numSave}% 处于健康区间（参考 >0.3%–0.8%，优秀轮播 1%+），可同步沉淀“60天收藏受众”做再营销。`,
      });
    }

    if (numDmCost > dmMax) {
      issues.push({
        metric: '单条私信成本 (Cost per DM)',
        status: 'warn',
        text: `当前 $${numDmCost} 高于参考区间（${market === 'tier1' ? '欧美澳 $6–$18' : '新兴/中东 $2–$7'}）：若点击高但没人发消息，立刻把泛泛的 Contact us 改为具体诱饵 DM 'CATALOG' for 2026 Price List & Free Sample Policy。`,
      });
    } else {
      issues.push({
        metric: '单条私信成本 (Cost per DM)',
        status: 'ok',
        text: `当前 $${numDmCost} 落在参考区间内（${market === 'tier1' ? '欧美澳 $6–$18' : '新兴/中东 $2–$7'}）。`,
      });
    }

    if (numB2b < 15) {
      issues.push({
        metric: 'DM 有效 B 端转化率',
        status: 'warn',
        text: `当前 ${numB2b}%（低于 15% 红线，参考健康 30%–50%）：个人消费者泛滥！立刻在首图/视频第 1 秒醒目标注 B2B & Brands Only · MOQ 50+，并开启 ManyChat 自动问询过滤。`,
      });
    } else if (numB2b < 30) {
      issues.push({
        metric: 'DM 有效 B 端转化率',
        status: 'warn',
        text: `当前 ${numB2b}% 略低于 30%–50% 理想区间，可在破冰词与文案前 80 字符再次强化起订门槛。`,
      });
    } else {
      issues.push({
        metric: 'DM 有效 B 端转化率',
        status: 'ok',
        text: `当前 ${numB2b}% 表现健康（参考 30%–50%），ManyChat 筛客过滤有效。`,
      });
    }

    if (numFreq >= 3.0) {
      issues.push({
        metric: '频次 (Frequency)',
        status: 'warn',
        text: `当前 ${numFreq} 已逼近或超过 3.0（冷启动参考 <2.2，稳态 <3.2）：IG 用户审美疲劳更快！若伴随 DM 成本上涨 30%，请立即上新全新视觉角度的 Reels 或轮播。`,
      });
    } else {
      issues.push({
        metric: '频次 (Frequency)',
        status: 'ok',
        text: `当前 ${numFreq} 处于安全区间（冷启动 <2.2，稳态 <3.2），可保持每 2 周至少更新 2 套新轮播 + 2 条新 Reels 防衰减。`,
      });
    }

    return issues;
  }, [format, market, ctr, saveRate, costPerDm, b2bRate, frequency]);

  return (
    <div className="my-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#17181e] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Activity className="h-5 w-5 text-pink-600 dark:text-pink-400" />
          <h4 className="text-sm sm:text-base font-bold text-zinc-900 dark:text-zinc-100">
            互动练习：IG 漏斗指标自测诊断器（对照第 6 章参考基准）
          </h4>
        </div>
        <span className="text-[11px] rounded-full bg-zinc-200/80 dark:bg-zinc-800 px-2.5 py-0.5 text-zinc-600 dark:text-zinc-400">
          纯本地计算
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <label className="block text-xs">
          <span className="font-medium text-zinc-700 dark:text-zinc-300">主投格式</span>
          <select
            value={format}
            onChange={(e) => setFormat(e.target.value as 'carousel' | 'reels')}
            className="mt-1 w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#121318] px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100"
          >
            <option value="carousel">Feed 4:5 轮播</option>
            <option value="reels">Reels 9:16 视频</option>
          </select>
        </label>

        <label className="block text-xs">
          <span className="font-medium text-zinc-700 dark:text-zinc-300">目标市场梯队</span>
          <select
            value={market}
            onChange={(e) => setMarket(e.target.value as 'tier1' | 'emerging')}
            className="mt-1 w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#121318] px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100"
          >
            <option value="tier1">欧美澳 ($6–$18)</option>
            <option value="emerging">新兴/中东 ($2–$7)</option>
          </select>
        </label>

        <label className="block text-xs">
          <span className="font-medium text-zinc-700 dark:text-zinc-300">CTR Link (%)</span>
          <input
            type="number"
            step="0.1"
            value={ctr}
            onChange={(e) => setCtr(e.target.value)}
            className="mt-1 w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#121318] px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100"
          />
        </label>

        <label className="block text-xs">
          <span className="font-medium text-zinc-700 dark:text-zinc-300">Save Rate (%)</span>
          <input
            type="number"
            step="0.05"
            value={saveRate}
            onChange={(e) => setSaveRate(e.target.value)}
            className="mt-1 w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#121318] px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100"
          />
        </label>

        <label className="block text-xs">
          <span className="font-medium text-zinc-700 dark:text-zinc-300">单条 DM 成本 ($)</span>
          <input
            type="number"
            step="0.5"
            value={costPerDm}
            onChange={(e) => setCostPerDm(e.target.value)}
            className="mt-1 w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#121318] px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100"
          />
        </label>

        <label className="block text-xs">
          <span className="font-medium text-zinc-700 dark:text-zinc-300">DM 有效 B 端率 (%)</span>
          <input
            type="number"
            step="1"
            value={b2bRate}
            onChange={(e) => setB2bRate(e.target.value)}
            className="mt-1 w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#121318] px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100"
          />
        </label>

        <label className="block text-xs">
          <span className="font-medium text-zinc-700 dark:text-zinc-300">频次 Frequency</span>
          <input
            type="number"
            step="0.1"
            value={frequency}
            onChange={(e) => setFrequency(e.target.value)}
            className="mt-1 w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-[#121318] px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100"
          />
        </label>
      </div>

      <div className="space-y-2 pt-1">
        {diagnosis.map((item) => (
          <div
            key={item.metric}
            className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm ${
              item.status === 'ok'
                ? 'border-emerald-200/80 bg-emerald-50/60 dark:border-emerald-800/40 dark:bg-emerald-950/20 text-zinc-800 dark:text-zinc-200'
                : 'border-amber-200/80 bg-amber-50/70 dark:border-amber-800/40 dark:bg-amber-950/25 text-zinc-800 dark:text-zinc-200'
            }`}
          >
            {item.status === 'ok' ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400 mt-0.5" />
            ) : (
              <AlertCircle className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400 mt-0.5" />
            )}
            <div>
              <strong className="font-semibold">{item.metric}：</strong>
              <span>{item.text}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
