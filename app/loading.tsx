/** Shown while a route streams in: a paper-coloured skeleton of the page layout. */
export default function Loading() {
  return (
    <div className="container py-16" aria-busy="true" aria-label="Loading">
      <div className="skeleton mb-6 h-4 w-40 rounded" />
      <div className="skeleton mb-8 h-14 w-3/4 max-w-xl rounded" />
      <div className="skeleton mb-3 h-4 w-full max-w-2xl rounded" />
      <div className="skeleton mb-3 h-4 w-11/12 max-w-2xl rounded" />
      <div className="skeleton mb-12 h-4 w-2/3 max-w-2xl rounded" />
      <div className="skeleton aspect-[8/5] w-full max-w-3xl rounded-lg" />
    </div>
  );
}
