import { useEffect, useRef } from 'react';

/**
 * 스크롤에 맞춰 안쪽 레이어(사진)를 프레임보다 느리게 움직이는 패럴랙스.
 *
 * - frameRef: overflow:hidden 인 바깥 프레임
 * - layerRef: 위아래로 speed*100% 만큼 더 큰 안쪽 레이어 (CSS --parallax-overflow)
 * - speed: 0 ~ 0.3 정도. 클수록 많이 움직입니다. (배경 0.15~0.25, 액자 사진 0.06~0.1)
 *
 * 화면에 보일 때만 계산하고(IntersectionObserver), requestAnimationFrame으로 한 프레임에
 * 한 번만 transform을 갱신합니다. '동작 줄이기' 설정 사용자에게는 적용하지 않습니다.
 */
export function useParallax(speed = 0.15) {
  const frameRef = useRef(null);
  const layerRef = useRef(null);

  useEffect(() => {
    const frame = frameRef.current;
    const layer = layerRef.current;
    if (!frame || !layer || speed === 0) return undefined;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;

    let raf = 0;
    let visible = false;

    const update = () => {
      raf = 0;
      const rect = frame.getBoundingClientRect();
      const vh = window.innerHeight;
      // 프레임 중심이 화면 중심에 있을 때 0, 막 들어올 때 +1, 막 나갈 때 -1
      const progress = (rect.top + rect.height / 2 - vh / 2) / (vh / 2 + rect.height / 2);
      const clamped = Math.max(-1, Math.min(1, progress));
      const shift = -clamped * speed * rect.height;
      layer.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
    };

    const request = () => {
      if (visible && !raf) raf = requestAnimationFrame(update);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        request();
      },
      { rootMargin: '120px 0px' }
    );

    io.observe(frame);
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    update();

    return () => {
      io.disconnect();
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [speed]);

  return { frameRef, layerRef };
}
