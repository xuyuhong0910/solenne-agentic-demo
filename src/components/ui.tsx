import type { GateStatus, Severity } from '../data/mock'

export function SeverityBadge({ severity }: { severity: Severity }) {
  const map = {
    critical: 'bg-danger-soft text-danger',
    high: 'bg-warn-soft text-warn',
    medium: 'bg-accent-soft text-accent',
    low: 'bg-line text-slate',
  }
  const label = {
    critical: '严重',
    high: '高',
    medium: '中',
    low: '低',
  }
  return (
    <span
      className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold ${map[severity]}`}
    >
      {label[severity]}
    </span>
  )
}

export function GateBadge({ status }: { status: GateStatus }) {
  const map = {
    passed: 'bg-success-soft text-success',
    blocked: 'bg-danger-soft text-danger',
    warning: 'bg-warn-soft text-warn',
    partial: 'bg-accent-soft text-accent',
  }
  const label = {
    passed: '通过',
    blocked: '阻断',
    warning: '警告',
    partial: '部分',
  }
  return (
    <span
      className={`inline-flex rounded-md px-2 py-0.5 text-xs font-semibold ${map[status]}`}
    >
      {label[status]}
    </span>
  )
}

export function StatusPill({
  children,
  tone = 'neutral',
}: {
  children: React.ReactNode
  tone?:
    | 'neutral'
    | 'success'
    | 'warn'
    | 'danger'
    | 'accent'
    | 'need'
    | 'competitor'
}) {
  const map = {
    neutral: 'bg-line text-slate',
    success: 'bg-success-soft text-success',
    warn: 'bg-warn-soft text-warn',
    danger: 'bg-danger-soft text-danger',
    accent: 'bg-accent-soft text-accent',
    need: 'bg-need-soft text-need',
    competitor: 'bg-competitor-soft text-competitor',
  }
  return (
    <span
      className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold ${map[tone]}`}
    >
      {children}
    </span>
  )
}

export function Card({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <section
      className={`rounded-2xl border border-line bg-panel p-5 shadow-[0_1px_2px_rgba(28,26,23,0.04)] ${className}`}
    >
      {children}
    </section>
  )
}

export function SectionTitle({
  title,
  subtitle,
  action,
}: {
  title: string
  subtitle?: string
  action?: React.ReactNode
}) {
  return (
    <div className="mb-4 flex items-start justify-between gap-4">
      <div>
        <h2 className="text-base font-semibold text-ink">{title}</h2>
        {subtitle ? <p className="mt-1 text-sm text-slate">{subtitle}</p> : null}
      </div>
      {action}
    </div>
  )
}
