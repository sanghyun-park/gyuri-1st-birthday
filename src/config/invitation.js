/**
 * 초대장의 모든 문구·정보·사진은 이 파일 하나에서 관리합니다.
 *
 * - {{이런_형태}}의 값은 아직 채우지 않은 플레이스홀더입니다.
 *   화면에서 노란 형광펜으로 표시되므로 빠진 곳을 한눈에 찾을 수 있습니다.
 * - 링크·전화번호가 비어 있으면 버튼이 점선(비활성) 상태로 보입니다.
 * - 선택 섹션은 enabled: false 로 끄면 화면에서 사라집니다.
 * - 사진은 public/images/ 폴더에 아래 파일명으로 넣으면 됩니다.
 *   파일이 없으면 자리 표시용 그림이 대신 보입니다.
 */
import { callName } from '../utils/text';

/* ───────── 아기 ───────── */
const BABY_NAME = '규리'; // 폴더명 기준. 확인 후 수정하세요.
const nick = callName(BABY_NAME); // 받침이 있으면 '이'가 붙습니다 (지민 → 지민이)

export const invitation = {
  concept: '작은 손, 커다란 사랑',

  /* 행운권 추첨: 행사 당일 showFrom~showUntil(한국 시간)에만 첫 화면 아래에 번호가 보이고,
     그 뒤에는 번호를 지우고 감사 인사를 보여 줍니다. 미리 보기: 주소 뒤에 ?lucky / ?lucky=thanks */
  lucky: {
    enabled: true,
    showFrom: '12:00',
    showUntil: '18:00',
    title: '규리 돌잔치 행운 번호',
    min: 100,
    max: 999,
  },

  /* 배경음악: public/audio/bgm.mp3 파일을 넣으면 오른쪽 위에 ♪ 버튼이 생깁니다 (없으면 숨김) */
  music: {
    src: 'audio/bgm.mp3',
  },

  baby: {
    name: BABY_NAME,
    nick,
  },

  parents: [
    // 이름·연락처는 공개 저장소에 남지 않도록 빌드할 때 환경변수에서 넣습니다.
    // - 배포: GitHub 저장소 Settings → Secrets and variables → Actions 의 Secrets
    // - 내 컴퓨터: 프로젝트 폴더의 .env.local 파일 (.env.example 참고, 저장소에 올라가지 않음)
    { role: '아빠', name: import.meta.env.VITE_DAD_NAME ?? '', phone: import.meta.env.VITE_DAD_PHONE ?? '' },
    { role: '엄마', name: import.meta.env.VITE_MOM_NAME ?? '', phone: import.meta.env.VITE_MOM_PHONE ?? '' },
  ],

  /* ───────── 행사 정보 ───────── */
  event: {
    date: '2027-01-03', // 'YYYY-MM-DD' — 입력하면 요일·달력·D-day가 자동으로 만들어집니다
    time: '11:30', // 'HH:mm' (24시간) — 예: '12:00' → 오후 12시
    venue: '마이어스 수원점',
    hall: '3층 밀라노',
    address: '경기도 수원시 권선구 경수대로 270\n수원버스터미널 터미널동 3층',
    addressForCopy: '경기도 수원시 권선구 경수대로 270', // 복사 버튼용 (한 줄)
    notice: '', // 날짜·장소 아래 안내 문구 (비워 두면 표시 안 함)
    schedule: {
      enabled: false, // 당일 일정 숨김 (true로 바꾸면 다시 보입니다)
      items: [
        { time: '{{시간_1}}', label: '손님맞이' },
        { time: '{{시간_2}}', label: '식사' },
        { time: '{{시간_3}}', label: '생일 축하 및 돌잡이' },
        { time: '{{시간_4}}', label: '마무리 인사' },
      ],
    },
  },

  /* ───────── 1. 첫 화면 ───────── */
  cover: {
    eyebrow: 'Our little girl’s first birthday',
    lead: '우리에게 와 준 너,\n함께해 주신 여러분께 감사한 일 년.',
    // 사진 01 · 배경 + 패럴랙스. 세로 사진 권장 (1080×1920 이상)
    image: {
      src: 'images/01-cover.jpg',
      alt: `${BABY_NAME}의 첫 생일 대표 사진`,
      label: '01 · 대표 사진 (세로)',
      position: 'center 26%', // 얼굴이 잘리면 세로 % 조정 (object-position)
    },
  },

  /* ───────── 2. 초대 인사 ───────── */
  greeting: {
    eyebrow: 'Invitation',
    title: '소중한 분들을 초대합니다',
    // 사진 02 · 아치형 액자
    image: {
      src: 'images/02-greeting.jpg',
      alt: `${BABY_NAME}와 가족 사진`,
      label: '02 · 인사말 사진 (가족사진)',
      ratio: '1 / 1', // 가족사진이라 정사각형 액자
    },
    body: [
      '작은 손을 처음 맞잡았던 날부터\n어느덧 일 년이 흘렀습니다.',
      `처음 눈을 맞추고,\n처음 웃고,\n하루하루 새로운 모습을 보여 준\n${nick}가 첫 번째 생일을 맞이합니다.`,
      '서툰 시작을 따뜻하게 지켜봐 주시고\n사랑을 보내 주신 분들께\n감사의 마음을 전하고자\n작은 자리를 마련했습니다.',
      '함께 웃고 축하하며\n오래 기억할 하루를 만들어 주세요.',
    ],
  },

  /* ───────── 3. 성장 이야기 (사진 03–05) ───────── */
  growth: {
    eyebrow: 'Growing up',
    title: '이렇게 자랐어요',
    intro: '너와 함께한 평범한 하루들이\n우리에게는 가장 특별한 순간이었어.',
    items: [
      {
        title: '처음 만난 날',
        when: '2026년 1월 3일',
        caption: '세상에 나와 엄마 품에 안기다',
        image: { src: 'images/03-growth-newborn.jpg', alt: '처음 만난 날', label: '03 · 처음 만난 날' },
      },
      {
        title: '규리의 백일',
        when: '2026년 4월 12일',
        caption: '고운 한복 입고 맞이한 백 번째 날',
        image: { src: 'images/04-growth-smile.jpg', alt: '백일상 앞에 앉은 규리', label: '04 · 규리의 백일' },
      },
      {
        title: '어느새 첫 번째 생일',
        when: '생후 11개월',
        caption: '두 발로 서서 세상을 만나는 중',
        image: { src: 'images/05-growth-now.jpg', video: 'videos/05-growth-now.mp4', alt: '장난감을 잡고 서서 웃는 규리', label: '05 · 최근 모습' },
      },
    ],
  },

  /* ───────── 4. 사진첩 (사진 06–08) ───────── */
  gallery: {
    eyebrow: 'Little moments',
    title: '우리의 열두 달',
    images: [
      // wide: true → 한 줄 전체(4:3), 나머지는 3:4로 두 장씩. video가 있으면 움직이는 사진(라이브 포토)
      // 어릴 적 (신생아~백일 무렵)
      { src: 'images/live-07.jpg', video: 'videos/live-07.mp4', alt: '바운서에서 하품하는 아기 규리', wide: true, position: 'center 40%' },
      { src: 'images/live-08.jpg', video: 'videos/live-08.mp4', alt: '모자를 쓰고 웃는 아기 규리' },
      { src: 'images/live-09.jpg', video: 'videos/live-09.mp4', alt: '아기 의자에서 신난 아기 규리' },
      { src: 'images/06-gallery.jpg', alt: '비행기 놀이기구에 탄 규리', label: '06 · 일상', wide: true, position: 'center 40%' },
      { src: 'images/07-gallery.jpg', alt: '이유식 먹고 웃는 규리', label: '07 · 일상' },
      { src: 'images/live-02.jpg', video: 'videos/live-02.mp4', alt: '빨래 바구니에 앉아 웃는 규리' },
      { src: 'images/live-01.jpg', video: 'videos/live-01.mp4', alt: '장난감을 들고 노는 규리', wide: true, position: 'center 25%' },
      { src: 'images/live-03.jpg', video: 'videos/live-03.mp4', alt: '보라색 우주복을 입고 웃는 규리' },
      { src: 'images/08-gallery.jpg', alt: '아기 의자에 앉아 웃는 규리', label: '08 · 일상' },
      { src: 'images/live-06.jpg', video: 'videos/live-06.mp4', alt: '물놀이하는 규리', wide: true, position: 'center 35%' },
      { src: 'images/live-04.jpg', video: 'videos/live-04.mp4', alt: '눈을 찡긋 감고 웃는 규리' },
      { src: 'images/live-05.jpg', video: 'videos/live-05.mp4', alt: '카시트에서 손뼉 치는 규리' },
    ],
  },

  /* ───────── 5. 쉬어 가는 장면 (사진 09 · 배경 + 패럴랙스) ───────── */
  interlude: {
    lines: '작은 손으로 세상을 만지던\n너의 첫 번째 계절들',
    image: {
      src: 'images/09-interlude.jpg',
      alt: '',
      label: '09 · 배경 사진 (정사각형)',
      position: 'center',
    },
  },

  /* ───────── 6. 오시는 길 ───────── */
  directions: {
    // 약도 이미지는 사진 10장과 별도입니다. 없으면 enabled: false
    mapImage: {
      enabled: true,
      src: 'images/map.jpg', // 마이어스 공식 홈페이지 약도 (800×580)
      alt: '행사장 약도',
      label: '약도 이미지',
    },
    // 검색 결과로 연결되는 링크입니다. 네이버·카카오맵에서 '공유'로 받은 단축 링크로 바꾸면 더 정확합니다.
    links: {
      naver: `https://map.naver.com/p/search/${encodeURIComponent('마이어스 수원')}`,
      kakao: `https://map.kakao.com/link/search/${encodeURIComponent('마이어스 수원점')}`,
      tmap: null, // null이면 버튼을 숨깁니다
    },
    // 출처: 마이어스 공식 홈페이지 '찾아오시는 길' (myus.co.kr/location)
    car: [
      { label: '내비게이션', value: '‘마이어스’ 또는 ‘경수대로 270’' },
      { label: '주차장', value: 'NC몰 지하주차장 이용 후\n터미널 쪽 엘리베이터로 올라오세요' },
      { label: '주차 지원', value: '2시간 무료' },
    ],
    transit: [
      { label: '하차 정류장', value: '수원버스터미널' },
      { label: '수원역', value: '1호선 6번 출구에서 버스 환승\n5, 5-1, 7-1, 7-2, 13-5, 88, 88-1, 112, 150, 900' },
      { label: '세류역', value: '1호선 · 82-1번 버스 또는 도보 약 15분' },
      { label: '망포역', value: '수인분당선 4번 출구에서 버스 환승\n7-1, 13-5, 64' },
      { label: '서울에서', value: '강남·양재 3002, 3007\n사당 7001 · 야탑 4000' },
    ],
    facilities: {
      enabled: false, // 숨김 — 공식 홈페이지에 안내가 없어 예약실(031-267-5500) 확인 후 켜세요
      text: '{{유모차_이동_수유실_아기_의자_등_확인된_편의시설_안내}}',
    },
  },

  /* ───────── 7. 참석 회신 · 선택 ───────── */
  rsvp: {
    enabled: false, // 참석 회신 사용 안 함 (첫 화면 버튼·회신 섹션 모두 숨김)
    url: '', // 구글폼·네이버폼 등 회신 주소
    deadline: '{{회신_마감_월}}월 {{회신_마감_일}}일',
  },

  /* ───────── 8. 마무리 (사진 10 · 배경 + 패럴랙스) ───────── */
  closing: {
    title: '함께해 주셔서 감사합니다',
    body: `${nick}의 첫 번째 생일을\n함께 축하해 주셔서 감사합니다.\n\n보내 주신 사랑을 기억하며\n건강하고 따뜻한 아이로 키우겠습니다.`,
    sign: `${nick}네 드림`,
    image: {
      src: 'images/10-closing.jpg',
      alt: '마지막 인사 사진',
      label: '10 · 마무리 사진 (세로 3:4)',
      position: 'center 30%',
    },
  },
};
