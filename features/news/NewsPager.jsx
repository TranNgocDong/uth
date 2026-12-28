import { ArrowLeft, ArrowRight } from "lucide-react";

export function Pager({ page, set, count, label }) {
  return (
    <div className="news-pager press-pager" role="group" aria-label={label}>
      <button
        type="button"
        disabled={page === 0}
        aria-label={label + " trang trước"}
        onClick={() => set(page - 1)}
      >
        <ArrowLeft size={18} aria-hidden="true" />
      </button>
      <span aria-live="polite" aria-atomic="true">
        <span className="sr-only">Trang </span>
        {page + 1} / {count}
      </span>
      <button
        type="button"
        disabled={page === count - 1}
        aria-label={label + " trang sau"}
        onClick={() => set(page + 1)}
      >
        <ArrowRight size={18} aria-hidden="true" />
      </button>
    </div>
  );
}
