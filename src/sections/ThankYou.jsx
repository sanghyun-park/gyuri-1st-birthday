import { useEffect } from 'react';
import { Heart } from '../components/Doodles';
import { LUCKY_KEY } from '../utils/eventPhase';

/** 행사가 끝난 뒤: 초대장 내용(연락처·장소·사진)을 모두 가리고 감사 인사만 보여 줍니다 */
export default function ThankYou() {
  // 저장된 행운 번호 삭제
  useEffect(() => {
    try {
      localStorage.removeItem(LUCKY_KEY);
    } catch {
      /* noop */
    }
  }, []);

  return (
    <main className="thanks">
      <div className="thanks__inner">
        <Heart size={26} />
        <p className="thanks__script">Thank you</p>
        <h1 className="thanks__title">참석해 주셔서 감사합니다</h1>
      </div>
    </main>
  );
}
