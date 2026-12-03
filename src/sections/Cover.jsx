import { invitation as cfg } from '../config/invitation';
import ParallaxImage from '../components/ParallaxImage';
import { LinkButton } from '../components/ui';
import { Star } from '../components/Doodles';
import { formatEvent, T } from '../utils/text';

/** 첫 화면: 아기 이름 · 날짜 · 시간 · 장소를 한 번에 */
export default function Cover() {
  const { baby, event, cover, rsvp } = cfg;
  const { dateLine, timeLine } = formatEvent(event.date, event.time);

  return (
    <section className="cover" id="top">
      {/* 사진 영역과 글 영역을 나눠, 화면 높이가 낮아도 글자가 얼굴을 가리지 않게 합니다 */}
      <div className="cover__photo">
        <ParallaxImage className="cover__bg" {...cover.image} speed={0.12} eager />
        <div className="cover__shade" aria-hidden="true" />
        <p className="cover__eyebrow">{cover.eyebrow}</p>
      </div>

      <div className="cover__body">
        <p className="cover__concept">
          <Star size={13} /> {cfg.concept} <Star size={13} />
        </p>
        <h1 className="cover__title">
          <span className="cover__name">
            <T>{baby.name}</T>
          </span>
          의 첫 번째 생일
        </h1>
        <p className="cover__lead">
          <T>{cover.lead}</T>
        </p>

        <div className="cover__info">
          <p className="cover__date">
            <T>{dateLine}</T>
          </p>
          <p>
            <T>{timeLine}</T>
          </p>
          <p>
            <T>{event.venue}</T> · <T>{event.hall}</T>
          </p>
        </div>

        <div className="cover__actions">
          {rsvp.enabled && <LinkButton href={rsvp.url}>참석 여부 전하기</LinkButton>}
          <a className="btn btn--ghost" href="#directions">
            오시는 길 보기
          </a>
        </div>
      </div>
    </section>
  );
}
