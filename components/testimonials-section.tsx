"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"

const testimonials = [
  {
    name: "어혜민",
    role: "코바늘 기초반 수강생",
    text: "처음 뜨개질을 배웠는데, 선생님이 정말 꼼꼼하게 가르쳐주셔서 금방 따라할 수 있었어요. 온라인이라 걱정했는데 오프라인 못지않게 좋았습니다.",
  },
  {
    name: "남건우",
    role: "아미구루미 캐릭터반 수강생",
    text: "키트 구성이 너무 알차고 실 퀄리티가 정말 좋아요. 완성작을 보면서 뿌듯함을 느꼈습니다. 다음 시즌 클래스도 기다려져요!",
  },
  {
    name: "정지혜",
    role: "니트웨어 제작반 수강생",
    text: "직접 만든 스웨터를 입고 외출할 때마다 기분이 좋아요. 패턴 읽는 법을 배우니까 이제 혼자서도 작품을 만들 수 있게 되었어요.",
  },
  {
    name: "안소미",
    role: "원데이 클래스 수강생",
    text: "바쁜 직장인에게 딱 맞는 원데이 클래스! 3시간 만에 예쁜 소품을 완성할 수 있어서 매달 참여하고 있어요.",
  },
]

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0)

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length)
  const prev = () =>
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)

  return (
    <section id="testimonials" className="bg-card py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.15em] text-primary">
            Testimonials
          </p>
          <h2 className="font-serif text-3xl font-bold text-foreground md:text-5xl text-balance">
            수강생 후기
          </h2>
        </div>

        {/* Testimonial Carousel */}
        <div className="mx-auto max-w-3xl text-center">
          <Quote className="mx-auto mb-8 h-10 w-10 text-primary/30" />
          <blockquote className="min-h-[120px]">
            <p className="text-lg leading-relaxed text-foreground md:text-2xl md:leading-relaxed">
              {`"${testimonials[current].text}"`}
            </p>
          </blockquote>
          <div className="mt-8">
            <p className="font-serif text-lg font-bold text-foreground">
              {testimonials[current].name}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {testimonials[current].role}
            </p>
          </div>

          {/* Navigation */}
          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              onClick={prev}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-secondary"
              aria-label="이전 후기"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === current
                      ? "w-8 bg-primary"
                      : "w-2 bg-border hover:bg-primary/30"
                  }`}
                  aria-label={`후기 ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-secondary"
              aria-label="다음 후기"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
