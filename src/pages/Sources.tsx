import { dataSources } from '../data/mock'
import { Card, SectionTitle, StatusPill } from '../components/ui'

export function SourcesPage() {
  return (
    <div className="space-y-6">
      <div>
        <div className="text-xs font-medium uppercase tracking-[0.16em] text-accent">
          Data Sources
        </div>
        <h1 className="mt-2 font-display text-3xl tracking-tight">数据来源</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-slate">
          三档接入：公开诊断 → 商家导入 → 平台授权连接。珠宝案例额外接入供应商材质说明与刻字退货数据。
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          {
            title: '公开诊断',
            desc: 'URL / Sitemap / robots / JSON-LD',
            tone: 'neutral' as const,
          },
          {
            title: '商家导入',
            desc: 'CSV / Feed / 评价 / 客服 / 材质说明',
            tone: 'accent' as const,
          },
          {
            title: '已连接',
            desc: 'Shopify / GMC / Reviews / Analytics',
            tone: 'success' as const,
          },
        ].map((item) => (
          <Card key={item.title}>
            <StatusPill tone={item.tone}>{item.title}</StatusPill>
            <p className="mt-3 text-sm text-slate">{item.desc}</p>
          </Card>
        ))}
      </div>

      <Card>
        <SectionTitle title="已接入数据源" />
        <div className="overflow-hidden rounded-xl border border-line">
          <table className="w-full text-left text-sm">
            <thead className="bg-canvas text-xs uppercase tracking-wide text-mute">
              <tr>
                <th className="px-4 py-3 font-medium">数据源</th>
                <th className="px-4 py-3 font-medium">接入方式</th>
                <th className="px-4 py-3 font-medium">状态</th>
                <th className="px-4 py-3 font-medium">范围</th>
                <th className="px-4 py-3 font-medium">最近同步</th>
              </tr>
            </thead>
            <tbody>
              {dataSources.map((s) => (
                <tr key={s.name} className="border-t border-line">
                  <td className="px-4 py-3 font-semibold">{s.name}</td>
                  <td className="px-4 py-3">{s.mode}</td>
                  <td className="px-4 py-3">
                    <StatusPill
                      tone={
                        s.status === '警告'
                          ? 'warn'
                          : s.status === '待接入'
                            ? 'neutral'
                            : 'success'
                      }
                    >
                      {s.status}
                    </StatusPill>
                  </td>
                  <td className="px-4 py-3 text-slate">{s.scope}</td>
                  <td className="px-4 py-3 text-mute">{s.lastSync}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
