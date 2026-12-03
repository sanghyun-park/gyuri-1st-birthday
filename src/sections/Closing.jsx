import { invitation as cfg } from '../config/invitation';
import ParallaxImage from '../components/ParallaxImage';
import Reveal from '../components/Reveal';
import { Icon } from '../components/ui';
import { Heart } from '../components/Doodles';
import { copyWithToast } from '../utils/clipboard';
import { T } from '../utils/text';

async function share() {
  const data = { title: document.title, url: window.location.href };
  if (navigator.share) {
    try {
      await navigator.share(data);
      return;
    } catch (e) {
      if (e?.name === 'AbortError') return;
    }
  }
  copyWithToast(data.url, '초대장 주소를 복사했어요');
}

export default function Closing() {
  const { closing, baby } = cfg;

  return (
    <>
      <section className="closing">
        {/* 위: 사진 (3:4 고정) / 아래: 감사 인사 — 화면 높이와 관계없이 글이 사진을 가리지 않습니다 */}
        <div className="closing__photo">
          <ParallaxImage className="bleed__bg" {...closing.image} speed={0.08} />
          <div className="closing__fade" aria-hidden="true" />
        </div>
        <Reveal className="closing__text">
          <Heart size={22} />
          <h2>{closing.title}</h2>
          <p>
            <T>{closing.body}</T>
          </p>
          <p className="closing__sign">{closing.sign}</p>
        </Reveal>
      </section>

      <footer className="footer">
        <button type="button" className="btn btn--ghost" onClick={share}>
          <Icon name="share" /> 초대장 공유하기
        </button>
        {/* 카카오톡 공유 버튼이 필요하면 Kakao JS SDK 키를 발급받아 이 자리에 추가하세요. */}
        <p className="footer__copy">{baby.nick}네 · {cfg.concept}</p>
      </footer>
    </>
  );
}
