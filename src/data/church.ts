/**
 * ─────────────────────────────────────────────────────────────
 *  화평교회 기본 정보
 *  교회 정보는 이 파일만 고치면 사이트 전체에 반영됩니다.
 *
 *  [대괄호]로 감싼 값은 아직 정해지지 않은 자리표시입니다.
 *  실제 값으로 바꿀 때는 대괄호까지 함께 지워 주세요.
 *  예) phone: "[032-000-0000]"  →  phone: "032-123-4567"
 *
 *  ※ 설교 영상과 교회 소식은 src/content/ 폴더에서 관리합니다.
 *    (나중에 Decap CMS 관리자 페이지에서 수정할 수 있게 됩니다)
 * ─────────────────────────────────────────────────────────────
 */

export const church = {
  /** 교회 이름 */
  name: "화평교회",
  /** 지역명을 붙인 이름 (검색·제목용) */
  fullName: "부천 화평교회",
  nameEn: "Hwapyeong Presbyterian Church",
  /** 소속 교단 (예: 대한예수교장로회 합동) */
  denomination: "대한예수교장로회(통합)",

  /** 히어로 영역 */
  hero: {
    /** 메인 상단에 가장 크게 보이는 이름 (검색용 이름 fullName과는 따로) */
    title: "부천화평교회",
    /** 표어 위의 작은 라벨 */
    mottoLabel: "2027 표어",
    /** 소개 문구 (푸터·교회소개 등에 쓰입니다) */
    tagline: "원종동에서 함께 예배하는 교회",
    /** 올해 교회 표어 */
    motto: "용서, 사랑, 회복의 공동체",
    /** 표어 성경 구절 (예: 에베소서 4:3) */
    mottoVerse: "고린도후서 2:7–11",
    /**
     * 히어로 배경 사진 경로.
     * public/images/ 폴더에 사진(가로 1920px 이상 권장)을 넣고
     * "/images/파일이름.jpg" 형태로 적어 주세요. 비워 두면 남색 배경이 나옵니다.
     */
    image: "",
    imageAlt: "화평교회 예배당 전경",
  },

  /** 검색엔진·SNS 미리보기에 쓰이는 소개 문구 */
  description:
    "부천시 오정구 원종동에 있는 화평교회입니다. 예배 시간, 설교 영상, 교회 소식, 오시는 길을 안내합니다.",

  pastor: {
    name: "최형순",
    title: "담임목사",
  },

  /** 교회소개 페이지의 인사말 (문단마다 한 줄) */
  greeting: {
    title: "화평교회에 방문하신 것을 진심으로 환영합니다.",
    paragraphs: [
      "화평교회는 지난 22년간 원로 목사님의 지도 속에 화평하고 사랑이 넘치는 가족 같은 교회로, 주위 이웃들로부터도 칭찬과 존경을 받는 교회입니다.",
      "귀한 목회를 이어받아, 성도 한 사람 한 사람이 하나님의 사람으로 온전케 되어 “하나님 나라의 백성다운 성숙한 교회”로 완성되어져 가는 것을 목회 비전으로 삼고 있습니다.",
      "교회는 완성되어진 것이 아니라 하나님 나라 백성으로 완성되어져 가는 과정으로 부름 받은 곳입니다.",
      "한 가족으로 부름을 받은 여러분을 축복하며, 주님의 사랑과 은혜 속에 진리로 세워지는 여러분 한 사람 한 사람 되시길 예수님 이름으로 축원합니다.",
    ],
    /** 강조해서 보여 줄 목회 비전 */
    vision: "하나님 나라의 백성다운 성숙한 교회",
    /** 비전 성경 구절. 비워 두면 숨깁니다. */
    visionVerse: "요한계시록 7:9–10",
  },

  /** 섬기는 분들 (교회소개 페이지) */
  staff: [
    { role: "원로목사", names: ["이종학 목사"] },
    { role: "담임목사", names: ["최형순 목사"] },
    { role: "전도사", names: ["정종환 전도사"] },
    { role: "시무장로", names: ["윤교영 장로"] },
    { role: "은퇴장로", names: ["장수덕 장로", "권호천 장로", "김진영 장로"] },
    { role: "지휘", names: ["윤혜인"] },
    { role: "반주", names: ["윤혜인", "윤혜린", "임수정"] },
  ],

  /** 우리가 돕는 곳 (선교·후원) */
  missions: ["주님의 품 교회", "도시사역선교회", "월드비전", "C&MA 한국총회", "GBT"],

  contact: {
    phone: "032-673-8548",
    /** 전화와 같으면 푸터에 "전화·팩스"로 한 줄에 보여 줍니다. */
    fax: "032-673-8548",
    email: "[church@example.com]",
  },

  address: {
    /** 도로명 주소 */
    road: "경기도 부천시 오정구 소사로 771, 3층",
    /** 지번 주소 */
    jibun: "경기도 부천시 오정구 원종동 228-2",
    postalCode: "14427",
    /**
     * 지도 좌표 (위도/경도).
     * 카카오맵에서 교회를 검색 → 공유 → 좌표 확인, 또는 지도 우클릭으로 확인할 수 있습니다.
     * 카카오맵 "화평교회"(place.map.kakao.com/10970707) 기준 좌표입니다.
     */
    lat: 37.524986,
    lng: 126.804561,
    /**
     * 카카오맵 장소 번호. place.map.kakao.com/ 뒤의 숫자입니다.
     * 있으면 "카카오맵에서 보기"·"길찾기"가 이 장소로 바로 열립니다. (비우면 좌표로 엽니다)
     */
    kakaoPlaceId: "10970707",
  },

  /** 대중교통 안내 */
  transit: [
    { type: "subway", label: "지하철", text: "서해선 원종역 4번 출구에서 도보 약 1분 (약 50m)" },
    { type: "bus", label: "버스", text: "원종역·오정농협(원종1동행정복지센터) 정류장 하차 — 일반 3, 8, 23, 50, 59-1, 70, 70-2, 75, 95, 98 / 마을 017, 017-1 / 간선 606, 661" },
  ],

  /** 주차 안내 */
  parking: "교회 건물 뒤편 주차장을 이용하실 수 있습니다.",

  /** 헌금 계좌 */
  offering: {
    bank: "농협",
    account: "351-1304-0948-83",
    holder: "대한예수교장로회화평교회",
  },

  /**
   * 예배 시간.
   * 필요 없는 항목은 줄째 지우고, 필요한 예배는 같은 모양으로 추가하면 됩니다.
   */
  worship: [
    { name: "주일 낮 예배", time: "주일 오전 11:00", place: "3층 본당" },
    { name: "주일 오후 예배", time: "주일 오후 1:30", place: "3층 본당" },
    { name: "수요 예배", time: "수요일 오후 7:30", place: "3층 본당" },
    { name: "금요 철야", time: "매월 마지막 주 금요일 오후 8:00", place: "3층 본당" },
    { name: "새벽 예배", time: "화–금 오전 5:30", place: "3층 본당" },
  ],

  /** 다음세대(교회학교) */
  nextGen: [
    {
      name: "유치아동부",
      age: "영유아~초등학생",
      time: "주일 오전 11:00",
      place: "3층 본당",
      description: "어린 자녀부터 초등학생까지 한자리에서 말씀과 찬양으로 믿음의 기초를 세웁니다.",
    },
    {
      name: "중고등부",
      age: "중1~고3",
      time: "주일 오후 1:30",
      place: "4층 교육관",
      description: "질문하고 고민하며 함께 자라는 공동체입니다.",
    },
    {
      name: "청년부",
      age: "20~30대",
      time: "주일 오후 1:30",
      place: "4층 교육관",
      description: "예배와 교제로 삶의 자리에서 그리스도를 따릅니다.",
    },
  ],

  /** 개인정보 처리방침 (/privacy) */
  privacy: {
    /** 개인정보 보호책임자. 비워 두면 담임목사로 표시됩니다. */
    officerName: "[개인정보 보호책임자 이름]",
    officerTitle: "[직분]",
    /** 시행일 (예: 2027년 1월 1일). 비워 두면 시행일 문장을 숨깁니다. */
    effectiveDate: "2027년 1월 1일",
  },

  /** 외부 링크 */
  links: {
    /** 유튜브 채널 주소 ("유튜브 채널에서 더 보기" 버튼에 쓰입니다) */
    youtube: "https://www.youtube.com/@부천화평교회",
    /** 새가족 등록 신청서 (구글 폼 등). 비워 두면 전화 안내만 표시됩니다. */
    newcomerForm: "[새가족 등록 신청서 주소]",
    /** 이번 주 주보 (PDF 주소 등). 비워 두면 교회 소식으로 이동합니다. */
    bulletin: "[이번 주 주보 주소]",
  },

  /**
   * 유튜브 설교 영상.
   * GitHub Action이 매일 채널 RSS에서 새 영상을 받아 src/data/youtube-videos.json 에 쌓고,
   * 사이트는 그 파일로 설교 목록을 만듭니다. (직접 받으려면: npm run videos)
   */
  youtube: {
    /** 채널 ID (UC로 시작). 비우면 새 영상을 받아 오지 않습니다. */
    channelId: "UCAPpYDA69K9-nMZk-_9i9vw",
    /**
     * 설교만 골라낼 제목 키워드. 제목에 이 글자가 들어 있는 영상만 설교 목록에 보여 줍니다.
     * 비워 두면 모든 영상을 씁니다. (예: "예배" → 금요기도회·성가대 영상 제외)
     * 보관함에는 모든 영상이 저장되므로, 나중에 바꿔도 지난 영상까지 다시 걸러집니다.
     */
    sermonKeyword: "",
    /**
     * 영상 제목·설명에서 예배 이름, 본문, 시리즈를 자동으로 뽑아낼지 여부.
     * 현재 채널 형식: 제목 "(주일오전예배, 설교 제목)", 설명 "(주일오전예배, 로마서 5장 1~4절, 설교 제목)"
     */
    autoParse: true,
  },

  /**
   * 카카오맵 JavaScript 키.
   * https://developers.kakao.com → 내 애플리케이션 → 앱 키 → JavaScript 키.
   * 플랫폼 → Web 에 사이트 주소(예: https://church-nine-mocha.vercel.app, http://localhost:4321)를 꼭 등록하세요.
   */
  kakaoMapKey: "[카카오맵 JavaScript 키]",

  /**
   * 카카오맵 "약도 만들기"로 만든 지도 (키 없이 쓸 수 있는 지도).
   * 위 kakaoMapKey가 비어 있으면 이 약도를 보여 줍니다.
   * 새로 만들려면: 카카오맵 장소 페이지 → 약도만들기 → 소스 생성하기 → 소스의 timestamp와 key 값을 복사.
   */
  kakaoRoughmap: {
    timestamp: "1796996997593",
    key: "6j338edsofr",
  },

  /** 검색엔진 소유 확인 코드 (meta 태그의 content 값만 붙여 넣기) */
  verification: {
    google: "[구글 서치 콘솔 확인 코드]",
    naver: "[네이버 서치어드바이저 확인 코드]",
  },

  /**
   * 상단 메뉴.
   * 하위 페이지를 만들면 href 를 "/about" 처럼 바꿔 주세요.
   */
  nav: [
    { label: "교회소개", href: "/about" },
    { label: "예배·말씀", href: "/sermons" },
    { label: "다음세대", href: "/#next-gen" },
    { label: "교회소식", href: "/news" },
    { label: "오시는 길", href: "/#location" },
  ],
};

