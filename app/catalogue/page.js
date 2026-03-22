import ProductCard from '@/components/ProductCard';
import CatalogueHeader from '@/components/CatalogueHeader';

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
      <CatalogueHeader />
      <div className="catalogue-grid">
        {products.map((p, i) => (
          <ProductCard key={p.id} id={p.id} tall={p.tall} index={i} />
        ))}
      </div>
    </main>
  );
}
