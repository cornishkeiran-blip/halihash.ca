import CatalogueHeader from '@/components/CatalogueHeader';
import CatalogueSection from '@/components/CatalogueSection';
import { flower, concentrates, accessories } from '@/lib/products';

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
