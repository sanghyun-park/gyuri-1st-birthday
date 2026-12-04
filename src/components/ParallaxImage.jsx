import { useParallax } from '../hooks/useParallax';
import SafeImage from './SafeImage';
import LiveVideo from './LiveVideo';

/**
 * 패럴랙스 사진 프레임.
 * - 배경으로 쓸 때: className에 위치/크기를 지정 (예: 섹션 전체를 덮는 absolute)
 * - 액자 사진으로 쓸 때: ratio로 비율 지정, speed는 작게 (0.06~0.1)
 */
export default function ParallaxImage({
  src,
  video,
  alt,
  label,
  position,
  speed = 0.15,
  ratio,
  className = '',
  eager = false,
  children,
}) {
  const { frameRef, layerRef } = useParallax(speed);

  return (
    <div
      ref={frameRef}
      className={`parallax ${className}`}
      style={{ aspectRatio: ratio, '--parallax-overflow': `${speed * 100}%` }}
    >
      <div ref={layerRef} className="parallax__layer">
        {video ? (
          <LiveVideo video={video} poster={src} alt={alt} position={position} />
        ) : (
          <SafeImage src={src} alt={alt} label={label} position={position} eager={eager} />
        )}
      </div>
      {children}
    </div>
  );
}
