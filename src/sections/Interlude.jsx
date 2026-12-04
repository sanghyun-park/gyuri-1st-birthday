import { invitation as cfg } from '../config/invitation';
import ParallaxImage from '../components/ParallaxImage';
import Reveal from '../components/Reveal';
import { T } from '../utils/text';

/** 이야기에서 안내로 넘어가기 전 쉬어 가는 장면 — 위: 사진 / 아래: 짧은 문장 (글이 사진을 가리지 않음) */
export default function Interlude() {
  const { interlude } = cfg;

  return (
    <section className="interlude">
      <div className="interlude__photo">
        <ParallaxImage className="bleed__bg" {...interlude.image} speed={0.08} />
        <div className="interlude__fade" aria-hidden="true" />
      </div>
      <Reveal as="p" className="interlude__text">
        <T>{interlude.lines}</T>
      </Reveal>
    </section>
  );
}
