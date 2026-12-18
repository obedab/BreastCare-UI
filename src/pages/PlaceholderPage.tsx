/** Temporary page. Each one is replaced by the real page in a later step. */
export function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="px-4 py-10 sm:px-6 lg:pl-10">
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="mt-2 text-muted">We are still building this page.</p>
    </div>
  );
}
