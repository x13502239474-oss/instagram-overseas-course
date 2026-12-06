# Instagram 海外社媒实战学习课程 PWA

面向零基础外贸与跨境供应链团队的 **Instagram 海外精准付费投流获客实战学习 PWA**。

## 课程核心模块（四阶段 · 七大章节）

1. **第一阶段：视觉选品与商业基建**
   - 第 1 章：Instagram 投流底层逻辑、人群特征与高转化选品（IG vs FB 拆分、S/A/B/C 品类矩阵、三大转化链路）
   - 第 2 章：Instagram 专业账号搭建、九宫格门面与资产绑定（避坑 Boost 30% 苹果税、BM 绑定、5 大 Highlights、3:4 主页网格安全区）
2. **第二阶段：高审美素材与纯版位实操**
   - 第 3 章：Instagram 高审美视觉素材创作（9:16 Reels、4:5 轮播二次曝光与收藏率、Stories 安全区、Partnership Ads 达人白名单、英文文案模板）
   - 第 4 章：Meta Ads Manager 纯 IG 版位搭建与 DM 自动化配置（锁死纯 IG 4 大版位、Click-to-IG DM + ManyChat 自动筛客、6 项上线终检）
3. **第三阶段：精准买家定向与指标诊断**
   - 第 5 章：Instagram 精准买家定向与高价值暖池搭建（1-3-3 赛马架构、60 天收藏/30 天访客/90 天私信再营销与 1%–3% LAL）
   - 第 6 章：IG 专属指标诊断矩阵与稳步扩量 SOP（CTR Link、Save Rate、Cost per DM、有效 B 端率、Frequency 互动诊断与 48–72h 止损扩量）
4. **第四阶段：私信成交与 30 天实盘复盘**
   - 第 7 章：IG DM 高转化跟进 SOP 与定制包装厂实盘复盘（3 步破冰导流话术、10 秒样品间实拍视频、广州礼盒厂 $2,800 撬动 $54,000 全拆解）

## 技术特性

- React 18 + TypeScript + Vite 6 + Tailwind CSS v4
- 真正可安装的 PWA（`vite-plugin-pwa` + Workbox 离线缓存 + `manifest.webmanifest`）
- Mobile-First 与 iPhone Safari / 主屏幕独立 PWA 安全区域适配（`viewport-fit=cover`、`env(safe-area-inset-top)` / `env(safe-area-inset-bottom)`）
- 浅色（默认）/ 深色阅读模式切换
- 本地 `localStorage` 持久化：学习进度、阅读位置恢复、重点收藏、个人笔记（支持 Markdown 导出）、全文搜索、22 项实战清单

## 本地开发与构建

```bash
npm install
node scripts/generate-icons.mjs
npm run dev
npm run build
```
