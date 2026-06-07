import { Link } from "@/i18n/navigation";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6">
      <h1 className="font-heading text-4xl font-bold text-text">404</h1>
      <p className="text-text-light">Page not found</p>
      <Link
        href="/"
        className="rounded-lg bg-primary px-6 py-2 text-sm font-semibold text-text-inverse transition-colors hover:bg-primary-dark"
      >
        Go Home
      </Link>
    </div>
  );
}
