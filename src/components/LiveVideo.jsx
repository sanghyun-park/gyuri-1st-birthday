import { useEffect, useRef, useState } from 'react';
import { asset } from '../utils/text';

/**
 * 라이브 포토처럼 움직이는 사진.
 * - 소리 없이 자동·반복 재생, 화면에 보일 때만 불러오고 재생합니다.
 * - 불러오는 동안·재생할 수 없을 때는 poster(정지 사진)가 보입니다.
 * - '동작 줄이기' 설정 사용자에게는 정지 사진만 보여 줍니다.
 */
export default function LiveVideo({ video, poster, alt = '', position }) {
  const ref = useRef(null);
  const [reduced] = useState(
    () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false,
  );

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (el.preload !== 'auto') el.preload = 'auto';
          el.play().catch(() => {});
        } else {
          el.pause();
        }
      },
      { rootMargin: '200px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  const style = position ? { objectPosition: position } : undefined;

  if (reduced) {
    return <img className="img-fill" src={asset(poster)} alt={alt} loading="lazy" decoding="async" style={style} />;
  }

  return (
    <video
      ref={ref}
      className="img-fill"
      poster={asset(poster)}
      muted
      loop
      playsInline
      preload="none"
      aria-label={alt}
      style={style}
    >
      <source src={asset(video)} type="video/mp4" />
    </video>
  );
}
