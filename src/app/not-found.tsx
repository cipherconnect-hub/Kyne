import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="font-display text-4xl text-ink mb-4">404 — Page Not Found</h1>
        <p className="text-ink-soft mb-8">The page you are looking for does not exist.</p>
        <Link href="/" className="text-forest hover:underline">
          Return home
        </Link>
      </div>
    </div>
  );
}
