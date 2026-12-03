import { invitation as cfg } from '../config/invitation';
import ParallaxImage from '../components/ParallaxImage';
import Reveal from '../components/Reveal';
import { T } from '../utils/text';

/** 이야기에서 안내로 넘어가기 전, 화면 가득 배경 사진 + 짧은 문장 */
export default function Interlude() {
  const { interlude } = cfg;

  return (
    <section className="interlude">
      <ParallaxImage className="bleed__bg" {...interlude.image} speed={0.2} />
      <div className="bleed__shade" aria-hidden="true" />
      <Reveal as="p" className="interlude__text">
        <T>{interlude.lines}</T>
      </Reveal>
    </section>
  );
}
