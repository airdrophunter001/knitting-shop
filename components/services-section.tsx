import Image from "next/image"
import { Package, Monitor, Scissors } from "lucide-react"
import { images } from "@/lib/images"

const services = [
  {
    icon: Package,
    title: "DIY 뜨개 키트",
    description:
      "초보자도 쉽게 따라 할 수 있는 올인원 뜨개 키트. 프리미엄 실, 도구, 상세 설명서가 모두 포함되어 있습니다.",
    image: images.knitKit,
    imageAlt: "DIY 뜨개 키트 상품",
  },
  {
    icon: Monitor,
    title: "온라인 클래스",
    description:
      "실시간 & 녹화 강의로 원하는 시간에, 원하는 장소에서 배울 수 있습니다. 1:1 피드백도 제공됩니다.",
    image: images.classBeginner,
    imageAlt: "뜨개 온라인 클래스 수업 장면",
  },
  {
    icon: Scissors,
    title: "프리미엄 실 & 도구",
    description:
      "엄선된 고품질 실과 뜨개 도구를 온라인 샵에서 만나보세요. 소량 한정 생산으로 특별함을 더합니다.",
    image: images.productYarn,
    imageAlt: "프리미엄 뜨개 실 상품",
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="bg-card py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.15em] text-primary">
            Our Services
          </p>
          <h2 className="font-serif text-3xl font-bold text-foreground md:text-5xl text-balance">
            온라인으로 만나는 공방의 따뜻함
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            오프라인에서 사랑받던 서비스들을 온라인에서도 그대로 경험하세요
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid gap-8 md:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group overflow-hidden rounded-2xl border border-border bg-background transition-shadow hover:shadow-lg"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6 md:p-8">
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <service.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-bold text-foreground">
                  {service.title}
                </h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
