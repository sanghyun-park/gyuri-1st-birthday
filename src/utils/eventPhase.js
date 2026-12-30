import { invitation as cfg } from '../config/invitation';

export const LUCKY_KEY = 'gyuri-lucky-number';

/** 지금 한국 시간 'YYYY-MM-DD HH:mm' (문자열 비교용, 휴대폰 시간대와 무관) */
function nowKST() {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Seoul',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    })
      .formatToParts(new Date())
      .map((p) => [p.type, p.value]),
  );
  return `${parts.year}-${parts.month}-${parts.day} ${parts.hour}:${parts.minute}`;
}

/**
 * 행사 시점
 * - 'before' : 평소 (행운 번호 없음)
 * - 'lucky'  : 행사 당일 showFrom~showUntil → 행운 번호 표시
 * - 'ended'  : showUntil 이후 → 초대장 전체를 가리고 감사 인사만 (개인정보 보호)
 * 미리 보기: 주소 뒤에 ?lucky (행운 번호) / ?lucky=thanks (감사 인사)
 */
export function getEventPhase() {
  const { lucky, event } = cfg;
  if (!lucky?.enabled) return 'before';
  const q = new URLSearchParams(window.location.search);
  if (q.has('lucky')) return q.get('lucky') === 'thanks' ? 'ended' : 'lucky';
  const now = nowKST();
  if (now >= `${event.date} ${lucky.showUntil}`) return 'ended';
  if (now >= `${event.date} ${lucky.showFrom}`) return 'lucky';
  return 'before';
}
