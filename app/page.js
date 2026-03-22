import Hero from '@/components/Hero';
import PhotoStrip from '@/components/PhotoStrip';
import FullBleedPhoto from '@/components/FullBleedPhoto';
import HomeCTA from '@/components/HomeCTA';

export default function Home() {
  return (
    <>
      <Hero />
      <PhotoStrip />
      <FullBleedPhoto
        src="https://images.unsplash.com/photo-1587754710773-5be0bfac4a42?w=1800&q=80"
        alt="Cannabis plant close up"
      />
      <HomeCTA />
    </>
  );
}
