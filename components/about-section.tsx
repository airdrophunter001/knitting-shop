import Image from "next/image"
import { images } from "@/lib/images"

export function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="mb-16 max-w-2xl">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.15em] text-primary">
            About
          </p>
          <h2 className="font-serif text-3xl font-bold leading-tight text-foreground md:text-5xl text-balance">
            나에 대한 소개
          </h2>
        </div>

        <div className="grid gap-12 md:grid-cols-2 md:gap-16 items-center">
          {/* Image */}
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
            <Image
              src={images.workshopSpace}
              alt="JK 공방 내부 모습"
              fill
              className="object-cover"
            />
          </div>

          {/* Text Content - 나에 대한 소개 */}
          <div className="flex flex-col justify-center">
            <p className="text-lg leading-relaxed text-foreground md:text-xl">
              안녕하세요, JK입니다.
            </p>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              저는 오프라인 공방에서 수백 명의 수강생과 함께 뜨개질을 나누며
              10년 넘게 이 일을 해왔습니다. 한 코 한 코 정성스럽게 쌓아온 경험과
              노하우를 이제 온라인에서도 전하고 싶어 JK의 뜨개방을 시작했습니다.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              프리미엄 실, DIY 키트, 온라인 클래스까지—초보자부터 숙련자까지
              누구나 즐길 수 있는 공간을 만들고 있습니다. 궁금한 점이 있으시면
              언제든 연락 주세요.
            </p>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-border pt-10">
              <div>
                <p className="font-serif text-3xl font-bold text-primary md:text-4xl">10+</p>
                <p className="mt-1 text-sm text-muted-foreground">년의 경험</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-bold text-primary md:text-4xl">500+</p>
                <p className="mt-1 text-sm text-muted-foreground">수강생</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-bold text-primary md:text-4xl">50+</p>
                <p className="mt-1 text-sm text-muted-foreground">오리지널 패턴</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
