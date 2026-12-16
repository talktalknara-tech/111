import heroBanner from './assets/images/pipe_flow_hero_1780902860917.png';
import drainCleaning from './assets/images/drain_cleaning_service_1780283613742.png';
import faucetReplacement from './assets/images/faucet_replacement_service_1780283628277.png';
import toiletUnclog from './assets/images/toilet_unclog_service_1780283646222.png';
import sinkClogKorean from './assets/images/sink_clog_korean_service_1780285469645.png';
import pumpReplaceKorean from './assets/images/pump_replace_korean_service_1780285490531.png';
import frozenPipeThawingKorean from './assets/images/frozen_pipe_thawing_korean_1780285507918.png';
import koreanDrainPlumber from './assets/images/young_drain_plumber_1790055749827.jpg';
import koreanFacilityTech from './assets/images/young_facility_tech_1790055764392.jpg';
import leakDetection from './assets/images/young_leak_tech_1790055778091.jpg';
import waterHeater from './assets/images/young_water_heater_1790055792109.jpg';
import { ServiceItem, FaqItem, CaseStudy } from './types';

export const IMAGES = {
  hero: heroBanner,
  drain: koreanDrainPlumber,
  faucet: faucetReplacement,
  toilet: toiletUnclog,
  sink: sinkClogKorean,
  pump: pumpReplaceKorean,
  frozen: frozenPipeThawingKorean,
  facility: koreanFacilityTech,
  leak: leakDetection,
  waterHeater: waterHeater,
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'drain_clog',
    name: '하수구 막힘 해결',
    description: '반복되는 하수구 막힘의 원인을 배관 내시경으로 정확히 진단하고 확실하게 통通 뚫어드립니다.',
    longDescription: '고성능 전동 스프링, 강력한 석션기, 초고압 세척 및 리지드 플렉스 샤프트 장비를 총동원하여 단순 오물부터 반영구적으로 굳은 기름 슬러지(scum) 덩어리까지 배관 손상 없이 깨끗하게 제거합니다. 배관 내부 상태를 실시간 모니터링하여 잔여물 없는 퍼펙트 케어를 제공합니다.',
    category: 'blockage',
    imageSrc: koreanDrainPlumber,
    features: ['초고화질 배관 내시경 무료 검사', '리지드 플렉스 샤프트 스케일링', '막힌 원인 제거 확인서 발급', '확실한 무상 A/S 보장'],
    estimatedPrice: '50,000원부터 (작업 난이도별 투명한 안내)'
  },
  {
    id: 'toilet_clog',
    name: '변기 막힘 해결',
    description: '휴지, 물티슈, 실수로 빠뜨린 장난감/화장품 용기 등 다양한 이물질을 배관 파손 없이 철저히 해결합니다.',
    longDescription: '단순 막힘부터 면도기, 칫솔, 뚜껑 등 플라스틱 고체 물질이 걸려 있는 배관 심층 막힘까지 맞춤 기구를 배치해 신속히 인양 및 관통 작업합니다. 불필요한 변기 뜯기(탈거) 최소화 기법으로 해결 후 깔끔하고 완벽하게 마감 세팅해 드립니다.',
    category: 'blockage',
    imageSrc: toiletUnclog,
    features: ['무탈거 인양 공법 우선 적용', '강력 석션 & 압축 관통 기법', '작업 완료 후 배수 회오리 테스트', '안심 위생 세정 소독 서비스'],
    estimatedPrice: '50,000원부터 (단순 해결 시 합리적 책정)'
  },
  {
    id: 'sink_clog',
    name: '싱크대 막힘 해결',
    description: '주방 설거지 중에 물이 안 내려가거나 역류할 때, 기름때 가득한 횡주관을 새 배관처럼 스케일링합니다.',
    longDescription: '싱크대 하부 호스 교체부터 바닥 하수관 깊숙한 곳의 굳어버린 주방 유지방 및 조리 기름 찌꺼기 스케일링을 완벽 처리합니다. 배관 내 오물을 역류 흔적 없이 수거하고, 막힘 고장 원인인 노후 주방 주름관 호스까지 꼼꼼히 점검해 드립니다.',
    category: 'blockage',
    imageSrc: sinkClogKorean,
    features: ['오물 역류 차단 흡입 청소', '오래된 주방 주름관 완벽 무상 점검', '배관 내 악취 원인 근본 제거', '음식물 거름망 세척 서비스'],
    estimatedPrice: '50,000원부터'
  },
  {
    id: 'faucet_replace',
    name: '고급 수전 교체',
    description: '물이 새거나 헐거워진 싱크대, 세면대, 샤워기, 베란다 수도꼭지를 KS 규격 정품으로 교체합니다.',
    longDescription: '노후로 인해 녹물이 나오거나 손잡이 부분에서 누수가 발생하는 수전을 깔끔하게 거두고 내구성이 우수한 100% 국산 친환경 KS 규격 수전으로 안전하게 교체 시공합니다. 연결 패킹 밀착 처리 및 완벽한 수압 세팅으로 미세 누수 걱정까지 완벽히 제거합니다.',
    category: 'replacement',
    imageSrc: faucetReplacement,
    features: ['100% 국산 친환경 프리미엄 수전', '안심 누수 테스트 및 테프론 보강 시공', '기존 노후 수전 수거 및 폐기 처리', '교체 후 1년간 품질 책임 보상'],
    estimatedPrice: '130,000원부터 (수전 고급정품사양 직접 선택)'
  },
  {
    id: 'pump_replace',
    name: '가정용/산업용 펌프 교체',
    description: '수압이 심각하게 약하거나, 모터 유실, 노출 배관 펌프 작동 불가 시 신속하게 정품 펌프를 교체합니다.',
    longDescription: '가정용 가압 모터 펌프, 지하수 수중 펌프, 집수정 배수 펌프의 작동 소음/과열 문제 발생 시 정밀 전압 점검 후 신속 교체합니다. 윌로(Wilo), 한일(Hanil) 등 대한민국 최고의 펌프 브랜드 정품만을 취급하며 완벽한 수압 상향 세팅과 전기 결선 안전 마감을 실시합니다.',
    category: 'replacement',
    imageSrc: pumpReplaceKorean,
    features: ['국내 점유율 1위 정품 펌프 전용 사용', '방수 마감 및 보온재 피복 철저 처리', '펌프 동작 주파수 & 정역 회전 완벽 검사', '안심 사후 품질 보장 및 부속 체크'],
    estimatedPrice: '전화 상담 후 현장 최적가 안내'
  },
  {
    id: 'frozen_pipes',
    name: '동파 해빙 (겨울철 얼어붙은 배관 스팀 해빙)',
    description: '한파로 인해 꽁꽁 얼어버린 온수/냉수 공급관 및 보일러 급수관을 고온 직분사 스팀으로 안전하게 해빙합니다.',
    longDescription: '겨울철 갑작스럽게 수돗물이 중단되거나 단수가 발생했을 때, 배관 파열을 방지하기 위해 가스 토치 대신 초고온 전문 스팀 해빙기를 투입하여 내부 얼음만을 완전 안전하게 녹입니다. 작업 전후 누수 안심 여부를 면밀하게 진단하여 열선 보강 조치까지 지원합니다.',
    category: 'facility',
    imageSrc: frozenPipeThawingKorean,
    features: ['화재 예방 특수 스팀 해빙 공법', '보일러 입구 안심 수압 재설정', '배관 단열 보온 마감재 완벽 보안', '겨울철 동파 예방 안전 무료 교육'],
    estimatedPrice: '현장 동파 영역에 따른 사전 조율'
  },
  {
    id: 'various_facilities',
    name: '각종 주거/상업 설비 시공',
    description: '욕실 환풍기, 배수 트랩, 계량기 교체, 수도 배관 신설 및 방수 설비 등 각종 종합 무결점 배관 설비 시공을 진행합니다.',
    longDescription: '싱크대 싱크볼 리폼, 화장실 소변기/양변기 신설 및 마감 세팅, 정화조 연결 라인 신설, 옥상 방수, 건물 배수 라인 준설 등 주거/상업 공간의 종합 물길을 마스터한 전문 팀원들이 출장 방문하여 하이테크 맞춤 해결 서비스를 제공합니다.',
    category: 'facility',
    imageSrc: koreanFacilityTech,
    features: ['전문 배관 자격 기능 전문 기술공 시공', '고질적 욕실 및 하수구 악취 원천 차단 트랩', '상업 주방 트렌치 배수 효율 증설', '배관 신설 도면 맞춤 레이아웃 설계'],
    estimatedPrice: '현장 방문 무료 상세 견적'
  },
  {
    id: 'leak_detection',
    name: '정밀 누수탐지 및 배관 공사',
    description: '원인을 알 수 없는 미세 누수와 수도 요금 폭탄, 아랫집 물샘 피해를 최첨단 청음식·가스식·열화상 탐지기로 100% 찾아내어 완벽 공사합니다.',
    longDescription: '육안으로 확인 불가능한 매립 배관의 미세 균열 및 누수를 독일제 초정밀 청음식 탐지기, 수소 혼합 가스 탐지기, 고해상도 열화상 카메라, 배관 정밀 공압 테스트를 통해 오차 없이 핀포인트로 특정합니다. 바닥이나 벽체의 무분별한 파쇄를 철저히 지양하며, 최소 타공 후 완벽한 배관 교체 및 방수 미장 복구 공사까지 원스톱으로 책임 시공합니다. 아파트/빌라 일상생활배상책임보험 청구에 필요한 기술 소견서와 증빙 서류 일체도 꼼꼼히 발행해 드립니다.',
    category: 'leak',
    imageSrc: leakDetection,
    features: ['최첨단 4단 정밀 진단 (청음·가스·열화상·공압)', '무분별한 파쇄 없는 최소 타공 핀포인트 공사', '누수 지점 미발견 시 탐지비 0원 원칙', '일상생활배상책임보험 서류 완벽 지원'],
    estimatedPrice: '원인 파악 및 현장 공사 범위별 사전 정찰 안내'
  },
  {
    id: 'water_heater_install',
    name: '전기온수기 교체 및 설치',
    description: '가정, 상가, 식당, 미용실, 사무실 등 공간 맞춤형 전기온수기 신규 설치 및 노후 온수기 철거·교체를 안전하게 시공합니다.',
    longDescription: '린나이, 귀뚜라미, 경동나비엔, 대성셀틱 등 국내 대표 브랜드 정품 저장식/순간식 전기온수기를 맞춤 설치합니다. 노후 온수기 부식으로 인한 녹물 및 누수 문제 해결부터, 감압 밸브(감압변) 적정 압력 세팅, 안전 밸브 시공, 고내구성 스테인리스 주름관 체결 및 누전 차단기 안전 점검까지 원스톱으로 꼼꼼하게 시공해 드립니다.',
    category: 'replacement',
    imageSrc: waterHeater,
    features: ['국내 대표 브랜드 정품 온수기 취급', '감압변·안전밸브 표준 안전 규격 시공', '기존 노후 온수기 깔끔한 무상 철거 수거', '설치 완료 후 누수 검사 및 A/S 보증'],
    estimatedPrice: '용량별(15L~100L+) 및 현장 배관 맞춤 투명 안내'
  }
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: '신속 문의 접수 및 간편 상담',
    description: '전화상담 클릭 또는 온라인 문의 폼을 통해 문제를 말씀 주시면 베테랑 마스터가 10분 이내에 답변과 최적의 대안을 브리핑합니다.'
  },
  {
    step: '02',
    title: '첨단 장비 맞춤 사전 세팅 및 현장 신속 출동',
    description: '접수 즉시 각 권역별 기사가 고화질 내시경, 전동 샤프트, 석션기를 챙겨 약속 시간에 안전하게 현장으로 신속 배정/방문합니다.'
  },
  {
    step: '03',
    title: '배관 내시경 정밀 검사 & 상세 견적 안내',
    description: '도착과 동시에 막힘 혹은 누수의 포인트를 눈으로 직접 보실 수 있게 내시경 화면을 띄워 설명드리며, 명확한 정찰제 견적을 투명하게 고지합니다.'
  },
  {
    step: '04',
    title: '원천 기술 기공 작업 진행 & 마감 소독',
    description: '고객님의 승인 이후 작업에 착수하며, 배수 검사 및 막힘 해결 후 안심 살균 탈취 세정과 세정 방역을 싹 진행합니다.'
  },
  {
    step: '05',
    title: '철저한 보증 사후 기술 책임제 (무상 A/S)',
    description: '모든 설비 완료 건은 당일 작업 상황 기록을 남겨 추후 동일 문제 발생 시 철저한 자체 하자 보수 무상 책임을 집니다.'
  }
];

