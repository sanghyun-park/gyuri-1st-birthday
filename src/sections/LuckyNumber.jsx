import { useState } from 'react';
import { invitation as cfg } from '../config/invitation';
import { Star } from '../components/Doodles';

const KEY = 'gyuri-lucky-number';

/** 오늘 날짜 (한국 시간, 'YYYY-MM-DD') */
const todayKST = () =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Seoul' }).format(new Date());

/** 휴대폰(브라우저)마다 한 번 정해지고 저장되는 행운 번호 (기본 100~999) */
function getNumber(min, max) {
  try {
    const saved = Number(localStorage.getItem(KEY));
    if (saved >= min && saved <= max) return saved;
  } catch {
    /* 저장소를 쓸 수 없으면 매번 새로 */
  }
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  const n = min + (buf[0] % (max - min + 1));
  try {
    localStorage.setItem(KEY, String(n));
  } catch {
    /* noop */
  }
  return n;
}

/**
 * 돌잔치 당일 행운권 추첨 번호.
 * - 행사 당일(한국 시간)에만 보입니다.
 * - 미리 보기: 주소 뒤에 ?lucky 를 붙이면 언제든 보입니다.
 */
export default function LuckyNumber() {
  const { lucky, event } = cfg;
  const [show] = useState(() => {
    if (!lucky?.enabled) return false;
    if (new URLSearchParams(window.location.search).has('lucky')) return true;
    return todayKST() === event.date;
  });
  const [num] = useState(() => (show ? getNumber(lucky.min, lucky.max) : null));

  if (!show) return null;

  return (
    <section className="lucky" aria-label="행운권 추첨 번호">
      <div className="lucky__card">
        <p className="lucky__script">Lucky number</p>
        <p className="lucky__title">
          <Star size={13} /> {lucky.title} <Star size={13} />
        </p>
        <p className="lucky__num" aria-live="polite">
          {num}
        </p>
        <p className="lucky__desc">
          사회자가 부르는 숫자와
          <br />
          <strong>가장 가까운 번호</strong>를 가진 분이 당첨!
        </p>
        <p className="lucky__note">추첨 때 이 화면을 보여 주세요 · 다시 열어도 번호는 그대로예요</p>
      </div>
    </section>
  );
}
