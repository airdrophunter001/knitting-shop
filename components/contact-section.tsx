"use client"

import { Mail, MessageCircle, Instagram } from "lucide-react"

const INQUIRY_LABELS: Record<string, string> = {
  class: "클래스 문의",
  product: "상품 문의",
  custom: "맞춤 주문",
  collab: "협업 제안",
  other: "기타",
}

const CONTACT_EMAIL = "ahsg990@gmail.com"

export function ContactSection() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const formData = new FormData(form)
    const name = (formData.get("name") as string) || ""
    const email = (formData.get("email") as string) || ""
    const subjectValue = (formData.get("subject") as string) || ""
    const message = (formData.get("message") as string) || ""

    const subjectLabel = INQUIRY_LABELS[subjectValue] || subjectValue || "문의"
    const subject = `[JK 문의] ${subjectLabel}${name ? ` - ${name}` : ""}`
    const body = [
      "── 아래 내용은 홈페이지 문의하기에서 보내진 내용입니다 ──",
      "",
      "이름: " + name,
      "이메일: " + email,
      "문의 유형: " + subjectLabel,
      "",
      "메시지:",
      message,
    ].join("\n")

    const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    window.location.href = mailtoUrl
  }

  return (
    <section id="contact" className="bg-card py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-16 md:grid-cols-2">
          {/* Left: Contact Info */}
          <div>
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.15em] text-primary">
              Contact
            </p>
            <h2 className="font-serif text-3xl font-bold text-foreground md:text-5xl text-balance">
              무엇이든
              <br />
              물어보세요
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">
              궁금한 점이 있으시면 언제든 연락주세요.
              맞춤 상담, 단체 클래스 문의, 협업 제안 등 모든 문의를 환영합니다.
            </p>

            <div className="mt-10 flex flex-col gap-6">
              <a
                href="mailto:ahsg990@gmail.com"
                className="flex items-center gap-4 text-foreground transition-colors hover:text-primary"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">이메일</p>
                  <p className="font-medium">ahsg990@gmail.com</p>
                </div>
              </a>
              <a
                href="#"
                className="flex items-center gap-4 text-foreground transition-colors hover:text-primary"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <MessageCircle className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">카카오톡</p>
                  <p className="font-medium">@JK</p>
                </div>
              </a>
              <a
                href="https://www.naver.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 text-foreground transition-colors hover:text-primary"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Instagram className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">인스타그램</p>
                  <p className="font-medium">@ahsg990</p>
                </div>
              </a>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="rounded-2xl border border-border bg-background p-8 md:p-10">
            <h3 className="font-serif text-xl font-bold text-foreground">
              문의하기
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              아래 양식을 작성해 주시면 빠르게 답변드리겠습니다
            </p>

            <form
              className="mt-8 flex flex-col gap-5"
              onSubmit={handleSubmit}
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-foreground">
                    이름
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="홍길동"
                    className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-foreground">
                    이메일
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="email@example.com"
                    className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="mb-1.5 block text-sm font-medium text-foreground">
                  문의 유형
                </label>
                <select
                  id="subject"
                  name="subject"
                  className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="">선택해주세요</option>
                  <option value="class">클래스 문의</option>
                  <option value="product">상품 문의</option>
                  <option value="custom">맞춤 주문</option>
                  <option value="collab">협업 제안</option>
                  <option value="other">기타</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-foreground">
                  메시지
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="문의 내용을 입력해주세요"
                  className="w-full resize-none rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
              <button
                type="submit"
                className="mt-2 w-full rounded-full bg-primary py-3.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                보내기
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