export const SERVICE_AREAS = [
  {
    region: '서울',
    detail: '강서구·양천구·영등포구·동작구·구로구·금천구·마포구·은평구 등 서울 서남·서부권 집중 출동'
  },
  {
    region: '인천',
    detail: '계양구(계산동·작전동·효성동·박촌동 등)·서구·부평구·남동구·미추홀구 등 인천 주요권'
  },
  {
    region: '김포',
    detail: '고촌읍·풍무동·사우동·걸포동·장기동·운양동·구래동 등 김포 주요권'
  },
  {
    region: '부천',
    detail: '중동·상동·송내동·역곡동·원종동·고강동 등 부천 전역 주요권'
  },
  {
    region: '경기 인접권',
    detail: '고양·일산·광명·안양 등 경기 인접 수도권 출동 가능'
  }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'gyeyang_interior_bathroom',
    title: '인천 계양구 계산동·작전동 인테리어 후 욕실 배관 막힘 해결',
    location: '인천광역시 계양구 계산동·작전동',
    tags: ['인천 계양구', '인테리어 후 배관 막힘', '이물질 인양', '배관 내시경'],
    summary:
      '인테리어 마감 직후 욕실 바닥 배수구 물이 내려가지 않고 역류하던 현장입니다. 배관 내시경으로 원인을 확인한 뒤 리지드 플렉스 샤프트와 인양 작업으로 배관을 뜯지 않고 이물질만 제거해 통수를 완료했습니다.',
    problem:
      '욕실 타일·위생기기 교체 공사가 끝난 뒤 바닥 배수구의 배수 속도가 급격히 느려지고, 샤워를 하면 물이 발목까지 차오르는 상태였습니다. 인테리어 자재 부스러기가 배수 횡주관에 걸려 통수 단면을 막고 있었습니다.',
    solution:
      '바닥 배수구로 배관 내시경을 투입해 막힘 위치와 이물질 상태를 먼저 확인했습니다. 이어 리지드 플렉스 샤프트(RIDGID FlexShaft)로 관 내벽을 스케일링하고, 떨어져 나온 플라스틱 부속 파편·시멘트 잔여물·보양재 조각을 인양해 전량 수거했습니다. 배관 탈거나 바닥 타공 없이 진행했으며, 마지막에는 만수위 통수 테스트와 내시경 재촬영으로 배수 상태를 확인했습니다.',
    highlights: [
      '배관 탈거·바닥 타공 없는 무손상 작업',
      '플라스틱 부속 파편·시멘트 잔여물 전량 인양',
      '작업 전후 배관 내시경 촬영으로 결과 확인',
      '만수위 통수 테스트 통과 후 마감',
    ],
    details: [
      { label: '접수 증상', value: '인테리어 완료 후 욕실 바닥 배수 역류·배수 지연' },
      { label: '확인된 원인', value: '인테리어 자재 부스러기(플라스틱 파편·시멘트 잔여물)로 관로 정체' },
      { label: '투입 장비', value: '배관 내시경, RIDGID FlexShaft 플렉스 샤프트, 이물질 인양구' },
      { label: '작업 결과', value: '무탈거 이물질 제거 후 통수 정상, 배관 손상 없음' },
    ],
    steps: [
      {
        step: '01',
        title: '배관 내시경 정밀 진단',
        description:
          '바닥 배수구로 내시경 카메라를 투입해 관로 내부를 직접 확인했습니다. 인테리어 자재 부스러기가 관경을 막고 있는 상태였습니다.',
        imageSrc: '/cases/gyeyang-01/step1.jpg',
        imageAlt: '인천 계양구 욕실 배수구 배관 내시경 진단 화면 - 인테리어 자재 부스러기로 막힌 관로',
      },
      {
        step: '02',
        title: '리지드 플렉스 샤프트 시공',
        description:
          'RIDGID FlexShaft 장비로 관 내벽 스케일링을 진행했습니다. 고무 헤드가 회전하며 굳어붙은 이물질을 배관 손상 없이 분리합니다.',
        imageSrc: '/cases/gyeyang-01/step2.jpg',
        imageAlt: '리지드 플렉스 샤프트 RIDGID FlexShaft 장비로 욕실 바닥 배수관 스케일링 시공',
      },
      {
        step: '03',
        title: '이물질 인양 및 수거',
        description:
          '끌어낸 플라스틱 부속 파편과 시멘트 잔여물, 보양재 조각을 전량 수거했습니다. 배수구 트랩 안쪽까지 확인하며 남은 잔여물을 제거했습니다.',
        imageSrc: '/cases/gyeyang-01/step3.jpg',
        imageAlt: '인테리어 후 배관에서 인양한 플라스틱 파편과 시멘트 잔여물 수거 현장',
      },
      {
        step: '04',
        title: '통수 테스트·내시경 재확인',
        description:
          '만수위 통수 테스트 후 내시경으로 관로를 다시 촬영해 물이 걸림 없이 흐르는 것을 확인했습니다. 시공 후 배관 탈거나 추가 타공은 없었습니다.',
        imageSrc: '/cases/gyeyang-01/step4.jpg',
        imageAlt: '이물질 제거 후 통수 완료된 배관 내부를 내시경으로 재확인하는 화면',
      },
    ],
  },
  {
    id: 'gimpo-01',
    title: '경기도 김포시 풍무동·사우동 오수 맨홀 유지방 슬러지·뿌리 막힘 해결',
    location: '경기도 김포시 풍무동·사우동',
    tags: ['김포시 풍무동·사우동', '오수 배관 막힘', '유지방 슬러지', '뿌리·이물질 제거', 'RIDGID FlexShaft'],
    summary:
      '외부 오수 맨홀과 하수 배관이 유지방 기름 슬러지와 식물 뿌리·이물질로 막혀 물이 고인 채 빠지지 않던 현장입니다. RIDGID FlexShaft K9-102+로 관 내벽을 스케일링하고 이물질을 인양해 배관을 굴착하지 않고 통수를 회복했습니다.',
    problem:
      '외부 오수 맨홀 안쪽 하수 배관이 유지방 기름 슬러지와 식물 뿌리·이물질로 막혀 물이 고인 채 내려가지 않았습니다. 맨홀을 열어 보니 배관 구경을 기름 슬러지 덩어리가 덮고 있어 배수 흐름이 거의 없는 상태였습니다.',
    solution:
      '맨홀을 열고 배관 내시경으로 막힘 위치와 원인을 확인한 뒤, 리지드 플렉스 샤프트(RIDGID FlexShaft K9-102+)를 하수 배관으로 투입해 관 내벽에 굳어붙은 유지방 슬러지를 스케일링했습니다. 이어 배관을 막고 있던 식물 뿌리와 머리카락·이물질 덩어리를 인양해 전량 수거하고, 맨홀 안쪽 배관 구경과 통수 상태를 다시 확인했습니다. 배관을 뜯거나 땅을 파지 않고 맨홀 작업만으로 마무리했습니다.',
    highlights: [
      '배관 굴착·교체 없는 맨홀 작업만으로 해결',
      '유지방 기름 슬러지 스케일링 + 뿌리·이물질 전량 인양',
      'RIDGID FlexShaft K9-102+ 플렉스 샤프트 투입',
      '작업 전후 맨홀 내부 배관 상태를 사진으로 확인',
    ],
    details: [
      { label: '접수 증상', value: '외부 오수 맨홀 물 고임, 하수 배수 지연' },
      { label: '확인된 원인', value: '유지방 기름 슬러지와 식물 뿌리·이물질로 하수 배관 정체' },
      { label: '투입 장비', value: 'RIDGID FlexShaft K9-102+ 플렉스 샤프트, 배관 내시경, 이물질 인양구' },
      { label: '작업 결과', value: '맨홀·하수 배관 통수 회복, 굴착 없이 마무리' },
    ],
    steps: [
      {
        step: '01',
        title: '막힘 전 배관 상태 확인',
        description:
          '맨홀을 열어 하수 배관 안쪽을 확인했습니다. 배관 구경을 유지방 기름 슬러지가 덮고 물이 고인 상태였습니다.',
        imageSrc: '/cases/gimpo-01/step1.jpg',
        imageAlt: '경기도 김포시 풍무동·사우동 오수 맨홀 하수 배관에 고인 오수와 유지방 슬러지 상태',
      },
      {
        step: '02',
        title: '플렉스 샤프트 투입·슬러지 스케일링',
        description:
          'RIDGID FlexShaft K9-102+ 플렉스 샤프트 케이블을 맨홀 배관 안으로 투입해, 관 내벽에 굳어붙은 유지방 슬러지를 회전 스케일링으로 분리했습니다.',
        imageSrc: '/cases/gimpo-01/step2.jpg',
        imageAlt: 'RIDGID FlexShaft 플렉스 샤프트 케이블이 투입된 김포시 풍무동·사우동 오수 맨홀 배관과 유지방 기름 슬러지',
      },
      {
        step: '03',
        title: '뿌리·이물질 인양 수거',
        description:
          '배관을 막고 있던 식물 뿌리와 머리카락·이물질 덩어리를 끌어내 전량 수거했습니다.',
        imageSrc: '/cases/gimpo-01/step3.jpg',
        imageAlt: '김포시 풍무동·사우동 오수 배관에서 인양한 식물 뿌리와 머리카락·이물질 덩어리',
      },
      {
        step: '04',
        title: '통수 회복 확인',
        description:
          '이물질이 제거된 뒤 맨홀 안쪽 배관 구경이 그대로 드러나고 물이 고이지 않고 흐르는 것을 확인했습니다. 배관 굴착이나 교체 없이 마무리했습니다.',
        imageSrc: '/cases/gimpo-01/step4.jpg',
        imageAlt: '유지방 슬러지와 이물질 제거 후 통수가 회복된 김포시 풍무동·사우동 오수 맨홀 내부 배관',
      },
    ],
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq_1',
    question: '막힌 하수구 뚫기 비용은 어떻게 산정되나요?',
    answer: '관통사들은 원인 파악 단계부터 현장에서 명확하고 정직하게 가격을 먼저 안내해 드리며, 어떠한 사전 동의 없는 무단 추가 요금을 요구하지 않습니다. 단순 변기나 싱크대 단순 막힘은 저렴하며, 바닥 아래 횡주 배수관까지 오랜 유지방 덩어리 기름때가 가득하여 플렉스 샤프트나 고압 세척이 필수가 되는 헤비 작업 시에는 장비 가동과 거리 진단에 따라 가격표에 규정된 정찰 요금을 제시합니다.'
  },
  {
    id: 'faq_2',
    question: '문의하면 현장까지 몇 시간 정도 걸리나요?',
    answer: '서울·인천·김포·부천 주요권과 경기 인접 수도권에 협력 직영 엔지니어 마스터가 대기하고 있어, 접수 완료 시 보통 평균 30분에서 최대 1시간 내외로 신속 출동이 가능합니다. 주말, 공휴일, 야간 심야 긴급 출동 케어도 연중무휴로 상시 운용되고 있으니 안심하고 연락해 주세요!'
  },
  {
    id: 'faq_3',
    question: '작업 후 다시 막히면 무상 보증이나 사후 A/S 처리가 되나요?',
    answer: '그럼요. 관통사들의 최고 강점은 철저한 품질 보증입니다! 저희가 뚫어드린 동일 부위에서 작업 후 수 일 이내에 작업 과실 혹은 이물질 미제거로 인해 다시 막힘 현상이 일어난다면 100% 무상으로 다시 재출동하여 꼼꼼한 환기 스케일링을 약속해 드립니다.'
  },
  {
    id: 'faq_4',
    question: '배관을 뜯지 않고 해결할 수도 있나요?',
    answer: '네, 저희는 배관 탈거나 손상(타공) 없이 최신 첨단 석션 흡입 공법과 초슬림 고강도 텅스텐 플렉스 샤프트를 활용하는 "무손상 크랙리스 공법"을 최우선으로 투입합니다. 따라서 불필요한 인테리어 손실이나 높은 토목 해체 비용을 줄일 수 있어 비용을 크게 아끼실 수 있습니다.'
  },
  {
    id: 'faq_5',
    question: '누수 탐지 및 공사 비용을 일상생활배상책임보험으로 처리할 수 있나요?',
    answer: '네, 가능합니다! 아랫집 천장 물샘 피해 복구 비용 및 우리 집 누수 원인 수리 비용에 대해 가입하신 실손보험이나 화재보험의 일상생활배상책임 특약 적용이 가능합니다. 관통사들은 보험사 제출에 필요한 정밀 기술 소견서, 누수 탐지 사진, 공사 전후 입증 자료 및 상세 견적서를 빠짐없이 지원해 드려 고객님의 경제적 부담을 대폭 덜어드립니다.'
  },
  {
    id: 'faq_6',
    question: '전기온수기 교체 시 기존 고장 난 온수기 수거도 해주시나요?',
    answer: '네, 관통사들에서는 신규 전기온수기 설치 및 노후 온수기 교체 시 기존의 무겁고 부식된 폐온수기를 현장에서 안전하게 무상 철거 및 수거해 드립니다. 또한 감압 밸브(감압변)와 안전 밸브를 표준 안전 규격에 맞추어 시공하여 제품 수명과 안전성을 극대화합니다.'
  }
];
