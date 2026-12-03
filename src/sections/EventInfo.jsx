import { invitation as cfg } from '../config/invitation';
import Reveal from '../components/Reveal';
import { SectionHead } from '../components/ui';
import { Cake } from '../components/Doodles';
import { daysUntil, formatEvent, T, WEEKDAY_LABELS } from '../utils/text';

function Calendar({ y, m, d }) {
  const first = new Date(y, m - 1, 1).getDay();
  const total = new Date(y, m, 0).getDate();
  const cells = [...Array(first).fill(null), ...Array.from({ length: total }, (_, i) => i + 1)];

  return (
    <div className="calendar" aria-label={`${y}년 ${m}월 달력`}>
      <p className="calendar__month">
        {y}. {String(m).padStart(2, '0')}
      </p>
      <div className="calendar__grid">
        {WEEKDAY_LABELS.map((w, i) => (
          <span key={w} className={`calendar__wd${i === 0 ? ' is-sun' : ''}`}>
            {w}
          </span>
        ))}
        {cells.map((day, i) => (
          <span
            key={i}
            className={`calendar__day${day === d ? ' is-event' : ''}${i % 7 === 0 ? ' is-sun' : ''}`}
            aria-current={day === d ? 'date' : undefined}
          >
            {day ?? ''}
          </span>
        ))}
      </div>
    </div>
  );
}

function DDay({ parts, nick }) {
  const n = daysUntil(parts);
  if (n < 0) return null;
  return (
    <p className="dday">
      {n === 0 ? (
        <>오늘이 바로 {nick}의 첫 생일 잔치예요</>
      ) : (
        <>
          {nick}의 첫 생일 잔치까지 <strong>D-{n}</strong>
        </>
      )}
    </p>
  );
}

export default function EventInfo() {
  const { event, baby } = cfg;
  const { dateLine, timeLine, parts } = formatEvent(event.date, event.time);

  return (
    <section className="section event" id="event">
      <SectionHead eyebrow="Save the date" title="함께할 날" doodle={<Cake size={40} />} />

      <Reveal className="card date-card">
        <p className="label">날짜와 시간</p>
        <p className="date-card__date">
          <T>{dateLine}</T>
        </p>
        <p className="date-card__time">
          <T>{timeLine}</T>
        </p>
        {parts && <Calendar {...parts} />}
        {parts && <DDay parts={parts} nick={baby.nick} />}
      </Reveal>

      <Reveal className="card">
        <p className="label">장소</p>
        <p className="place__name">
          <T>{event.venue}</T>
        </p>
        <p className="place__hall">
          <T>{event.hall}</T>
        </p>
        <p className="place__addr">
          <T>{event.address}</T>
        </p>
      </Reveal>

      {event.schedule.enabled && (
        <Reveal className="card">
          <p className="label">당일 일정</p>
          <ol className="timeline">
            {event.schedule.items.map((s, i) => (
              <li key={i}>
                <span className="timeline__time">
                  <T>{s.time}</T>
                </span>
                <span className="timeline__label">{s.label}</span>
              </li>
            ))}
          </ol>
        </Reveal>
      )}

      {event.notice && (
        <Reveal as="p" className="notice">
          <T>{event.notice}</T>
        </Reveal>
      )}
    </section>
  );
}
