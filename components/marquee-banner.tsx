"use client"

const items = [
  "뜨개 키트",
  "온라인 클래스",
  "프리미엄 실",
  "원데이 클래스",
  "맞춤 주문 제작",
  "뜨개 패턴",
  "초급 클래스",
  "중급 클래스",
  "고급 클래스",
]

export function MarqueeBanner() {
  return (
    <div className="overflow-hidden bg-primary py-3">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...items, ...items, ...items].map((item, i) => (
          <span key={i} className="mx-6 text-sm font-medium text-primary-foreground">
            {item}
            <span className="ml-6 text-primary-foreground/50">{"////"}</span>
          </span>
        ))}
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.333%);
          }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
      `}</style>
    </div>
  )
}
