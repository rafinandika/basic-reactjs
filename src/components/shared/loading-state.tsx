interface LoadingStateProps {
  rows?: number
  className?: string
  label?: string
}

export function LoadingState({
  rows = 4,
  className,
  label = "Memuat data...",
}: LoadingStateProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className={["w-full space-y-3", className].filter(Boolean).join(" ")}
    >
      <span className="sr-only">{label}</span>
      {Array.from({ length: Math.max(1, rows) }, (_, index) => (
        <div
          key={index}
          className="h-10 animate-pulse rounded-md bg-muted"
        />
      ))}
    </div>
  )
}
