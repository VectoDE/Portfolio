/** Quiet, layout-shaped loading state for public pages. */
export function PageLoading() {
  return (
    <div className="flex min-h-screen flex-col" aria-busy="true">
      <div className="h-16 border-b md:h-[4.5rem]" />
      <div className="container flex-1 px-4 py-16 md:px-6 md:py-24">
        <div className="h-2.5 w-24 animate-pulse rounded-full bg-muted" />
        <div className="mt-6 h-12 w-2/3 animate-pulse rounded-md bg-muted md:h-16" />
        <div className="mt-5 h-4 w-1/2 animate-pulse rounded-full bg-muted" />
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {[0, 1, 2, 3].map((index) => (
            <div key={index} className="h-44 animate-pulse rounded-xl border bg-muted/40" />
          ))}
        </div>
      </div>
    </div>
  )
}
