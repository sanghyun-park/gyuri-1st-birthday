import { invitation as cfg } from '../config/invitation';
import Reveal from '../components/Reveal';
import SafeImage from '../components/SafeImage';
import { Icon, LinkButton, SectionHead } from '../components/ui';
import { copyWithToast } from '../utils/clipboard';
import { isFilled, T } from '../utils/text';

function InfoList({ icon, title, items }) {
  return (
    <Reveal className="info">
      <h3 className="info__title">
        <Icon name={icon} size={18} /> {title}
      </h3>
      <dl className="info__list">
        {items.map((it, i) => (
          <div key={i}>
            <dt>{it.label}</dt>
            <dd>
              <T>{it.value}</T>
            </dd>
          </div>
        ))}
      </dl>
    </Reveal>
  );
}

export default function Directions() {
  const { event, directions } = cfg;
  const { links, mapImage, facilities } = directions;

  return (
    <section className="section section--tint directions" id="directions">
      <SectionHead eyebrow="Location" title="오시는 길" />

      <Reveal className="place-head">
        <p className="place__name">
          <T>{event.venue}</T> · <T>{event.hall}</T>
        </p>
        <p className="place__addr">
          <T>{event.address}</T>
          <button
            type="button"
            className="chip"
            disabled={!isFilled(event.addressForCopy ?? event.address)}
            onClick={() => copyWithToast(event.addressForCopy ?? event.address, '주소를 복사했어요')}
          >
            <Icon name="copy" size={13} /> 복사
          </button>
        </p>
      </Reveal>

      {mapImage.enabled && (
        <>
          <Reveal className="map">
            <SafeImage {...mapImage} />
          </Reveal>
          {mapImage.credit && <p className="map-credit">{mapImage.credit}</p>}
        </>
      )}

      <Reveal className="map-links">
        <LinkButton href={links.naver} variant="ghost" icon={<Icon name="pin" />}>
          네이버지도
        </LinkButton>
        <LinkButton href={links.kakao} variant="ghost" icon={<Icon name="pin" />}>
          카카오맵
        </LinkButton>
        {links.tmap !== null && (
          <LinkButton href={links.tmap} variant="ghost" icon={<Icon name="pin" />}>
            티맵
          </LinkButton>
        )}
      </Reveal>

      <InfoList icon="car" title="자가용으로 오실 때" items={directions.car} />
      <InfoList icon="bus" title="대중교통으로 오실 때" items={directions.transit} />

      {facilities.enabled && (
        <Reveal className="info">
          <h3 className="info__title">
            <Icon name="heart" size={18} /> 아기와 함께 오시는 분께
          </h3>
          <p className="info__text">
            <T>{facilities.text}</T>
          </p>
        </Reveal>
      )}
    </section>
  );
}
