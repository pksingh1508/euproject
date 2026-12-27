export default function Loading() {
  return (
    <div className="routeLoading" role="status">
      <span className="sr-only">Loading page…</span>
      <div className="loadingCover" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <div className="loadingGrid grid-flow-dense" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <div key={i}>
            <i />
            <i />
            <i />
          </div>
        ))}
      </div>
    </div>
  );
}
