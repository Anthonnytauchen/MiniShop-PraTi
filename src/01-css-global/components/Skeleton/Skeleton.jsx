export default function Skeleton() {
  return (
    <div className="skeleton-card">
      <div className="skeleton-image"></div>
      <div className="skeleton-content">
        <div className="skeleton-title"></div>
        <div className="skeleton-footer">
          <div className="skeleton-price"></div>
          <div className="skeleton-rating"></div>
        </div>
        <div className="skeleton-button"></div>
      </div>
    </div>
  );
}