import { invitation as cfg } from './config/invitation';
import { Toast } from './components/ui';
import BgmButton from './components/BgmButton';
import Intro from './components/Intro';
import Cover from './sections/Cover';
import LuckyNumber from './sections/LuckyNumber';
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
  return (
    <div className="page">
      <main className="app">
        <Cover />
        <LuckyNumber />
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
