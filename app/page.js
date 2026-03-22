export default function Home() {
  return (
    <main>
      <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '2rem', paddingTop: '6rem' }}>
        <h1 style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.04em', textAlign: 'center' }}>
          Hali<span style={{ color: 'var(--primary)' }}>—</span>Hash
        </h1>
        <p style={{ color: 'var(--muted)', fontSize: '1.1rem', maxWidth: '28ch', textAlign: 'center', lineHeight: 1.6 }}>
          Premium pressed hash rosin — curated for connoisseurs.
        </p>
        <a href="/catalogue" className="cta">View Catalogue</a>
      </section>
    </main>
  );
}
