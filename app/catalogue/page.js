import ProductCard from '@/components/ProductCard';
import CatalogueHeader from '@/components/CatalogueHeader';
import CatalogueSection from '@/components/CatalogueSection';

// Add real products here when ready — each needs { id, tall } at minimum
const flower = [];
const concentrates = [];
const accessories = [];

export default function Catalogue() {
  return (
    <main className="catalogue">
      <CatalogueHeader />
      <CatalogueSection title="Flower" products={flower} />
      <CatalogueSection title="Concentrates" products={concentrates} />
      <CatalogueSection title="Accessories" products={accessories} />
    </main>
  );
}
