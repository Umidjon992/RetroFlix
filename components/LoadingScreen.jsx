import { LogoMark } from "@/components/Logo"

// Экран загрузки. Если передан progress — показывает реальный процент,
// иначе — неопределённый индикатор (когда заранее неизвестно, сколько ждать).
export default function LoadingScreen({ message = "Загрузка", progress, detail }) {
  const hasProgress = typeof progress === "number"
  const value = hasProgress ? Math.min(Math.max(progress, 0), 100) : 0

  return (
    <div className="film-grain flex min-h-screen flex-col items-center justify-center gap-8 px-6 text-center">
      <div className="flex flex-col items-center gap-4">
        <LogoMark className="h-20 w-20 animate-pulse" />
        <p className="font-display text-3xl tracking-wide">
          Retro<span className="text-primary">Flix</span>
        </p>
      </div>

      <div className="w-full max-w-xs space-y-3" role="status" aria-live="polite">
        <div
          className="h-1.5 w-full overflow-hidden rounded-full bg-muted"
          role="progressbar"
          aria-label={message}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={hasProgress ? value : undefined}
        >
          {hasProgress ? (
            <div
              className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-[width] duration-200 ease-out"
              style={{ width: `${value}%` }}
            />
          ) : (
            <div className="h-full w-1/3 animate-[loading-slide_1.2s_ease-in-out_infinite] rounded-full bg-gradient-to-r from-primary to-accent" />
          )}
        </div>

        <p className="flex items-center justify-between text-sm text-muted-foreground">
          <span>{message}</span>
          {hasProgress && <span className="font-semibold tabular-nums text-foreground">{value}%</span>}
        </p>
        {detail && <p className="text-xs text-muted-foreground">{detail}</p>}
      </div>
    </div>
  )
}
