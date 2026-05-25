export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-dev-border py-16 text-center">
      {Icon && <Icon className="mb-4 h-12 w-12 text-dev-muted" />}
      <h3 className="font-semibold text-dev-text">{title}</h3>
      {description && <p className="mt-2 max-w-sm text-sm text-dev-muted">{description}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
