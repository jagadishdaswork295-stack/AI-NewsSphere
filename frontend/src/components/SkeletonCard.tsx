import "../styles/skeleton.css";

export default function SkeletonCard() {
  return (
    <div className="skeleton-card">
      <div className="skeleton-title"></div>
      <div className="skeleton-line"></div>
      <div className="skeleton-line short"></div>

      <div className="skeleton-tags">
        <div className="skeleton-pill"></div>
        <div className="skeleton-pill"></div>
      </div>

      <div className="skeleton-footer"></div>
    </div>
  );
}
