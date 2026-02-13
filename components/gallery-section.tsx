import Image from "next/image"
import { images } from "@/lib/images"

const galleryImages = [
  { src: "/ants.png", alt: "JK 작품" },
  { src: images.classBeginner, alt: "뜨개질 수업 장면" },
  { src: images.productYarn, alt: "프리미엄 실 컬렉션" },
  { src: images.finishedWork, alt: "완성된 뜨개 작품" },
  { src: images.workshopSpace, alt: "공방 내부 모습" },
  { src: images.knitKit, alt: "DIY 뜨개 키트" },
]

export function GallerySection() {
  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.15em] text-primary">
            Gallery
          </p>
          <h2 className="font-serif text-3xl font-bold text-foreground md:text-5xl text-balance">
            JK의 작품들
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            손끝에서 탄생한 따뜻한 작품들을 만나보세요
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
          {galleryImages.map((img, i) => (
            <div
              key={i}
              className={`group relative overflow-hidden rounded-2xl ${
                i === 0 || i === 5 ? "row-span-2 aspect-[3/4]" : "aspect-square"
              }`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-foreground/0 transition-colors group-hover:bg-foreground/20" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
