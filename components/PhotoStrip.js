import Image from 'next/image';
import styles from './PhotoStrip.module.css';

const photos = [
  { src: '/photos/IMG_2683.jpg', alt: 'Hali Hash product' },
  { src: '/photos/IMG_2684.jpg', alt: 'Hali Hash product' },
  { src: '/photos/IMG_2685.jpg', alt: 'Hali Hash product' },
  { src: '/photos/IMG_2687.jpg', alt: 'Hali Hash product' },
  { src: '/photos/IMG_2688.jpg', alt: 'Hali Hash product' },
];

export default function PhotoStrip() {
  return (
    <section className={styles.section}>
      <div className={styles.grid}>
        {photos.map((photo, i) => (
          <div className={styles.photoWrap} key={i}>
            <Image
              src={photo.src}
              alt={photo.alt}
              width={500}
              height={350}
              className={styles.photo}
              unoptimized
            />
          </div>
        ))}
      </div>
    </section>
  );
}
