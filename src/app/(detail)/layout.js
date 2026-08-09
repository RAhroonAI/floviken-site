export default function DetailLayout({ children }) {
  return (
    <main style={{
      minHeight: '100vh',
      backgroundColor: '#faf7f2',
      padding: '3rem 1.5rem',
      display: 'flex',
      justifyContent: 'center',
    }}>
      <div style={{
        maxWidth: '640px',
        width: '100%',
      }}>

        <div style={{ marginBottom: '2.5rem' }}>
          <a href="/" style={{
            fontFamily: '"Inter", -apple-system, sans-serif',
            fontSize: '0.8125rem',
            letterSpacing: '0.05em',
            color: '#5a5a5a',
            textDecoration: 'none',
            borderBottom: '1px solid #d8d2c5',
            paddingBottom: '1px',
          }}>
            &larr; back
          </a>
        </div>

        {children}

        <footer style={{
          fontFamily: '"Inter", -apple-system, sans-serif',
          fontSize: '0.875rem',
          color: '#8a8a8a',
          textAlign: 'center',
          marginTop: '4rem',
          marginBottom: '2rem',
        }}>
          <a href="mailto:richard@floviken.se" style={{ color: '#5a5a5a', textDecoration: 'none', borderBottom: '1px solid #d8d2c5', paddingBottom: '1px' }}>
            richard@floviken.se
          </a>
        </footer>

      </div>
    </main>
  );
}
