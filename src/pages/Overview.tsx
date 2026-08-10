import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  BarChart,
  Bar,
  CartesianGrid,
} from 'recharts'
import {
  channelCompare,
  exposureTrend,
  gates,
  merchant,
  priorityActions,
} from '../data/mock'
import type { PageId } from '../data/mock'
import { Card, GateBadge, SectionTitle, SeverityBadge, StatusPill } from '../components/ui'

export function OverviewPage({ onNavigate }: { onNavigate: (id: PageId) => void }) {
  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-xs font-medium uppercase tracking-[0.16em] text-accent">
            Merchant Overview
          </div>
          <h1 className="mt-2 font-display text-3xl tracking-tight text-ink">
            商家总览
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate">
            先看准入与问题状态，而不是单一推荐概率。准备度用于诊断；真实曝光来自固定
            Query 实验。本 Demo 使用模拟数据。
          </p>
        </div>
        <StatusPill tone="warn">模拟数据</StatusPill>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {[
          { label: '已扫描商品', value: merchant.scannedProducts },
          { label: '关键 Gap', value: merchant.criticalGaps },
          { label: '准入阻断商品', value: merchant.blockedProducts },
          { label: '进行中实验', value: merchant.runningExperiments },
        ].map((item) => (
          <Card key={item.label} className="!p-4">
            <div className="text-xs font-medium uppercase tracking-wide text-mute">
              {item.label}
            </div>
            <div className="mt-2 font-display text-3xl">{item.value}</div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-5 gap-3">
        {gates.map((gate) => (
          <Card key={gate.id} className="!p-4">
            <div className="flex items-center justify-between gap-2">
              <div className="text-sm font-semibold">{gate.label}</div>
              <GateBadge status={gate.status} />
            </div>
            <div className="mt-3 text-lg font-semibold text-ink-soft">
              {gate.countLabel}
            </div>
            <div className="mt-1 text-xs leading-5 text-slate">{gate.detail}</div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-[1.25fr_0.75fr] gap-4">
        <Card>
          <SectionTitle
            title="优先处理事项"
            subtitle="每条问题绑定标准依据与建议动作，点击可进入商品工作台"
          />
          <div className="space-y-3">
            {priorityActions.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate('product')}
                className="w-full rounded-xl border border-line bg-canvas/70 px-4 py-3 text-left transition hover:border-accent/40 hover:bg-accent-soft/50"
              >
                <div className="flex items-center gap-2">
                  <SeverityBadge severity={item.severity} />
                  <div className="text-sm font-semibold">{item.title}</div>
                </div>
                <div className="mt-2 grid grid-cols-3 gap-3 text-xs text-slate">
                  <div>
                    <div className="text-mute">影响</div>
                    <div className="mt-0.5 text-ink-soft">{item.impact}</div>
                  </div>
                  <div>
                    <div className="text-mute">标准</div>
                    <div className="mt-0.5 text-ink-soft">{item.standard}</div>
                  </div>
                  <div>
                    <div className="text-mute">建议动作</div>
                    <div className="mt-0.5 text-ink-soft">{item.action}</div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </Card>

        <Card>
          <SectionTitle title="准备度说明" subtitle="分数 ≠ 推荐概率" />
          <div className="rounded-2xl bg-ink px-5 py-6 text-[#f7f1e8]">
            <div className="text-xs uppercase tracking-[0.16em] text-[#c4a574]">
              AI Readiness
            </div>
            <div className="mt-2 font-display text-5xl">64</div>
            <p className="mt-3 text-sm leading-6 text-white/70">
              当前主要阻断来自材质冲突、变体未成组、送礼时效证据不足。低敏声明已拦截，不会自动发布。
            </p>
            <button
              onClick={() => onNavigate('product')}
              className="mt-5 rounded-xl bg-[#c4a574] px-4 py-2 text-sm font-semibold text-ink"
            >
              打开生日石项链工作台
            </button>
          </div>
          <div className="mt-4 rounded-xl border border-dashed border-line bg-canvas px-4 py-3 text-xs leading-5 text-slate">
            曝光指标来自固定 Query 实验观测，不代表平台官方排名。优化后请用对照
            SKU 差分验证。
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Card>
          <SectionTitle
            title="AI 曝光趋势"
            subtitle="发现率 / 推荐率 / 引用率（模拟实验）"
          />
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={exposureTrend}>
                <CartesianGrid stroke="#ebe4da" vertical={false} />
                <XAxis dataKey="week" tick={{ fill: '#9a9288', fontSize: 12 }} />
                <YAxis tick={{ fill: '#9a9288', fontSize: 12 }} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="discovery"
                  stroke="#9a7b4f"
                  strokeWidth={2}
                  dot={false}
                  name="发现率 %"
                />
                <Line
                  type="monotone"
                  dataKey="recommendation"
                  stroke="#2f6b4f"
                  strokeWidth={2}
                  dot={false}
                  name="推荐率 %"
                />
                <Line
                  type="monotone"
                  dataKey="citation"
                  stroke="#b7791f"
                  strokeWidth={2}
                  dot={false}
                  name="引用率 %"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <SectionTitle
            title="渠道对比"
            subtitle="同一送礼 Query 集下的渠道表现"
          />
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={channelCompare}>
                <CartesianGrid stroke="#ebe4da" vertical={false} />
                <XAxis dataKey="channel" tick={{ fill: '#9a9288', fontSize: 12 }} />
                <YAxis tick={{ fill: '#9a9288', fontSize: 12 }} />
                <Tooltip />
                <Bar
                  dataKey="discovery"
                  fill="#9a7b4f"
                  radius={[6, 6, 0, 0]}
                  name="发现率 %"
                />
                <Bar
                  dataKey="recommendation"
                  fill="#c4a574"
                  radius={[6, 6, 0, 0]}
                  name="推荐率 %"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  )
}
