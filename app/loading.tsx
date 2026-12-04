import site from "@/data/site.json";
import { LoadingIndicator } from "@/components/LoadingIndicator";

export default function Loading() {
  return (
    <main>
      <div className="nav-shell mt-2.5" aria-hidden="true">
        <div className="loading-placeholder h-7 w-28 rounded-md" />
        <div className="loading-placeholder h-8 w-24 rounded-full" />
      </div>
      <div
        className="page-container grid min-h-[558px] items-center gap-10 py-16 md:grid-cols-2"
      >
        <div className="space-y-5">
          <LoadingIndicator label={site.pageLoading} />
          <div className="space-y-5" aria-hidden="true">
            <div className="loading-placeholder h-7 w-1/2 rounded-full" />
            <div className="loading-placeholder h-14 w-11/12 rounded-lg" />
            <div className="loading-placeholder h-14 w-4/5 rounded-lg" />
            <div className="loading-placeholder h-12 w-3/4 rounded-lg" />
          </div>
        </div>
        <div className="loading-placeholder h-48 w-full rounded-[50%] sm:h-64" aria-hidden="true" />
      </div>
    </main>
  );
}
