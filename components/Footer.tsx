export default function Footer() {
  return (
    <footer className="footer">
      <span>© {new Date().getFullYear()} Mason Cunningham · Marketing &amp; Business Analytics Portfolio</span>
      <span>Built with React · Next.js · TypeScript · Deployed via GitHub Actions</span>
    </footer>
  );
}
