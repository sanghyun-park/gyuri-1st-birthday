import { useEffect, useState } from 'react';
import { invitation as cfg } from '../config/invitation';
import { Star } from './Doodles';
import { asset, formatEvent, T } from '../utils/text';

/**
 * 여는 화면: "초대장 열기"를 누르면 배경음악과 함께 초대장이 열립니다.
 * (휴대폰 브라우저는 사용자가 누르기 전에는 소리를 낼 수 없기 때문)
 */
export default function Intro() {
  const { baby, event, cover } = cfg;
  const { dateLine } = formatEvent(event.date, event.time);
  const [state, setState] = useState('open'); // open → closing → closed

  // 열려 있는 동안 뒤 화면 스크롤 막기
  useEffect(() => {
    if (state === 'closed') return undefined;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = 'hidden';
    return () => {
      root.style.overflow = prev;
    };
  }, [state]);

  const enter = () => {
    // 클릭 이벤트 안에서 바로 재생해야 휴대폰에서 소리가 납니다
    window.dispatchEvent(new Event('app:bgm-start'));
    window.scrollTo(0, 0);
    setState('closing');
    setTimeout(() => setState('closed'), 700);
  };

  if (state === 'closed') return null;

  return (
    <div className={`intro${state === 'closing' ? ' is-closing' : ''}`} role="dialog" aria-modal="true" aria-label="초대장 열기">
      <div className="intro__inner">
        <div className="intro__photo">
          <img src={asset(cover.image.src)} alt="" decoding="async" />
        </div>
        <p className="intro__script">You&rsquo;re invited</p>
        <h1 className="intro__title">
          <T>{baby.name}</T>의 첫 번째 생일
        </h1>
        <p className="intro__date">
          <Star size={12} /> <T>{dateLine}</T> <Star size={12} />
        </p>
        <button type="button" className="btn btn--primary intro__btn" onClick={enter}>
          초대장 열기
        </button>
        <p className="intro__note">♪ 음악과 함께 열려요</p>
      </div>
    </div>
  );
}
