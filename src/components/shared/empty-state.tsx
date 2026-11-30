import type { ReactNode } from "react"

interface EmptyStateProps {
  title?: string
  description?: string
  action?: ReactNode
  className?: string
}

export function EmptyState({
  title = "Belum ada data",
  description = "Data yang tersedia akan ditampilkan di sini.",
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={[
        "flex min-h-48 flex-col items-center justify-center gap-2 rounded-md border border-dashed px-6 py-10 text-center",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <h3 className="font-medium">{title}</h3>
      {description ? (
        <p className="max-w-md text-sm text-muted-foreground">{description}</p>
      ) : null}
      {action ? <div className="mt-2">{action}</div> : null}
    </div>
  )
}
