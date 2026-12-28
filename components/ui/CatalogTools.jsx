import { RotateCcw, Search } from "lucide-react";

// Next synchronizes useSearchParams with same-page history replacements.
// Keep a shareable link to the selected group without moving the viewport.
export function selectCatalogGroup(name, value, target) {
  const url = new URL(window.location.href);
  if (value) url.searchParams.set(name, value);
  else url.searchParams.delete(name);
  url.hash = target;
  window.history.replaceState(null, "", url);
}

export function CatalogSearch({ label, term, update, id }) {
  return (
    <label className="catalog-search">
      <Search size={19} aria-hidden="true" />
      <input
        type="search"
        id={id}
        aria-label={label}
        placeholder={label}
        value={term}
        onChange={(e) => update(e.target.value)}
      />
    </label>
  );
}

export function CatalogTally({ children, clear, filtered }) {
  return (
    <div className="catalog-tally">
      <span role="status">{children}</span>
      <button onClick={clear} disabled={!filtered}>
        <RotateCcw size={15} aria-hidden="true" />
        Xóa bộ lọc
      </button>
    </div>
  );
}
