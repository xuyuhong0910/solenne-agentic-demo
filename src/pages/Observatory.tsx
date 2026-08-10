import {
  competitorInsights,
  observatoryQuery,
  observatoryResults,
} from '../data/mock'
import { Card, SectionTitle, StatusPill } from '../components/ui'

export function ObservatoryPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-xs font-medium uppercase tracking-[0.16em] text-accent">
            AI Observatory
          </div>
          <h1 className="mt-2 font-display text-3xl tracking-tight">
            AI 推荐观察
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate">
            观察真实 AI 渠道里“被搜出来的商品”具备哪些证据。相关特征可形成排序假设，但不能直接当作因果结论。
          </p>
        </div>
        <StatusPill tone="warn">观察假设 · 非因果</StatusPill>
      </div>

      <Card>
        <div className="flex gap-3">
          <input
            readOnly
            value={observatoryQuery}
            className="flex-1 rounded-xl border border-line bg-canvas px-4 py-3 text-sm"
          />
          <button className="rounded-xl bg-ink px-5 py-3 text-sm font-semibold text-white">
            运行观察
          </button>
        </div>
        <div className="mt-3 flex flex-wrap gap-2 text-xs">
          <StatusPill>US · EN · USD</StatusPill>
          <StatusPill>未登录</StatusPill>
          <StatusPill>购物模式</StatusPill>
          <StatusPill tone="need">送礼 + 预算 + 时效</StatusPill>
        </div>
      </Card>

      <div className="grid grid-cols-[1.4fr_0.8fr] gap-4">
        <div className="grid grid-cols-3 gap-4">
          {observatoryResults.map((col) => (
            <Card key={col.channel} className="!p-4">
              <SectionTitle title={col.channel} />
              <div className="space-y-3">
                {col.items.map((item) => (
                  <div
                    key={`${col.channel}-${item.rank}`}
                    className={`rounded-xl border px-3 py-3 ${
                      item.ours
                        ? 'border-accent bg-accent-soft/60'
                        : 'border-line bg-canvas/70'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="text-xs font-semibold text-mute">
                        #{item.rank}
                      </div>
                      <div className="flex gap-1">
                        {item.ad ? <StatusPill tone="warn">广告</StatusPill> : null}
                        {item.ours ? (
                          <StatusPill tone="accent">本店</StatusPill>
                        ) : null}
                      </div>
                    </div>
                    <div className="mt-2 text-sm font-semibold leading-5">
                      {item.name}
                    </div>
                    <div className="mt-1 text-xs text-mute">
                      {item.merchant} · {item.price}
                    </div>
                    <p className="mt-2 text-xs leading-5 text-slate">
                      {item.reason}
                    </p>
                    <div className="mt-2">
                      <StatusPill tone={item.cited ? 'success' : 'neutral'}>
                        {item.cited ? '有引用' : '无引用'}
                      </StatusPill>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>

        <div className="space-y-4">
          <Card>
            <SectionTitle
              title="为什么竞品被推荐"
              subtitle="观察到的高频证据，非已确认排名因素"
            />
            <ol className="space-y-2 text-sm text-slate">
              <li>1. 明确写 14K gold-filled</li>
              <li>2. 公开制作 / 送达时效</li>
              <li>3. 刻字与退货边界透明</li>
              <li>4. 生日石变体组成组</li>
              <li>5. Gift box / 送礼场景图</li>
            </ol>
            <div className="mt-4 rounded-xl border border-dashed border-line bg-canvas px-3 py-3 text-xs leading-5 text-slate">
              这些是相关特征。下一步应做同品类匹配竞品比较，再用优化前后实验验证。
            </div>
          </Card>

          <Card>
            <SectionTitle title="证据对比矩阵" />
            <div className="space-y-2">
              {competitorInsights.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-[1.3fr_0.55fr_0.55fr] items-center gap-2 rounded-lg bg-canvas px-3 py-2 text-xs"
                >
                  <div className="font-medium text-ink-soft">{row.label}</div>
                  <div className={row.ours ? 'text-success' : 'text-danger'}>
                    本店 {row.ours ? '✓' : '✕'}
                  </div>
                  <div
                    className={row.competitor ? 'text-success' : 'text-danger'}
                  >
                    竞品 {row.competitor ? '✓' : '✕'}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
