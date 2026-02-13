import Image from "next/image"
import { ArrowDown } from "lucide-react"
import { images } from "@/lib/images"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={images.heroKnitting}
          alt="JK 뜨개 공방 메인 이미지"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-foreground/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 py-32 md:py-40">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-primary-foreground/80">
            Handmade with Love
          </p>
          <h1 className="font-serif text-4xl font-bold leading-tight text-primary-foreground md:text-6xl lg:text-7xl text-balance">
            손끝에서 피어나는
            <br />
            따뜻함, JK의 뜨개방
        
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-primary-foreground/90 md:text-xl">
            오프라인 공방의 정성과 따뜻함을 그대로 담아,
            이제 온라인에서 만나보세요.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#services"
              className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-3.5 text-base font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              서비스 둘러보기
            </a>
            <a
              href="#about"
              className="inline-flex items-center justify-center rounded-full border-2 border-primary-foreground/30 px-8 py-3.5 text-base font-medium text-primary-foreground transition-colors hover:bg-primary-foreground/10"
            >
              우리 이야기
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 animate-bounce">
        <a href="#about" aria-label="아래로 스크롤">
          <ArrowDown className="h-6 w-6 text-primary-foreground/70" />
        </a>
      </div>
    </section>
  )
}
