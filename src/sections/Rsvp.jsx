import { invitation as cfg } from '../config/invitation';
import Reveal from '../components/Reveal';
import { LinkButton, SectionHead } from '../components/ui';
import { T } from '../utils/text';

/**
 * 참석 회신 · 선택
 * 회신 폼 구성 제안: 성함 / 참석 여부(참석·불참·미정) / 인원(성인·아동) / 전달 사항(선택)
 * 연락처는 꼭 필요할 때만 받으세요.
 */
export default function Rsvp() {
  const { rsvp } = cfg;

  return (
    <section className="section rsvp">
      <SectionHead eyebrow="R.S.V.P" title="함께해 주실 수 있나요?" />
      <Reveal className="card card--butter">
        <p className="rsvp__text">
          편안한 자리를 준비할 수 있도록
          <br />
          <strong>
            <T>{rsvp.deadline}</T>까지
          </strong>
          <br />
          참석 여부를 알려 주시면 감사하겠습니다.
        </p>
        <LinkButton href={rsvp.url} className="btn--wide">
          참석 여부 전하기
        </LinkButton>
      </Reveal>
    </section>
  );
}