/* ───────── 아래는 사이트에서 쓰는 도우미 함수입니다. 고치지 않아도 됩니다. ───────── */

/** 값이 비어 있거나 [자리표시] 상태면 false */
export function isSet(value?: string | null): value is string {
  if (!value) return false;
  const v = value.trim();
  return v.length > 0 && !(v.startsWith("[") && v.endsWith("]"));
}

/** 값이 채워져 있으면 그 값, 아니면 대체 값 */
export function orElse(value: string | undefined, fallback: string): string {
  return isSet(value) ? value : fallback;
}

/** 전화 걸기 링크 (tel:) */
export function telHref(phone: string): string | undefined {
  return isSet(phone) ? `tel:${phone.replace(/[^0-9+]/g, "")}` : undefined;
}

/** 카카오맵 길찾기 / 지도 보기 링크 */
export function kakaoMapLinks() {
  const { lat, lng, kakaoPlaceId } = church.address;
  if (isSet(kakaoPlaceId)) {
    return {
      directions: `https://map.kakao.com/link/to/${kakaoPlaceId}`,
      view: `https://place.map.kakao.com/${kakaoPlaceId}`,
    };
  }
  const name = encodeURIComponent(church.fullName);
  return {
    directions: `https://map.kakao.com/link/to/${name},${lat},${lng}`,
    view: `https://map.kakao.com/link/map/${name},${lat},${lng}`,
  };
}

/**
 * 기본 설교자: 설교 md에 설교자가 없으면 담임목사 이름을 씁니다.
 * 담임목사 이름이 아직 [자리표시]면 설교자를 표시하지 않습니다.
 */
export const defaultPreacher: string | undefined = isSet(church.pastor.name)
  ? `${church.pastor.name} ${church.pastor.title === "담임목사" ? "목사" : church.pastor.title}`
  : undefined;

/** 2026-12-06 → 2026년 12월 6일 (주일) */
export function formatDate(date: Date, withWeekday = false): string {
  const text = new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "Asia/Seoul",
  }).format(date);
  if (!withWeekday) return text;
  const day = new Intl.DateTimeFormat("ko-KR", { weekday: "short", timeZone: "Asia/Seoul" }).format(date);
  return `${text} (${day === "일" ? "주일" : day})`;
}
