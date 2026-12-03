import { useEffect, useState } from 'react';
import { asset } from '../utils/text';
import { Star } from './Doodles';

/**
 * 이미지가 아직 없거나 불러오지 못하면 자리 표시용 그림을 보여 줍니다.
 * 실제 사진을 public/images/ 에 넣으면 자동으로 바뀝니다.
 */
export default function SafeImage({ src, alt = '', label, position, eager = false }) {
  const [failed, setFailed] = useState(!src);

  useEffect(() => setFailed(!src), [src]);

  if (failed) {
    return (
      <div className="img-placeholder" role="img" aria-label={alt || label}>
        <Star size={22} />
        <span>{label || '사진'}</span>
        {src && <small>public/{src}</small>}
      </div>
    );
  }

  return (
    <img
      className="img-fill"
      src={asset(src)}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      style={position ? { objectPosition: position } : undefined}
      onError={() => setFailed(true)}
    />
  );
}
