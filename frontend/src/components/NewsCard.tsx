import "../styles/news-card.css";
import "../styles/animations.css";

type Props = {
  title: string;
  summary: string;
  sentiment: string;
  impactTags: string[];
  source: string;
  date: string;
  url: string;
};

export default function NewsCard({
  title,
  summary,
  sentiment,
  impactTags,
  source,
  date,
  url,
}: Props) {
  return (
    <div className="news-card hover-lift fade-in">
      <h3 className="news-title">{title}</h3>

      <p className="news-summary">
        {summary}
      </p>

      <div className="news-tags">
        <span className={`sentiment ${sentiment.toLowerCase()}`}>
          {sentiment}
        </span>

        {impactTags.map((tag) => (
          <span key={tag} className="impact-tag">
            {tag}
          </span>
        ))}
      </div>

      <div className="news-footer">
        <span className="news-source">{source}</span>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="read-link"
        >
          Read →
        </a>
      </div>
    </div>
  );
}
