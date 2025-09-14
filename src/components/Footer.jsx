export default function Footer() {
  return (
    <footer style={{ borderTop: "1px solid #e5e7eb", padding: 20, marginTop: 24, background: "#fafafa" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <p>© {new Date().getFullYear()} ReactStore. Built with ❤️</p>
      </div>
    </footer>
  );
}
