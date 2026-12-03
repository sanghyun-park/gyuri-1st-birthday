/**
 * 작은 손그림 포인트 (꽃·별·케이크·하트).
 * 장식은 포인트로만, 한 화면에 1~2개 이하로 사용합니다.
 */
const base = {
  stroke: 'var(--brown)',
  strokeWidth: 1.4,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

const Svg = ({ size, className = '', children }) => (
  <svg
    viewBox="0 0 40 40"
    width={size}
    height={size}
    className={`doodle ${className}`}
    aria-hidden="true"
    focusable="false"
  >
    {children}
  </svg>
);

export function Flower({ size = 28, className }) {
  const tilt = [-3, 4, -2, 5, -4];
  return (
    <Svg size={size} className={className}>
      <g {...base} fill="var(--blush)">
        {[0, 72, 144, 216, 288].map((r, i) => (
          <ellipse key={r} cx="20" cy="11.2" rx="5" ry="7.4" transform={`rotate(${r + tilt[i]} 20 20)`} />
        ))}
        <circle cx="20" cy="20" r="4.3" fill="var(--butter)" />
      </g>
    </Svg>
  );
}

export function Star({ size = 22, className }) {
  return (
    <Svg size={size} className={className}>
      <path
        {...base}
        fill="var(--butter)"
        d="M20 5.5 23.7 15.1 34.1 15.9 25.9 22.4 28.7 32.7 20 26.8 11.2 32.9 14.2 22.3 6 15.7 16.4 15.2Z"
      />
    </Svg>
  );
}

export function Cake({ size = 36, className }) {
  return (
    <Svg size={size} className={className}>
      <g {...base}>
        <path d="M20 5.2c1.9 2 1.8 3.8 0 5-1.8-1.2-1.9-3 0-5Z" fill="var(--butter)" />
        <path d="M20 10.6V16" fill="none" />
        <rect x="11.5" y="16" width="17" height="6.6" rx="2" fill="var(--blush)" />
        <rect x="8" y="22.4" width="24" height="10.4" rx="2.4" fill="var(--cream-deep)" />
        <path d="M8.3 26.4c2.6 1.8 4.6-1.6 7.6 0s5.2 1.8 8 0 5-1.6 7.8 0" fill="none" />
        <path d="M5.5 33.4h29" fill="none" />
      </g>
    </Svg>
  );
}

export function Heart({ size = 18, className }) {
  return (
    <Svg size={size} className={className}>
      <path
        {...base}
        fill="var(--blush)"
        d="M20 32.4s-11.2-6.5-11.2-14.2a6.1 6.1 0 0 1 11.2-3.4 6.1 6.1 0 0 1 11.2 3.4c0 7.7-11.2 14.2-11.2 14.2Z"
      />
    </Svg>
  );
}

/** 섹션 사이 작은 구분 장식 */
export function Divider() {
  return (
    <div className="divider" aria-hidden="true">
      <span />
      <Flower size={20} />
      <span />
    </div>
  );
}
