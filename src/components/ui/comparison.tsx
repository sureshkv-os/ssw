"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

type ComparisonContextValue = { position: number }
const ComparisonContext = React.createContext<ComparisonContextValue>({
  position: 50,
})

function Comparison({
  className,
  children,
  defaultPosition = 50,
  ...props
}: React.ComponentProps<"div"> & { defaultPosition?: number }) {
  const [position, setPosition] = React.useState(defaultPosition)
  const [dragging, setDragging] = React.useState(false)
  const ref = React.useRef<HTMLDivElement>(null)

  const update = React.useCallback((clientX: number) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const pct = ((clientX - rect.left) / rect.width) * 100
    setPosition(Math.min(100, Math.max(0, pct)))
  }, [])

  React.useEffect(() => {
    if (!dragging) return
    const move = (e: PointerEvent) => update(e.clientX)
    const stop = () => setDragging(false)
    window.addEventListener("pointermove", move)
    window.addEventListener("pointerup", stop)
    window.addEventListener("pointercancel", stop)
    return () => {
      window.removeEventListener("pointermove", move)
      window.removeEventListener("pointerup", stop)
      window.removeEventListener("pointercancel", stop)
    }
  }, [dragging, update])

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowLeft") setPosition((p) => Math.max(0, p - 4))
    if (e.key === "ArrowRight") setPosition((p) => Math.min(100, p + 4))
  }

  return (
    <ComparisonContext.Provider value={{ position }}>
      <div
        ref={ref}
        data-slot="comparison"
        role="slider"
        aria-label="Drag to compare before and after"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        tabIndex={0}
        className={cn(
          "relative touch-pan-y overflow-hidden select-none cursor-ew-resize outline-none focus-visible:ring-2 focus-visible:ring-ring",
          className
        )}
        onPointerDown={(e) => {
          setDragging(true)
          update(e.clientX)
        }}
        onKeyDown={onKeyDown}
        {...props}
      >
        {children}
      </div>
    </ComparisonContext.Provider>
  )
}

function ComparisonItem({
  position,
  className,
  style,
  ...props
}: React.ComponentProps<"div"> & { position: "start" | "end" }) {
  const { position: pos } = React.useContext(ComparisonContext)
  const isStart = position === "start"
  return (
    <div
      data-slot="comparison-item"
      className={cn("absolute inset-0", className)}
      style={{
        zIndex: isStart ? 2 : 1,
        clipPath: isStart ? `inset(0 ${100 - pos}% 0 0)` : undefined,
        ...style,
      }}
      {...props}
    />
  )
}

function ComparisonHandle({ className, ...props }: React.ComponentProps<"div">) {
  const { position } = React.useContext(ComparisonContext)
  return (
    <div
      data-slot="comparison-handle"
      className={cn("absolute inset-y-0 z-30 w-0", className)}
      style={{ left: `${position}%` }}
      {...props}
    >
      <div className="absolute inset-y-0 left-0 w-0.5 -translate-x-1/2 bg-white/90 shadow-[0_0_0_1px_rgba(0,0,0,0.12)]" />
      <div className="absolute top-1/2 left-0 flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-black/10 bg-white text-foreground shadow-md">
        <ChevronLeft className="size-4" />
        <ChevronRight className="size-4" />
      </div>
    </div>
  )
}

export { Comparison, ComparisonItem, ComparisonHandle }
