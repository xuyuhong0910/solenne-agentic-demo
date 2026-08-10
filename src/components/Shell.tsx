import {
  Boxes,
  FlaskConical,
  LayoutDashboard,
  PackageSearch,
  Radar,
  ScrollText,
  Settings,
  Database,
} from 'lucide-react'
import type { PageId } from '../data/mock'
import { merchant } from '../data/mock'

const nav: { id: PageId; label: string; icon: React.ElementType }[] = [
  { id: 'overview', label: '总览', icon: LayoutDashboard },
  { id: 'products', label: '商品库', icon: Boxes },
  { id: 'product', label: '商品工作台', icon: PackageSearch },
  { id: 'observatory', label: 'AI 推荐观察', icon: Radar },
  { id: 'experiments', label: '曝光实验', icon: FlaskConical },
  { id: 'protocol', label: '协议规则', icon: ScrollText },
  { id: 'sources', label: '数据来源', icon: Database },
]

export function Shell({
  page,
  onNavigate,
  children,
}: {
  page: PageId
  onNavigate: (id: PageId) => void
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <div className="flex min-h-screen">
        <aside className="sticky top-0 flex h-screen w-60 shrink-0 flex-col border-r border-white/10 bg-ink text-[#f7f1e8]">
          <div className="border-b border-white/10 px-5 py-5">
            <div className="text-[11px] uppercase tracking-[0.18em] text-[#c4a574]">
              Agentic Commerce
            </div>
            <div className="mt-2 font-display text-xl tracking-tight">
              商品准备度
            </div>
            <div className="mt-1 text-xs text-white/55">珠宝 · 美国市场 Demo</div>
          </div>

          <nav className="flex-1 space-y-1 px-3 py-4">
            {nav.map((item) => {
              const Icon = item.icon
              const active = page === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition ${
                    active
                      ? 'bg-[#c4a574]/18 text-white'
                      : 'text-white/65 hover:bg-white/8 hover:text-white'
                  }`}
                >
                  <Icon size={16} />
                  {item.label}
                </button>
              )
            })}
          </nav>

          <div className="border-t border-white/10 px-3 py-4">
            <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-white/65">
              <Settings size={16} />
              设置
            </button>
            <div className="mt-3 rounded-xl bg-white/8 px-3 py-3">
              <div className="text-xs text-white/50">当前商家</div>
              <div className="mt-1 text-sm font-semibold">{merchant.name}</div>
              <div className="text-xs text-white/55">
                {merchant.market} · {merchant.platform}
              </div>
            </div>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-10 border-b border-line bg-panel/90 px-6 py-3 backdrop-blur">
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <div className="font-semibold">{merchant.name}</div>
              <span className="text-mute">/</span>
              <select className="rounded-lg border border-line bg-white px-2.5 py-1.5 text-sm">
                <option>美国市场</option>
                <option>英国市场</option>
              </select>
              <select className="rounded-lg border border-line bg-white px-2.5 py-1.5 text-sm">
                <option>全部渠道</option>
                <option>ChatGPT</option>
                <option>Google Shopping</option>
                <option>Perplexity</option>
              </select>
              <select className="rounded-lg border border-line bg-white px-2.5 py-1.5 text-sm">
                <option>近 30 天</option>
                <option>近 7 天</option>
                <option>近 90 天</option>
              </select>
              <div className="ml-auto text-xs text-mute">
                最近同步 · {merchant.lastSync}
              </div>
            </div>
          </header>

          <main className="mx-auto w-full max-w-[1280px] flex-1 px-6 py-6">
            {children}
          </main>
        </div>
      </div>
    </div>
  )
}
