import Image from "next/image"
import { images } from "@/lib/images"

export function CtaSection() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="absolute inset-0">
        <Image
          src={images.finishedWork}
          alt=""
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-foreground/60" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 text-center">
        <h2 className="font-serif text-3xl font-bold text-primary-foreground md:text-5xl text-balance">
          지금 JK와 함께
          <br />
          뜨개질을 시작하세요
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-primary-foreground/80">
          첫 주문 시 10% 할인 쿠폰을 드립니다.
          뉴스레터를 구독하고 새로운 클래스와 상품 소식을 가장 먼저 만나보세요.
        </p>

        <div className="mx-auto mt-10 flex max-w-md flex-col gap-3 sm:flex-row">
          <input
            type="email"
            placeholder="이메일 주소를 입력하세요"
            className="flex-1 rounded-full border-0 bg-primary-foreground/10 px-6 py-3.5 text-sm text-primary-foreground placeholder:text-primary-foreground/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-primary-foreground/30"
          />
          <button className="rounded-full bg-primary px-8 py-3.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90">
            구독하기
          </button>
        </div>
      </div>
    </section>
  )
}
