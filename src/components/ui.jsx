import { useEffect, useState } from 'react';
import { isFilled, T } from '../utils/text';
import Reveal from './Reveal';

/* ───────── 섹션 제목 ───────── */
export function SectionHead({ eyebrow, title, intro, doodle }) {
  return (
    <Reveal as="header" className="section-head">
      {doodle}
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="section-title">
        <T>{title}</T>
      </h2>
      {intro && (
        <p className="section-intro">
          <T>{intro}</T>
        </p>
      )}
    </Reveal>
  );
}

/* ───────── 버튼 (링크가 비어 있으면 점선 비활성) ───────── */
export function LinkButton({ href, children, variant = 'primary', icon, className = '' }) {
  const cls = `btn btn--${variant}${className ? ` ${className}` : ''}`;
  if (!isFilled(href)) {
    return (
      <span className={`${cls} is-empty`} aria-disabled="true" title="config/invitation.js에 링크를 입력하세요">
        {icon}
        {children}
      </span>
    );
  }
  const external = /^https?:/.test(href);
  return (
    <a className={cls} href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {icon}
      {children}
    </a>
  );
}

/* ───────── 아이콘 ───────── */
const paths = {
  phone:
    'M6.6 3.5h3l1.5 4.2-2 1.3a11 11 0 0 0 5.9 5.9l1.3-2 4.2 1.5v3a2 2 0 0 1-2.2 2A16.6 16.6 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z',
  message: 'M4 5.5h16a1 1 0 0 1 1 1v9.5a1 1 0 0 1-1 1h-9l-4.5 3.5V17H4a1 1 0 0 1-1-1V6.5a1 1 0 0 1 1-1Z',
  copy: 'M9 9h10v11H9zM5 15V4h10',
  pin: 'M12 21s-6.5-6.2-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 14.8 12 21 12 21Zm0-8.7a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
  share: 'M12 15V3.5M7.5 8 12 3.5 16.5 8M5 12.5V20h14v-7.5',
  car: 'M4 16.5V12l2-5h12l2 5v4.5M4 16.5h16M4 16.5V19h3v-2.5M17 16.5V19h3v-2.5M7.5 13.2h.01M16.5 13.2h.01',
  bus: 'M5.5 4h13v12.5h-13zM5.5 11h13M8 19.5v-3M16 19.5v-3M8.5 14h.01M15.5 14h.01',
  heart: 'M12 20s-7.5-4.4-7.5-9.6A4.1 4.1 0 0 1 12 8.2a4.1 4.1 0 0 1 7.5 2.2C19.5 15.6 12 20 12 20Z',
};

export function Icon({ name, size = 16 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="icon"
    >
      <path d={paths[name]} />
    </svg>
  );
}

/* ───────── 토스트 ───────── */
export function Toast() {
  const [msg, setMsg] = useState('');

  useEffect(() => {
    let timer;
    const onToast = (e) => {
      setMsg(e.detail);
      clearTimeout(timer);
      timer = setTimeout(() => setMsg(''), 1800);
    };
    window.addEventListener('app:toast', onToast);
    return () => {
      window.removeEventListener('app:toast', onToast);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className={`toast${msg ? ' is-shown' : ''}`} role="status" aria-live="polite">
      {msg}
    </div>
  );
}
