import { protocolRules } from '../data/mock'
import { Card, StatusPill } from '../components/ui'

export function ProtocolPage() {
  return (
    <div className="space-y-6">
      <div>
        <div className="text-xs font-medium uppercase tracking-[0.16em] text-accent">
          Protocol Center
        </div>
        <h1 className="mt-2 font-display text-3xl tracking-tight">协议规则</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-slate">
          不堆原文，而是把规则映射到受影响商品：标准要求、当前差异、证据等级与示例。
        </p>
      </div>

      <div className="flex flex-wrap gap-2 text-xs">
        {[
          '商品发现',
          '结构化数据',
          '爬虫与索引',
          '结账交易',
          '支付授权',
          '合规边界',
        ].map((item) => (
          <span
            key={item}
            className="rounded-full border border-line bg-white px-3 py-1.5 text-slate"
          >
            {item}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4">
        {protocolRules.map((rule) => (
          <Card key={rule.id}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-xs text-mute">{rule.protocol}</div>
                <h3 className="mt-1 text-lg font-semibold">{rule.title}</h3>
              </div>
              <div className="flex gap-2">
                <StatusPill tone="accent">{rule.level}</StatusPill>
                <StatusPill>{rule.type}</StatusPill>
              </div>
            </div>
            <p className="mt-3 text-sm leading-6 text-slate">{rule.summary}</p>
            <div className="mt-4 rounded-xl bg-canvas px-3 py-3 text-xs leading-5 text-ink-soft">
              示例：{rule.example}
            </div>
            <div className="mt-4 flex items-center justify-between text-xs text-mute">
              <span>
                不符合 {rule.affected} / 适用 {rule.total}
              </span>
              <button className="font-semibold text-accent">查看受影响商品</button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
