export default function ContentState({
  loading,
  error,
  empty,
}: {
  loading: boolean;
  error: boolean;
  empty: string;
}) {
  if (loading) {
    return (
      <div className="dynamic-state" role="status">
        <span className="dynamic-state__pulse" /> Loading latest information…
      </div>
    );
  }

  if (error) {
    return (
      <div className="dynamic-state" role="alert">
        Latest information is temporarily unavailable. Please try again shortly.
      </div>
    );
  }

  return <div className="dynamic-state">{empty}</div>;
}
