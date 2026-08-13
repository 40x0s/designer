export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-bg">
      <div className="flex flex-col items-center gap-6">
        <div className="relative h-14 w-14">
          <span className="absolute inset-0 animate-spin rounded-full border border-line-strong border-t-accent" />
          <span className="absolute inset-0 flex items-center justify-center font-mono text-[10px] uppercase tracking-mega text-muted">
            A®
          </span>
        </div>
        <p className="eyebrow">Loading</p>
      </div>
    </div>
  );
}
