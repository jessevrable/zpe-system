import type { CompetitionSummary } from "./api";
import { formatStatsDate } from "../august-mvp-shell/stats/date-display";

type CompetitionResultsIndexProps = {
  results: readonly CompetitionSummary[] | null;
  loading: boolean;
  error: string | null;
  selectedId?: string | null;
  onSelect: (id: string) => void;
  onRefresh: () => void;
};

/** A preserved-results index only; selecting a result loads its detail in the workspace. */
export function CompetitionResultsIndex({ results, loading, error, selectedId, onSelect, onRefresh }: CompetitionResultsIndexProps) {
  const finalized = (results ?? []).filter((result) => result.state === "FINALIZED" && result.hasResult)
    .sort((left, right) => left.endDate !== right.endDate
      ? left.endDate > right.endDate ? -1 : 1
      : left.id < right.id ? -1 : left.id > right.id ? 1 : 0);

  return <section className="competition__panel" aria-label="Competition results" aria-busy={loading}>
    <div className="competition__title"><h2>Results</h2>
      <button type="button" className="competition__button" disabled={loading} onClick={onRefresh} aria-label="Refresh results">Refresh</button>
    </div>
    {loading ? <p className="competition__hint" role="status">{results === null ? "Loading results…" : "Refreshing results…"}</p> : null}
    {error ? <div className="competition__notice competition__notice--error" role="alert">
      <p>{results === null ? "Results could not be loaded. " : "Previously loaded results may be stale. "}{error}</p>
    </div> : null}
    {finalized.length ? <ul className="competition__record-list">{finalized.map((result) => {
      const selected = result.id === selectedId;
      return <li key={result.id}>
        <div><div className="competition__actions"><strong>{result.name}</strong>
          {selected ? <span className="competition__badge">Selected</span> : null}</div>
          <small><time dateTime={result.startDate}>{formatStatsDate(result.startDate)}</time> to <time dateTime={result.endDate}>{formatStatsDate(result.endDate)}</time></small>
        </div>
        <button type="button" className={`competition__button${selected ? " competition__button--primary" : ""}`}
          disabled={loading} aria-current={selected ? "true" : undefined} aria-label={`View results for ${result.name}`}
          onClick={() => onSelect(result.id)}>View results</button>
      </li>;
    })}</ul> : !loading && !error ? <p className="competition__hint" role="status">
      {results === null ? "Results have not been loaded." : "No finalized results yet."}
    </p> : null}
  </section>;
}
