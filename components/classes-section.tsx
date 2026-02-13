"use client"

import { useState } from "react"
import { Clock, Users, Star } from "lucide-react"

const classes = [
  {
    category: "초급",
    title: "코바늘 기초반",
    description: "뜨개질이 처음이신 분을 위한 기초 과정. 사슬뜨기부터 시작하여 간단한 소품까지 완성합니다.",
    duration: "4주 과정",
    capacity: "최대 15명",
    rating: "4.9",
    price: "89,000",
  },
  {
    category: "초급",
    title: "대바늘 입문반",
    description: "대바늘 뜨개질의 기본 기법을 배우고, 첫 머플러를 완성하는 과정입니다.",
    duration: "4주 과정",
    capacity: "최대 15명",
    rating: "4.8",
    price: "89,000",
  },
  {
    category: "중급",
    title: "아미구루미 캐릭터반",
    description: "귀여운 동물 인형부터 캐릭터까지, 코바늘로 입체 작품을 만드는 과정입니다.",
    duration: "6주 과정",
    capacity: "최대 12명",
    rating: "4.9",
    price: "139,000",
  },
  {
    category: "중급",
    title: "니트웨어 제작반",
    description: "나만의 스웨터, 조끼를 직접 만들어보는 중급 과정. 패턴 읽기와 사이즈 조절법을 배웁니다.",
    duration: "8주 과정",
    capacity: "최대 10명",
    rating: "4.7",
    price: "189,000",
  },
  {
    category: "고급",
    title: "패턴 디자인 마스터반",
    description: "나만의 오리지널 패턴을 디자인하고 판매하는 방법까지 배우는 전문가 과정입니다.",
    duration: "10주 과정",
    capacity: "최대 8명",
    rating: "5.0",
    price: "259,000",
  },
  {
    category: "특별",
    title: "원데이 클래스 - 계절 소품",
    description: "계절에 맞는 소품을 하루 만에 완성하는 특별 클래스. 매달 새로운 주제로 진행됩니다.",
    duration: "1일 (3시간)",
    capacity: "최대 20명",
    rating: "4.8",
    price: "49,000",
  },
]

const categories = ["전체", "초급", "중급", "고급", "특별"]

export function ClassesSection() {
  const [activeCategory, setActiveCategory] = useState("전체")

  const filteredClasses =
    activeCategory === "전체"
      ? classes
      : classes.filter((c) => c.category === activeCategory)

  return (
    <section id="classes" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.15em] text-primary">
            Online Classes
          </p>
          <h2 className="font-serif text-3xl font-bold text-foreground md:text-5xl text-balance">
            온라인 클래스
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            수준별 맞춤 커리큘럼으로 뜨개질의 즐거움을 배워보세요
          </p>
        </div>

        {/* Category Filter */}
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-primary/10"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Class Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredClasses.map((cls) => (
            <div
              key={cls.title}
              className="group rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:shadow-md md:p-8"
            >
              <span className="mb-4 inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                {cls.category}
              </span>
              <h3 className="font-serif text-xl font-bold text-card-foreground">
                {cls.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {cls.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-4 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {cls.duration}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Users className="h-3.5 w-3.5" />
                  {cls.capacity}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Star className="h-3.5 w-3.5 text-primary" />
                  {cls.rating}
                </span>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-border pt-6">
                <p className="text-lg font-bold text-foreground">
                  {"\u20A9"}{cls.price}
                </p>
                <button className="rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90">
                  수강 신청
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
