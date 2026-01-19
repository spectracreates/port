export default function Footer() {
  return (
    <footer className="footer">
      <p>&copy; 2024 Marvel. All rights reserved.</p>
      <p>
        <a
          href="https://github.com"
          style={{ color: '#00d4ff', textDecoration: 'none' }}
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
        {' | '}
        <a
          href="mailto:marvel@example.com"
          style={{ color: '#00d4ff', textDecoration: 'none' }}
        >
          Email
        </a>
      </p>
    </footer>
  );
}
