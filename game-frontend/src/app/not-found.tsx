import Link from "next/link";
import { Gamepad2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-4 px-4 py-24 text-center sm:px-6">
      <span className="flex size-16 items-center justify-center rounded-2xl bg-primary/20 text-primary ring-1 ring-primary/30">
        <Gamepad2 className="size-8" aria-hidden />
      </span>
      <h1 className="font-heading text-2xl font-bold sm:text-3xl">
        Game over — page not found
      </h1>
      <p className="max-w-md text-muted-foreground">
        The page you are looking for doesn&apos;t exist or has been removed.
      </p>
      <Button asChild>
        <Link href="/">Back to games</Link>
      </Button>
    </div>
  );
}
