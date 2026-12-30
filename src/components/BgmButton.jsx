import { useEffect, useRef, useState } from 'react';
import { invitation as cfg } from '../config/invitation';
import { asset } from '../utils/text';

const OFF_KEY = 'bgm-off'; // 사용자가 직접 끈 경우 다시 자동으로 켜지 않음

/**
 * 배경음악
 * - 휴대폰 브라우저는 소리 자동 재생을 막기 때문에, 화면을 처음 누르는 순간 재생을 시작합니다.
 * - 오른쪽 위 ♪ 버튼으로 언제든 끄고 켤 수 있습니다.
 * - 다른 앱/탭으로 나가면 멈추고, 돌아오면 이어서 재생합니다.
 * - 음악 파일(cfg.music.src)이 없으면 버튼도 나타나지 않습니다.
 */
export default function BgmButton() {
  const { music } = cfg;
  const audioRef = useRef(null);
  const [available, setAvailable] = useState(false);
  const [playing, setPlaying] = useState(false);

  // 파일이 실제로 있는지 확인
  useEffect(() => {
    if (!music?.src) return;
    let alive = true;
    fetch(asset(music.src), { method: 'HEAD' })
      .then((r) => alive && setAvailable(r.ok))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [music?.src]);

  const getAudio = () => {
    if (!audioRef.current) {
      const a = new Audio(asset(music.src));
      a.loop = true;
      a.preload = 'auto';
      a.addEventListener('play', () => setPlaying(true));
      a.addEventListener('pause', () => setPlaying(false));
      audioRef.current = a;
    }
    return audioRef.current;
  };

  const play = () => {
    // iOS 17+: 무음(벨소리) 스위치가 켜져 있어도 미디어로 재생되도록 요청 (지원하지 않으면 무시)
    try {
      if (navigator.audioSession) navigator.audioSession.type = 'playback';
    } catch {
      /* noop */
    }
    const a = getAudio();
    if (!a.paused) return;
    // 서서히 커지기 (iOS는 볼륨 조절을 무시하므로 바로 재생됩니다)
    a.volume = 0;
    a.play()
      .then(() => {
        const target = music.volume ?? 1;
        const t = setInterval(() => {
          a.volume = Math.min(target, a.volume + 0.05);
          if (a.volume >= target) clearInterval(t);
        }, 80);
      })
      .catch(() => {});
  };

  // 첫 터치/클릭에 재생 시작
  useEffect(() => {
    if (!available) return undefined;
    if (localStorage.getItem(OFF_KEY)) return undefined;
    const start = (e) => {
      if (e.target.closest?.('.bgm')) return; // 버튼 자체는 toggle이 처리
      remove();
      play();
    };
    const opts = { capture: true, passive: true };
    const remove = () => {
      window.removeEventListener('pointerup', start, opts);
      window.removeEventListener('keydown', start, opts);
    };
    window.addEventListener('pointerup', start, opts);
    window.addEventListener('keydown', start, opts);
    return remove;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [available]);

  // 여는 화면의 '초대장 열기' 버튼
  useEffect(() => {
    if (!music?.src) return undefined;
    const onStart = () => {
      if (!localStorage.getItem(OFF_KEY)) play();
    };
    window.addEventListener('app:bgm-start', onStart);
    return () => window.removeEventListener('app:bgm-start', onStart);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 화면에서 사라지면(행사 종료 후 감사 화면 등) 음악도 멈춤
  useEffect(() => () => audioRef.current?.pause(), []);

  // 다른 앱/탭으로 나가면 멈춤, 돌아오면 이어서
  useEffect(() => {
    let resume = false;
    const onVis = () => {
      const a = audioRef.current;
      if (!a) return;
      if (document.hidden) {
        resume = !a.paused;
        a.pause();
      } else if (resume) {
        a.play().catch(() => {});
      }
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  const toggle = () => {
    if (playing) {
      audioRef.current?.pause();
      localStorage.setItem(OFF_KEY, '1');
    } else {
      localStorage.removeItem(OFF_KEY);
      play();
    }
  };

  if (!available) return null;

  return (
    <button
      type="button"
      className={`bgm${playing ? ' is-playing' : ''}`}
      onClick={toggle}
      aria-label={playing ? '배경음악 끄기' : '배경음악 켜기'}
      aria-pressed={playing}
    >
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 18V5l11-2v13" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="17" cy="16" r="3" />
        {!playing && <path d="M3 3l18 18" />}
      </svg>
    </button>
  );
}
