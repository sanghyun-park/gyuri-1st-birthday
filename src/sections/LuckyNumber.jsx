import { useState } from 'react';
import { invitation as cfg } from '../config/invitation';
import { Star } from '../components/Doodles';
import { LUCKY_KEY } from '../utils/eventPhase';

/** 휴대폰(브라우저)마다 한 번 정해지고 저장되는 행운 번호 (기본 100~999) */
function getNumber(min, max) {
  try {
    const saved = Number(localStorage.getItem(LUCKY_KEY));
    if (saved >= min && saved <= max) return saved;
  } catch {
    /* 저장소를 쓸 수 없으면 매번 새로 */
  }
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  const n = min + (buf[0] % (max - min + 1));
  try {
    localStorage.setItem(LUCKY_KEY, String(n));
  } catch {
    /* noop */
  }
  return n;
}

/** 돌잔치 당일 행운권 추첨 번호 (보이는 시간은 App에서 getEventPhase로 결정) */
export default function LuckyNumber() {
  const { lucky } = cfg;
  const [num] = useState(() => getNumber(lucky.min, lucky.max));

  return (
    <section className="lucky" aria-label="행운권 추첨 번호">
      <div className="lucky__card">
        <p className="lucky__script">Lucky number</p>
        <p className="lucky__title">
          <Star size={13} /> {lucky.title} <Star size={13} />
        </p>
        <p className="lucky__num">{num}</p>
        <p className="lucky__note">추첨 때 이 화면을 보여 주세요 · 다시 열어도 번호는 그대로예요</p>
      </div>
    </section>
  );
}
