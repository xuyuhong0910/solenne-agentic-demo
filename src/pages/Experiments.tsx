import { experiment } from '../data/mock'
import { Card, SectionTitle, StatusPill } from '../components/ui'

export function ExperimentsPage() {
  const metrics = [
    { key: 'discovery', label: '发现率' },
    { key: 'recommendation', label: '推荐率' },
    { key: 'top', label: '首推率' },
    { key: 'citation', label: '引用率' },
  ] as const

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-xs font-medium uppercase tracking-[0.16em] text-accent">
            Experiments
          </div>
          <h1 className="mt-2 font-display text-3xl tracking-tight">曝光实验</h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate">
            曝光基线来自固定 Query × 渠道 × 重复运行的实验结果，不是平台官方分数。本页数字为 Demo 模拟数据。
          </p>
        </div>
        <StatusPill tone="warn">Demo simulated data</StatusPill>
      </div>

      <Card>
        <div className="flex items-start justify-between gap-4">
          <div>
            <StatusPill tone="accent">已测量</StatusPill>
            <h2 className="mt-3 font-display text-2xl">{experiment.name}</h2>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-slate">
              假设：{experiment.hypothesis}
            </p>
          </div>
          <StatusPill tone="success">{experiment.confidence}</StatusPill>
        </div>

        <div className="mt-5 grid grid-cols-4 gap-3 text-sm">
          <div className="rounded-xl bg-canvas px-4 py-3">
            <div className="text-xs text-mute">测试 SKU</div>
            <div className="mt-1 font-semibold leading-5">
              {experiment.testSkus.join(', ')}
            </div>
          </div>
          <div className="rounded-xl bg-canvas px-4 py-3">
            <div className="text-xs text-mute">对照 SKU</div>
            <div className="mt-1 font-semibold leading-5">
              {experiment.controlSkus.join(', ')}
            </div>
          </div>
          <div className="rounded-xl bg-canvas px-4 py-3">
            <div className="text-xs text-mute">Query 集</div>
            <div className="mt-1 font-semibold">
              {experiment.queries} 个固定 Query
            </div>
          </div>
          <div className="rounded-xl bg-canvas px-4 py-3">
            <div className="text-xs text-mute">重复次数</div>
            <div className="mt-1 font-semibold">
              每 Query × 渠道 {experiment.runsPerQuery} 次
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2 text-xs">
          <StatusPill tone="need">送礼</StatusPill>
          <StatusPill tone="need">预算 ≤ $75</StatusPill>
          <StatusPill tone="need">本周送达</StatusPill>
        </div>
      </Card>

      <div className="grid grid-cols-4 gap-4">
        {metrics.map((m) => (
          <Card key={m.key} className="!p-4">
            <div className="text-xs uppercase tracking-wide text-mute">
              {m.label}
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
              <div>
                <div className="text-mute">优化前</div>
                <div className="font-display text-2xl">
                  {experiment.before[m.key]}%
                </div>
              </div>
              <div>
                <div className="text-mute">优化后</div>
                <div className="font-display text-2xl text-success">
                  {experiment.after[m.key]}%
                </div>
              </div>
            </div>
            <div className="mt-3 text-xs text-slate">
              对照同期 +{experiment.controlDelta[m.key]}% · 净变化 +
              {experiment.net[m.key]}%
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Card>
          <SectionTitle
            title="差分公式"
            subtitle="比单纯前后对比更可靠，但仍不能自动证明因果"
          />
          <pre className="overflow-x-auto rounded-xl bg-ink px-4 py-4 text-xs leading-6 text-[#f7f1e8]/85">
{`净变化 =
（测试 SKU 优化后 - 测试 SKU 基线）
-
（对照 SKU 同期 - 对照 SKU 基线）`}
          </pre>
        </Card>

        <Card>
          <SectionTitle title="混杂因素记录" />
          <ul className="space-y-2 text-sm text-slate">
            {experiment.confounders.map((c) => (
              <li key={c} className="rounded-lg bg-canvas px-3 py-2">
                • {c}
              </li>
            ))}
          </ul>
          <div className="mt-4 rounded-xl border border-dashed border-line px-3 py-3 text-xs leading-5 text-slate">
            样本有限时使用「初步正向信号 / 无稳定变化 / 结果不一致 / 需要扩大样本」，避免过早写“显著提升”。
          </div>
        </Card>
      </div>
    </div>
  )
}
