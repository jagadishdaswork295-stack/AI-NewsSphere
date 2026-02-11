import "../styles/footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-divider" />
      
      <div className="footer-content container">
        <div className="footer-left">
          <h3 className="footer-brand">
            <span className="footer-ai">AI</span>{" "}
            <span className="footer-news">News Hub</span>
          </h3>
          <p className="footer-description">
            Real-time AI news, insights, and analysis from trusted global sources.
          </p>
        </div>

        <div className="footer-right">
          <nav className="footer-nav">
            <a href="#" className="footer-link">Home</a>
            <a href="#" className="footer-link">About</a>
            <a href="#" className="footer-link">Privacy</a>
            <a href="#" className="footer-link">Contact</a>
          </nav>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-divider" />
        <p className="footer-copyright">
          © 2026 AI News Hub. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
