import { useEffect, useState } from 'react';
import { invitation as cfg } from './config/invitation';
import { Toast } from './components/ui';
import BgmButton from './components/BgmButton';
import Intro from './components/Intro';
import Cover from './sections/Cover';
import LuckyNumber from './sections/LuckyNumber';
import ThankYou from './sections/ThankYou';
import { getEventPhase } from './utils/eventPhase';
import Greeting from './sections/Greeting';
import Growth from './sections/Growth';
import Gallery from './sections/Gallery';
import Interlude from './sections/Interlude';
import EventInfo from './sections/EventInfo';
import Directions from './sections/Directions';
import Rsvp from './sections/Rsvp';
import Contact from './sections/Contact';
import Closing from './sections/Closing';

/**
 * 흐름: 첫 화면(핵심 정보) → 인사 → 성장 이야기 → 사진첩 → 쉬어 가는 장면
 *      → 날짜·장소 → 오시는 길 → 참석 회신 → 연락 → 감사 인사
 *
 * 사진 10장 배치
 *   01 첫 화면 배경(패럴랙스)   02 인사말 아치 액자
 *   03–05 성장 이야기           06–08 사진첩
 *   09 쉬어 가는 장면 배경      10 마무리 배경
 */
export default function App() {
  // 페이지를 열어 둔 채 시간이 지나도 바뀌도록 30초마다 다시 확인
  const [phase, setPhase] = useState(getEventPhase);
  useEffect(() => {
    const t = setInterval(() => setPhase(getEventPhase()), 30000);
    return () => clearInterval(t);
  }, []);

  // 행사가 끝나면 초대장 전체를 가리고 감사 인사만 (개인정보 보호)
  if (phase === 'ended') return <ThankYou />;

  return (
    <div className="page">
      <main className="app">
        <Cover />
        {phase === 'lucky' && <LuckyNumber />}
        <Greeting />
        <Growth />
        <Gallery />
        <Interlude />
        <EventInfo />
        <Directions />
        {cfg.rsvp.enabled && <Rsvp />}
        <Contact />
        <Closing />
      </main>
      <BgmButton />
      <Intro />
      <Toast />
    </div>
  );
}
