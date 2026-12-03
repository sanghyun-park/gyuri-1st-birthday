import { invitation as cfg } from '../config/invitation';
import ParallaxImage from '../components/ParallaxImage';
import Reveal from '../components/Reveal';
import { SectionHead } from '../components/ui';
import { Star } from '../components/Doodles';
import { T } from '../utils/text';

/** 성장 이야기: 사진 3장을 지그재그로, 각 사진 안쪽이 살짝 패럴랙스 */
export default function Growth() {
  const { growth } = cfg;

  return (
    <section className="section section--tint growth">
      <SectionHead eyebrow={growth.eyebrow} title={growth.title} intro={growth.intro} doodle={<Star size={22} />} />

      <ol className="growth__list">
        {growth.items.map((item, i) => (
          <Reveal as="li" key={i} className={`growth__item${i % 2 ? ' is-right' : ''}`}>
            <ParallaxImage {...item.image} ratio="4 / 5" speed={0.08} className="growth__photo" />
            <div className="growth__text">
              <span className="growth__num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{item.title}</h3>
              {item.when && (
                <p className="growth__when">
                  <T>{item.when}</T>
                </p>
              )}
              <p className="growth__caption">
                <T>{item.caption}</T>
              </p>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
