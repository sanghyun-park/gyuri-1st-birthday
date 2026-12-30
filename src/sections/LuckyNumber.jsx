import { useEffect, useState } from 'react';
import { invitation as cfg } from '../config/invitation';
import { Star } from '../components/Doodles';

const KEY = 'gyuri-lucky-number';

/** 지금 한국 시간 'YYYY-MM-DD HH:mm' (문자열 비교용) */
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
 * - 행사 당일 12:00~18:00(한국 시간)에만 번호가 보입니다.
 * - 18:00 이후에는 번호를 지우고 감사 인사만 보여 줍니다.
 * - 미리 보기: 주소 뒤에 ?lucky (번호) / ?lucky=thanks (감사 인사)
 */
export default function LuckyNumber() {
  const { lucky, event } = cfg;
  const [mode] = useState(() => {
    if (!lucky?.enabled) return null;
    const q = new URLSearchParams(window.location.search);
    if (q.has('lucky')) return q.get('lucky') === 'thanks' ? 'thanks' : 'number';
    const now = nowKST();
    const start = `${event.date} ${lucky.showFrom}`;
    const end = `${event.date} ${lucky.showUntil}`;
    if (now >= end) return 'thanks';
    if (now >= start) return 'number';
    return null;
  });
  const [num] = useState(() => (mode === 'number' ? getNumber(lucky.min, lucky.max) : null));

  // 행사가 끝나면 저장된 번호를 지웁니다
  useEffect(() => {
    if (mode !== 'thanks') return;
    try {
      localStorage.removeItem(KEY);
    } catch {
      /* noop */
    }
  }, [mode]);

  if (!mode) return null;

  if (mode === 'thanks') {
    return (
      <section className="lucky" aria-label="감사 인사">
        <div className="lucky__card lucky__card--thanks">
          <p className="lucky__script">Thank you</p>
          <p className="lucky__thanks">참석해 주셔서 감사합니다</p>
        </div>
      </section>
    );
  }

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
