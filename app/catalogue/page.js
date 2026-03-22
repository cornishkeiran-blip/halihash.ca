import ProductCard from '@/components/ProductCard';
import FadeIn from '@/components/FadeIn';

const products = [
  { id: '1', tall: true },
  { id: '2', tall: false },
  { id: '3', tall: false },
  { id: '4', tall: false },
  { id: '5', tall: true },
  { id: '6', tall: false },
  { id: '7', tall: false },
  { id: '8', tall: false },
  { id: '9', tall: false },
];

export default function Catalogue() {
  return (
    <main className="catalogue">
      <div className="catalogue-header">
        <h1>Catalogue</h1>
      </div>
      <div className="catalogue-grid">
        {products.map((p) => (
          <FadeIn key={p.id}>
            <ProductCard id={p.id} tall={p.tall} />
          </FadeIn>
        ))}
      </div>
    </main>
  );
}
