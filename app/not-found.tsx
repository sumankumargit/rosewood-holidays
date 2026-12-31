import Link from "next/link";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[75svh] items-center justify-center bg-canvas px-4 pt-24 pb-16 text-center">
      <div className="max-w-md space-y-4">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose text-primary">
          <Compass className="h-7 w-7" strokeWidth={1.5} />
        </span>
        <p className="rw-overline">404 · Route Not Found</p>
        <h1 className="rw-h1 text-primary-dark">This page wandered off the map.</h1>
        <p className="text-sm text-text-muted">
          Let us guide you back to our curated stays, holiday packages or concierge desk.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-3">
          <Link href="/" className="rw-btn rw-btn-primary">Return home</Link>
          <Link href="/hotels" className="rw-btn rw-btn-secondary">Explore hotels</Link>
        </div>
      </div>
    </div>
  );
}
