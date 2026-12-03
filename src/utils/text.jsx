import { Fragment } from 'react';

const PLACEHOLDER_SPLIT = /(\{\{[^}]+\}\})/g;
const PLACEHOLDER_ONE = /^\{\{[^}]+\}\}$/;

/** 값이 실제로 채워졌는지 (빈 문자열·{{플레이스홀더}}가 아닌지) */
export const isFilled = (v) =>
  typeof v === 'string' && v.trim() !== '' && !v.includes('{{');

/**
 * 문자열 안의 {{플레이스홀더}}는 형광펜으로, 줄바꿈(\n)은 <br/>로 바꿔 렌더링합니다.
 * 모든 값을 채우고 나면 형광펜은 자연스럽게 사라집니다.
 */
export function T({ children }) {
  if (typeof children !== 'string') return children ?? null;
  const lines = children.split('\n');
  return lines.map((line, li) => (
    <Fragment key={li}>
      {li > 0 && <br />}
      {line.split(PLACEHOLDER_SPLIT).map((part, pi) =>
        PLACEHOLDER_ONE.test(part) ? (
          <mark className="ph" key={pi}>
            {part.slice(2, -2).replaceAll('_', ' ')}
          </mark>
        ) : (
          part
        )
      )}
    </Fragment>
  ));
}

/** 마지막 글자에 받침이 있는지 */
export function hasBatchim(word = '') {
  const code = word.trim().slice(-1).charCodeAt(0) - 0xac00;
  if (Number.isNaN(code) || code < 0 || code > 11171) return false;
  return code % 28 !== 0;
}

/**
 * 부르는 이름: 받침이 있으면 '이'를 붙입니다.
 * 규리 → 규리(가/네), 지민 → 지민이(가/네)
 */
export const callName = (name) => (hasBatchim(name) ? `${name}이` : name);

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];

/**
 * 'YYYY-MM-DD', 'HH:mm' → 화면용 문구.
 * 비어 있으면 플레이스홀더 문구를 돌려줍니다. 요일은 자동 계산되므로 틀릴 일이 없습니다.
 */
export function formatEvent(date, time) {
  let dateLine = '{{행사_연도}}년 {{행사_월}}월 {{행사_일}}일 {{요일}}';
  let timeLine = '{{오전_오후}} {{행사_시작_시간}}';
  let parts = null;

  const dm = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(date || '');
  if (dm) {
    const [y, m, d] = dm.slice(1).map(Number);
    const wd = new Date(y, m - 1, d).getDay();
    parts = { y, m, d, wd };
    dateLine = `${y}년 ${m}월 ${d}일 ${WEEKDAYS[wd]}요일`;
  }

  const tm = /^(\d{1,2}):(\d{2})$/.exec(time || '');
  if (tm) {
    const h = Number(tm[1]);
    const min = Number(tm[2]);
    const ampm = h < 12 ? '오전' : '오후';
    const h12 = h % 12 === 0 ? 12 : h % 12;
    timeLine = `${ampm} ${h12}시${min ? ` ${min}분` : ''}`;
  }

  return { dateLine, timeLine, parts };
}

export const WEEKDAY_LABELS = WEEKDAYS;

/** 행사일까지 남은 날짜 (오늘 0, 지난 날은 음수) */
export function daysUntil({ y, m, d }) {
  const today = new Date();
  const a = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  const b = Date.UTC(y, m - 1, d);
  return Math.round((b - a) / 86400000);
}

/** 이미지 경로에 배포 base 경로를 붙입니다. */
export const asset = (path) =>
  !path || /^(https?:|data:|\/)/.test(path) ? path : `${import.meta.env.BASE_URL}${path}`;
