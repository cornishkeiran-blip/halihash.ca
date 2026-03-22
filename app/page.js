import RosinPress from '@/components/RosinPress';
import Link from 'next/link';

export default function Home() {
  return (
    <>
      <RosinPress />
      <section className="cta-section">
        <Link href="/catalogue" className="cta-btn">
          View Catalogue
        </Link>
      </section>
    </>
  );
}
