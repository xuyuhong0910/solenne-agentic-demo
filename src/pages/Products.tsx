import { products } from '../data/mock'
import type { PageId } from '../data/mock'
import { Card, SectionTitle, SeverityBadge, StatusPill } from '../components/ui'

export function ProductsPage({ onNavigate }: { onNavigate: (id: PageId) => void }) {
  return (
    <div className="space-y-6">
      <div>
        <div className="text-xs font-medium uppercase tracking-[0.16em] text-accent">
          Product Library
        </div>
        <h1 className="mt-2 font-display text-3xl tracking-tight">商品库</h1>
        <p className="mt-2 text-sm leading-6 text-slate">
          关注 AI Shopping 准备度：材质确认、变体状态、需求覆盖与最近曝光表现。
        </p>
      </div>

      <Card>
        <SectionTitle
          title="商品准备度看板"
          action={
            <div className="flex flex-wrap gap-2 text-xs">
              {['严重 Gap', '材质冲突', '变体未成组', '未被发现', '实验中'].map(
                (f) => (
                  <span
                    key={f}
                    className="rounded-full border border-line bg-canvas px-3 py-1 text-slate"
                  >
                    {f}
                  </span>
                ),
              )}
            </div>
          }
        />

        <div className="overflow-hidden rounded-xl border border-line">
          <table className="w-full text-left text-sm">
            <thead className="bg-canvas text-xs uppercase tracking-wide text-mute">
              <tr>
                <th className="px-4 py-3 font-medium">商品</th>
                <th className="px-4 py-3 font-medium">材质事实</th>
                <th className="px-4 py-3 font-medium">渠道</th>
                <th className="px-4 py-3 font-medium">阻断</th>
                <th className="px-4 py-3 font-medium">需求覆盖</th>
                <th className="px-4 py-3 font-medium">AI 状态</th>
                <th className="px-4 py-3 font-medium">严重度</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr
                  key={p.id}
                  className="cursor-pointer border-t border-line hover:bg-accent-soft/40"
                  onClick={() => onNavigate('product')}
                >
                  <td className="px-4 py-4">
                    <div className="font-semibold text-ink">{p.name}</div>
                    <div className="mt-1 text-xs text-mute">
                      {p.sku} · {p.price} · {p.stock}
                    </div>
                  </td>
                  <td className="px-4 py-4 text-xs text-slate">{p.material}</td>
                  <td className="px-4 py-4">
                    <div className="flex flex-wrap gap-1">
                      {p.channels.map((c) => (
                        <StatusPill key={c}>{c}</StatusPill>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-4 font-semibold">{p.blockers}</td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-20 overflow-hidden rounded-full bg-line">
                        <div
                          className="h-full rounded-full bg-accent"
                          style={{ width: `${p.coverage}%` }}
                        />
                      </div>
                      <span className="text-xs text-slate">{p.coverage}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-slate">{p.aiStatus}</td>
                  <td className="px-4 py-4">
                    <SeverityBadge severity={p.severity} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
