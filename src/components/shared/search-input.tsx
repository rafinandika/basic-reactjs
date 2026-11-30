import { Search, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface SearchInputProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  className?: string
  disabled?: boolean
  ariaLabel?: string
}

export function SearchInput({
  value,
  onChange,
  placeholder = "Cari...",
  className,
  disabled = false,
  ariaLabel = "Cari data",
}: SearchInputProps) {
  return (
    <div className={["relative w-full sm:max-w-sm", className].filter(Boolean).join(" ")}>
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
      />
      <Input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        disabled={disabled}
        className="pl-9 pr-9"
      />
      {value.length > 0 && !disabled ? (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Bersihkan pencarian"
          className="absolute right-1 top-1/2 size-7 -translate-y-1/2"
          onClick={() => onChange("")}
        >
          <X className="size-4" />
        </Button>
      ) : null}
    </div>
  )
}
