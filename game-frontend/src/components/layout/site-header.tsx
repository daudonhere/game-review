import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-background">
      <div className="mx-auto flex h-14 w-full max-w-7xl items-center justify-between px-4 sm:h-16 sm:px-6">
        <Link
          href="/"
          className="font-heading text-lg font-bold tracking-widest uppercase transition-opacity hover:opacity-80 sm:text-xl"
        >
          Game<span className="text-primary">Review</span>
        </Link>

        <nav aria-label="Main navigation">
          <Link
            href="/"
            className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            Games
          </Link>
        </nav>
      </div>
    </header>
  );
}
