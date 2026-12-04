import { invitation as cfg } from '../config/invitation';
import ParallaxImage from '../components/ParallaxImage';
import Reveal from '../components/Reveal';
import { SectionHead } from '../components/ui';

/**
 * 사진첩: 넓은 사진(wide: true, 4:3)은 한 줄 전체, 나머지(3:4)는 두 장씩 엇갈려 배치.
 * video 값이 있으면 라이브 포토처럼 소리 없이 반복 재생됩니다 (src는 정지 화면).
 */
export default function Gallery() {
  const { gallery } = cfg;
  if (!gallery.images.length) return null;

  let col = 0; // 두 장씩 놓일 때 왼쪽(0)/오른쪽(1)
  return (
    <section className="section gallery">
      <SectionHead eyebrow={gallery.eyebrow} title={gallery.title} />
      <div className="gallery__grid">
        {gallery.images.map(({ wide, ...img }, i) => {
          const side = wide ? null : col++ % 2;
          if (wide) col = 0;
          const cls = wide ? 'gallery__cell--wide' : side ? 'gallery__cell--right' : '';
          return (
            <Reveal key={i} delay={side ? 80 : 0} className={`gallery__cell ${cls}`}>
              <ParallaxImage
                {...img}
                ratio={wide ? '4 / 3' : '3 / 4'}
                speed={wide ? 0.06 : side ? 0.09 : 0.12}
              />
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
