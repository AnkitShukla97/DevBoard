export default function DashboardCard({ title, value, subtitle, icon: Icon, accent = "text-dev-accent" }) {
  return (
    <div className="card flex items-start justify-between">
      <div>
        <p className="text-xs font-medium uppercase tracking-wider text-dev-muted">{title}</p>
        <p className="mt-2 font-mono text-3xl font-bold text-dev-text">{value}</p>
        {subtitle && <p className="mt-1 text-sm text-dev-muted">{subtitle}</p>}
      </div>
      {Icon && (
        <div className={`rounded-lg bg-dev-bg p-2.5 ${accent}`}>
          <Icon className="h-5 w-5" />
        </div>
      )}
    </div>
  );
}
