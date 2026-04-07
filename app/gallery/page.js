import PhotoStrip from '@/components/PhotoStrip';

export default function Gallery() {
  return (
    <main style={{ paddingTop: '6rem' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 2.5rem 2rem' }}>
        <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, marginBottom: '2.5rem', letterSpacing: '-0.02em' }}>
          Gallery
        </h1>
      </div>
      <PhotoStrip />
    </main>
  );
}
