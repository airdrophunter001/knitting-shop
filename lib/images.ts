/**
 * 이미지 URL (Unsplash - 뜨개/실/공방 관련).
 * 나중에 실제 사진으로 교체하려면 public/images/ 에 파일을 넣고
 * 아래 값을 "/images/파일명.jpg" 형태로 바꾸면 됩니다.
 */
const U = "https://images.unsplash.com"

export const images = {
  // 히어로: 뜨개질하는 장면 (Tanaphong Toochinda)
  heroKnitting: `${U}/photo-1632649027900-389e810204e6?w=1600&q=80`,
  // 공방/작업: 다채로운 원단·실 (Paul Hanaoka)
  workshopSpace: `${U}/photo-1550376026-7375b92bb318?w=1200&q=80`,
  // 완성 작품: 갈색 뜨개 (rocknwool)
  finishedWork: `${U}/photo-1557303696-f0a415dc1b3e?w=1600&q=80`,
  // 수업: 베이지 옷 뜨개질하는 사람 (Rebecca Grant)
  classBeginner: `${U}/photo-1541944743827-e04aa6427c33?w=1200&q=80`,
  // 프리미엄 실: 흰/회/검정 실 (Kelly Sikkema)
  productYarn: `${U}/photo-1513890333407-6f85205e8ef2?w=1200&q=80`,
  // DIY 키트: 흰색 털실 플랫레이 (Tara Evans)
  knitKit: `${U}/photo-1530396333989-24c5b8f805dd?w=1200&q=80`,
} as const
