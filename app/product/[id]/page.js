import Link from 'next/link';

export default async function ProductDetail({ params }) {
  const { id } = await params;

  return (
    <main className="product-detail">
      <Link href="/catalogue" className="back-link">
        &larr; Back to Catalogue
      </Link>
      <div className="product-layout">
        <div className="product-image">
          <span>Product Image</span>
        </div>
        <div className="product-info">
          <h1>Product Title</h1>
          <p className="product-price">$XX.XX</p>
          <p className="product-desc">
            Product description goes here. A detailed paragraph about this
            pressed hash rosin — its strain, process, and tasting notes.
          </p>
        </div>
      </div>
    </main>
  );
}
