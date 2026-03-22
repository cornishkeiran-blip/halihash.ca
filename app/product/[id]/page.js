import Link from 'next/link';
import ProductDetailContent from '@/components/ProductDetailContent';

export default async function ProductDetail({ params }) {
  const { id } = await params;

  return (
    <main className="product-detail">
      <Link href="/catalogue" className="back-link">
        &larr; Back to Catalogue
      </Link>
      <ProductDetailContent id={id} />
    </main>
  );
}
