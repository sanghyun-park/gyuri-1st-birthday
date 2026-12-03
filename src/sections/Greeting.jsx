import { invitation as cfg } from '../config/invitation';
import ParallaxImage from '../components/ParallaxImage';
import Reveal from '../components/Reveal';
import { SectionHead } from '../components/ui';
import { Flower } from '../components/Doodles';
import { T } from '../utils/text';

export default function Greeting() {
  const { greeting, parents } = cfg;

  return (
    <section className="section greeting">
      <Reveal className="arch">
        <ParallaxImage {...greeting.image} ratio={greeting.image.ratio ?? '3 / 4'} speed={0.05} />
      </Reveal>

      <SectionHead eyebrow={greeting.eyebrow} title={greeting.title} doodle={<Flower size={26} />} />

      <div className="poem">
        {greeting.body.map((para, i) => (
          <Reveal as="p" key={i} delay={i * 60}>
            <T>{para}</T>
          </Reveal>
        ))}
      </div>

      <Reveal as="p" className="signature">
        {parents.map((p, i) => (
          <span key={i}>
            {i > 0 && <i className="dot"> · </i>}
            <T>{p.role}</T> <strong><T>{p.name}</T></strong>
          </span>
        ))}
        <span className="signature__end"> 드림</span>
      </Reveal>
    </section>
  );
}
