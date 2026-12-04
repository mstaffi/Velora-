import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page py-24 text-center">
      <p className="text-[11px] uppercase tracking-[0.2em] text-antique-rose">404</p>
      <h1 className="section-heading mt-3">Page not found</h1>
      <p className="section-sub mx-auto">
        The page you’re looking for isn’t here. Explore the collection instead.
      </p>
      <Link href="/" className="btn-primary mt-8 inline-flex">
        Return home
      </Link>
    </div>
  );
}
