import { invitation as cfg } from '../config/invitation';
import ParallaxImage from '../components/ParallaxImage';
import Reveal from '../components/Reveal';
import { SectionHead } from '../components/ui';

/**
 * 사진첩: 크고 작은 사진을 엇갈려 배치.
 * 사진마다 패럴랙스 속도를 다르게 줘서 스크롤할 때 살짝 깊이감이 생깁니다.
 * 사진을 더 넣으면 같은 패턴(큰 사진 1 + 작은 사진 2)으로 반복됩니다.
 */
const SPEEDS = [0.06, 0.12, 0.09];
const RATIOS = ['4 / 3', '3 / 4', '3 / 4'];

export default function Gallery() {
  const { gallery } = cfg;
  if (!gallery.images.length) return null;

  return (
    <section className="section gallery">
      <SectionHead eyebrow={gallery.eyebrow} title={gallery.title} />
      <div className="gallery__grid">
        {gallery.images.map((img, i) => (
          <Reveal key={i} delay={(i % 3) * 80} className={`gallery__cell gallery__cell--${i % 3}`}>
            <ParallaxImage {...img} ratio={RATIOS[i % 3]} speed={SPEEDS[i % 3]} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
