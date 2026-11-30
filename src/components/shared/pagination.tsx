import { Button } from "@/components/ui/button"

interface PaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
  disabled?: boolean
  className?: string
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  disabled = false,
  className,
}: PaginationProps) {
  const safeTotalPages = Math.max(0, totalPages)
  const canGoPrevious = currentPage > 1
  const canGoNext = currentPage < safeTotalPages

  if (safeTotalPages <= 1) return null

  return (
    <nav
      aria-label="Navigasi halaman"
      className={["flex items-center justify-between gap-3", className]
        .filter(Boolean)
        .join(" ")}
    >
      <p className="text-sm text-muted-foreground">
        Halaman {currentPage} dari {safeTotalPages}
      </p>

      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={disabled || !canGoPrevious}
          onClick={() => onPageChange(currentPage - 1)}
        >
          Sebelumnya
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={disabled || !canGoNext}
          onClick={() => onPageChange(currentPage + 1)}
        >
          Berikutnya
        </Button>
      </div>
    </nav>
  )
}
