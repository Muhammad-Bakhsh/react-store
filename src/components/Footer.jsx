export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid #e5e7eb",
        padding: "20px",
        marginTop: "24px",
        background: "#fafafa",
      }}
    >
      
        
        <div style={{ marginTop: "12px", lineHeight: "1.6" }}>
          <p><strong>📞 Contact:</strong>0318-7029294</p>
          <p><strong>📧 Email:</strong> mb6745677@gmail.com</p>
          <p><strong>📍 Location:</strong> Pakistan</p>
      </div>
      <div style={{ maxWidth: 1100, margin: "0 auto", textAlign: "center" }}>
        <p>© {new Date().getFullYear()} Walk me Out | Built with by M.B Khan❤️ </p>

        <div style={{ marginTop: "12px", textDecoration:"none",textAlign: "center" }}>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" style={{ margin: "0 8px" , textDecoration:"none"}}>Twitter</a>
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" style={{ margin: "0 8px", textDecoration:"none" }}>Facebook</a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={{ margin: "0 8px", textDecoration:"none" }}>Instagram</a>
        </div>
      </div>
    </footer>
  );
}
