import Link from "next/link";
import { Gamepad2 } from "lucide-react";

export function SiteHeader() {
  return (
    <header className="glass sticky top-0 z-50 border-x-0 border-t-0">
      <div className="mx-auto flex h-14 w-full max-w-7xl items-center justify-between px-4 sm:h-16 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2 text-base font-bold tracking-tight transition-opacity hover:opacity-80 sm:text-lg"
        >
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary/20 text-primary ring-1 ring-primary/30">
            <Gamepad2 className="size-5" aria-hidden />
          </span>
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
