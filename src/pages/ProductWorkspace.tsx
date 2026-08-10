import { useState } from 'react'
import {
  diagnoses,
  focusProduct,
  gapPanel,
  optimizeDiff,
  truthFields,
} from '../data/mock'
import type { PageId } from '../data/mock'
import {
  Card,
  SectionTitle,
  SeverityBadge,
  StatusPill,
} from '../components/ui'

const tabs = [
  '商品事实',
  '标准诊断',
  'Gap 分析',
  '优化方案',
  '渠道状态',
  '实验结果',
] as const

type Tab = (typeof tabs)[number]

const fieldTone: Record<
  string,
  'success' | 'warn' | 'danger' | 'accent' | 'neutral'
> = {
  confirmed: 'success',
  missing: 'danger',
  conflicting: 'warn',
  inferred: 'accent',
}

const fieldLabel: Record<string, string> = {
  confirmed: '已确认',
  missing: '缺失',
  conflicting: '冲突',
  inferred: '未证实',
}

export function ProductWorkspacePage({
  onNavigate,
}: {
  onNavigate: (id: PageId) => void
}) {
  const [tab, setTab] = useState<Tab>('Gap 分析')

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-xs font-medium uppercase tracking-[0.16em] text-accent">
            Product Workspace
          </div>
          <h1 className="mt-2 font-display text-3xl tracking-tight">
            {focusProduct.nameZh}
          </h1>
          <div className="mt-1 text-sm text-slate">{focusProduct.name}</div>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-slate">
            <span>{focusProduct.sku}</span>
            <span>·</span>
            <span>{focusProduct.price}</span>
            <span>·</span>
            <span>{focusProduct.stock}</span>
            <StatusPill tone="accent">Shopify</StatusPill>
            <StatusPill>Google</StatusPill>
            <StatusPill>OpenAI Feed</StatusPill>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-slate">
            目标 Query：
            <span className="ml-1 font-medium text-ink">
              “{focusProduct.query}”
            </span>
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => onNavigate('observatory')}
            className="rounded-xl border border-line bg-white px-4 py-2 text-sm font-semibold"
          >
            查看 AI 观察
          </button>
          <button
            onClick={() => onNavigate('experiments')}
            className="rounded-xl bg-ink px-4 py-2 text-sm font-semibold text-white"
          >
            打开实验
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 border-b border-line pb-px">
        {tabs.map((item) => (
          <button
            key={item}
            onClick={() => setTab(item)}
            className={`rounded-t-xl px-4 py-2.5 text-sm font-semibold transition ${
              tab === item
                ? 'bg-panel text-ink shadow-[0_-1px_0_#fffcf7,0_1px_0_#fffcf7] ring-1 ring-line'
                : 'text-slate hover:text-ink'
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {tab === '商品事实' && <TruthTab />}
      {tab === '标准诊断' && <DiagnosisTab />}
      {tab === 'Gap 分析' && <GapsTab />}
      {tab === '优化方案' && <OptimizeTab />}
      {tab === '渠道状态' && <ChannelsTab />}
      {tab === '实验结果' && (
        <Card>
          <SectionTitle
            title="关联实验"
            subtitle="该商品绑定「材质统一 + 送礼时效证据补齐」实验"
          />
          <p className="text-sm leading-6 text-slate">
            优化前发现率 16%，优化后 27%。对照 SKU 同期仅 +2%。结论：初步正向信号（模拟数据）。
          </p>
          <button
            onClick={() => onNavigate('experiments')}
            className="mt-4 rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-white"
          >
            查看实验详情
          </button>
        </Card>
      )}
    </div>
  )
}

function TruthTab() {
  return (
    <div className="grid grid-cols-[1fr_0.9fr] gap-4">
      <div className="space-y-4">
        {truthFields.map((group) => (
          <Card key={group.group}>
            <SectionTitle title={group.group} />
            <div className="grid grid-cols-2 gap-3">
              {group.fields.map((field) => (
                <div
                  key={field.label}
                  className="rounded-xl border border-line bg-canvas/70 px-3 py-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-xs text-mute">{field.label}</div>
                    <StatusPill tone={fieldTone[field.status]}>
                      {fieldLabel[field.status]}
                    </StatusPill>
                  </div>
                  <div className="mt-2 text-sm font-semibold leading-5">
                    {field.value}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>

      <Card className="h-fit">
        <SectionTitle title="证据抽屉" subtitle="Metal / 金属材质" />
        <div className="font-display text-2xl leading-snug">
          14K gold-filled brass
        </div>
        <p className="mt-2 text-sm text-slate">
          包金黄铜，不等于实心黄金（solid gold），也不等于普通镀金（gold plated）。
        </p>
        <div className="mt-4 space-y-3 text-sm">
          <div className="rounded-xl bg-success-soft px-3 py-2 text-success">
            ✓ 供应商材质说明：14K gold-filled over brass
          </div>
          <div className="rounded-xl bg-success-soft px-3 py-2 text-success">
            ✓ Shopify Metafield：metal_type = gold_filled
          </div>
          <div className="rounded-xl bg-danger-soft px-3 py-2 text-danger">
            ✕ 页面标题写 January Gold Necklace
          </div>
          <div className="rounded-xl bg-danger-soft px-3 py-2 text-danger">
            ✕ Feed 写 Gold Plated · $59.00
          </div>
        </div>
        <div className="mt-4 text-xs text-mute">
          最后确认：2026-08-08 · Merchant Admin
        </div>
      </Card>
    </div>
  )
}

function DiagnosisTab() {
  return (
    <div className="space-y-4">
      {diagnoses.map((item) => (
        <Card key={item.id}>
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <SeverityBadge severity={item.severity} />
                <h3 className="text-base font-semibold">{item.title}</h3>
              </div>
              <p className="mt-2 text-sm text-slate">
                <span className="font-medium text-ink">标准：</span>
                {item.standard}
              </p>
            </div>
            <StatusPill tone="accent">{item.evidence}</StatusPill>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3">
            {item.current.map((row) => (
              <div
                key={row.source}
                className="rounded-xl border border-line bg-canvas px-3 py-3"
              >
                <div className="text-xs text-mute">{row.source}</div>
                <div className="mt-1 text-sm font-semibold leading-5">
                  {row.value}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
            <div>
              <div className="text-xs text-mute">差异</div>
              <div className="mt-1 font-medium leading-6">{item.diff}</div>
            </div>
            <div>
              <div className="text-xs text-mute">影响</div>
              <div className="mt-1 font-medium leading-6">{item.impact}</div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}

function GapsTab() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-4">
        <Card className="!bg-need-soft/50">
          <div className="mb-2">
            <StatusPill tone="need">消费者需求</StatusPill>
          </div>
          <h3 className="font-semibold leading-6">{gapPanel.need.title}</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate">
            {gapPanel.need.points.map((p) => (
              <li key={p}>• {p}</li>
            ))}
          </ul>
        </Card>
        <Card>
          <div className="mb-2">
            <StatusPill tone="success">当前商品证据</StatusPill>
          </div>
          <h3 className="font-semibold">{gapPanel.current.title}</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate">
            {gapPanel.current.points.map((p) => (
              <li key={p}>• {p}</li>
            ))}
          </ul>
        </Card>
        <Card className="!bg-competitor-soft/50">
          <div className="mb-2">
            <StatusPill tone="competitor">竞品 / AI 观察</StatusPill>
          </div>
          <h3 className="font-semibold">{gapPanel.competitor.title}</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate">
            {gapPanel.competitor.points.map((p) => (
              <li key={p}>• {p}</li>
            ))}
          </ul>
        </Card>
      </div>

      <Card>
        <SectionTitle title={gapPanel.gap.title} />
        <div className="grid grid-cols-[1fr_1fr_1.2fr] gap-4 text-sm">
          <div className="rounded-xl border border-line bg-canvas px-4 py-4">
            <div className="text-xs text-mute">根因</div>
            <p className="mt-2 leading-6">{gapPanel.gap.rootCause}</p>
          </div>
          <div className="rounded-xl border border-dashed border-line bg-canvas px-4 py-4">
            <div className="text-xs text-mute">不是</div>
            <p className="mt-2 leading-6 text-slate">{gapPanel.gap.notCause}</p>
          </div>
          <div className="rounded-xl border border-line bg-canvas px-4 py-4">
            <div className="text-xs text-mute">关闭条件</div>
            <ul className="mt-2 space-y-1.5">
              {gapPanel.gap.closeConditions.map((c) => (
                <li key={c} className="flex gap-2">
                  <span className="text-success">✓</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-slate">
          <span className="rounded-lg bg-need-soft px-3 py-1.5 text-need">
            送礼 Query
          </span>
          <span>→</span>
          <span className="rounded-lg bg-line px-3 py-1.5">需求：本周送达 + 材质清楚</span>
          <span>→</span>
          <span className="rounded-lg bg-danger-soft px-3 py-1.5 text-danger">
            缺失：时效证据 / 材质冲突
          </span>
          <span>→</span>
          <span className="rounded-lg bg-competitor-soft px-3 py-1.5 text-competitor">
            竞品被推荐
          </span>
        </div>
      </Card>
    </div>
  )
}

function OptimizeTab() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <Card>
          <SectionTitle title="优化前" />
          <div className="rounded-xl bg-canvas px-4 py-4">
            <div className="text-xs text-mute">Title</div>
            <div className="mt-1 font-semibold leading-6">
              {optimizeDiff.beforeTitle}
            </div>
            <div className="mt-4 text-xs text-mute">Description</div>
            <p className="mt-1 text-sm leading-6 text-slate">
              {optimizeDiff.beforeBody}
            </p>
          </div>
        </Card>
        <Card>
          <SectionTitle
            title="优化后"
            action={
              <div className="flex flex-wrap gap-2">
                {optimizeDiff.tags.map((tag) => (
                  <StatusPill key={tag} tone="accent">
                    {tag}
                  </StatusPill>
                ))}
              </div>
            }
          />
          <div className="rounded-xl border border-accent/25 bg-accent-soft/50 px-4 py-4">
            <div className="text-xs text-mute">Title</div>
            <div className="mt-1 font-semibold leading-6">
              {optimizeDiff.afterTitle}
            </div>
            <div className="mt-4 text-xs text-mute">Description</div>
            <p className="mt-1 text-sm leading-6 text-slate">
              {optimizeDiff.afterBody}
            </p>
          </div>
        </Card>
      </div>

      <Card>
        <div className="grid grid-cols-3 gap-4 text-sm">
          <div>
            <div className="text-xs text-mute">为什么修改</div>
            <p className="mt-2 leading-6">{optimizeDiff.why}</p>
          </div>
          <div>
            <div className="text-xs text-mute">证据</div>
            <p className="mt-2 leading-6">{optimizeDiff.evidence}</p>
          </div>
          <div>
            <div className="text-xs text-mute">目标 Query</div>
            <ul className="mt-2 space-y-1 text-slate">
              {optimizeDiff.targetQueries.map((q) => (
                <li key={q}>• {q}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-5 rounded-xl border border-danger/20 bg-danger-soft/60 px-4 py-3">
          <div className="text-xs font-semibold text-danger">禁止自动发布的声明</div>
          <div className="mt-2 flex flex-wrap gap-2">
            {optimizeDiff.blockedClaims.map((c) => (
              <StatusPill key={c} tone="danger">
                {c}
              </StatusPill>
            ))}
          </div>
        </div>

        <div className="mt-5 flex gap-2">
          <button className="rounded-xl border border-line px-4 py-2 text-sm font-semibold">
            生成备选版本
          </button>
          <button className="rounded-xl border border-line px-4 py-2 text-sm font-semibold">
            校验事实绑定
          </button>
          <button className="rounded-xl bg-ink px-4 py-2 text-sm font-semibold text-white">
            提交商家确认
          </button>
        </div>
      </Card>
    </div>
  )
}

function ChannelsTab() {
  const channels = [
    {
      name: 'Shopify 商品页',
      status: '已发布',
      note: '标题仍写 Gold Necklace，材质需回写',
      tone: 'warn' as const,
    },
    {
      name: 'Schema.org',
      status: '不完整',
      note: '有 Offer，但缺少 ProductGroup / 材质属性',
      tone: 'accent' as const,
    },
    {
      name: 'Google Merchant',
      status: '警告',
      note: '材质与价格冲突警告',
      tone: 'warn' as const,
    },
    {
      name: 'OpenAI Feed',
      status: '待提交',
      note: '事实源已对齐，等待商家批准后上传',
      tone: 'success' as const,
    },
    {
      name: 'Meta Catalog',
      status: '已同步',
      note: '商品 ID 与 Pixel 已对齐',
      tone: 'success' as const,
    },
  ]
  return (
    <div className="grid grid-cols-2 gap-4">
      {channels.map((c) => (
        <Card key={c.name}>
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">{c.name}</h3>
            <StatusPill tone={c.tone}>{c.status}</StatusPill>
          </div>
          <p className="mt-3 text-sm leading-6 text-slate">{c.note}</p>
        </Card>
      ))}
    </div>
  )
}
