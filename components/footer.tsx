"use client"

import { useState } from "react"
import { Instagram, MessageCircle, Youtube } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

const footerLinks = {
  서비스: [
    { label: "온라인 클래스", href: "#classes" },
    { label: "DIY 키트", href: "#services" },
    { label: "프리미엄 실", href: "#services" },
    { label: "패턴 다운로드", href: "#" },
  ],
  고객지원: [
    { label: "자주 묻는 질문", href: "#" },
    { label: "배송 안내", href: "#" },
    { label: "교환/반품", href: "#" },
    { label: "1:1 문의", href: "#contact" },
  ],
  회사정보: [
    { label: "JK 소개", href: "#about" },
    { label: "이용약관", href: "#" },
    { label: "개인정보처리방침", href: "#" },
    { label: "사업자 정보", href: "#" },
  ],
}

export function Footer() {
  const [termsOpen, setTermsOpen] = useState(false)

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-5">
          {/* Brand */}
          <div className="md:col-span-2">
            <a href="#" className="font-serif text-2xl font-bold text-foreground">
              JK
            </a>
            <p className="mt-4 max-w-xs leading-relaxed text-muted-foreground">
              손목에서 피어나는 차가움.
              10일 경력의 뜨개 공방이 온라인에 런칭합니다.
            </p>
            <div className="mt-6 flex gap-4">
              <a
                href="https://www.naver.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-secondary-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                aria-label="인스타그램"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-secondary-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                aria-label="카카오톡 채널"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-secondary-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                aria-label="유튜브"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
                {category}
              </h3>
              <ul className="mt-4 flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link.label}>
                    {link.label === "이용약관" ? (
                      <button
                        type="button"
                        onClick={() => setTermsOpen(true)}
                        className="text-sm text-muted-foreground transition-colors hover:text-primary"
                      >
                        {link.label}
                      </button>
                    ) : (
                      <a
                        href={link.href}
                        className="text-sm text-muted-foreground transition-colors hover:text-primary"
                      >
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 border-t border-border pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            {'\u00A9'} 2026 JK. All rights reserved.
          </p>
        </div>
      </div>

      {/* 이용약관 팝업 */}
      <Dialog open={termsOpen} onOpenChange={setTermsOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>이용약관</DialogTitle>
          </DialogHeader>
          <p className="text-foreground">이 홈페이지는 무료입니다.</p>
        </DialogContent>
      </Dialog>
    </footer>
  )
}
