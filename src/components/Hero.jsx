export default function Hero({ scrollY }) {
  const opacity = Math.max(0, 1 - scrollY / 300);

  return (
    <section className="hero" style={{ opacity }}>
      <h1>Marvel</h1>
      <p>Web Developer & Automation Specialist</p>

      <div className="identity-card">
        <div className="avatar">🚀</div>
        <p className="bio">
          Building fast, scalable web applications with modern JavaScript &
          automation tools.
        </p>
        <div className="social-links">
          <a
            href="https://github.com"
            className="social-btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://twitter.com"
            className="social-btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            Twitter
          </a>
          <a href="mailto:marvel@example.com" className="social-btn">
            Email
          </a>
        </div>
      </div>
    </section>
  );
}
