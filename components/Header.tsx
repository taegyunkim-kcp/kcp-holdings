"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

type NavLink = { label: string; href: string };
type NavGroup = { label: string; href: string; children: NavLink[] };
type NavItem = NavLink | NavGroup;

// 하위 페이지에서도 동작하도록 홈 앵커는 "/#..." 형태로 둔다.
const navItems: NavItem[] = [
  { label: "회사 소개", href: "/#about" },
  { label: "사업영역", href: "/#business" },
  {
    label: "서비스",
    href: "/services/ai-datacenter",
    children: [
      { label: "AI 데이터센터 구축 컨설팅", href: "/services/ai-datacenter" },
      { label: "사업기획 · 전력계통", href: "/services/ai-datacenter/planning-power" },
      { label: "기술실사(TDD)", href: "/services/ai-datacenter/tdd" },
      { label: "운영준비", href: "/services/ai-datacenter/operational-readiness" },
    ],
  },
  {
    label: "솔루션",
    href: "/solutions/ai-wep",
    children: [
      { label: "AI-WEP", href: "/solutions/ai-wep" },
      { label: "SmartVault", href: "/solutions/smartvault" },
    ],
  },
  { label: "인사이트", href: "/insights" },
  { label: "그룹사", href: "/#group" },
  { label: "협력사", href: "/#partners" },
];

const contact: NavLink = { label: "문의하기", href: "/#contact" };

function isGroup(item: NavItem): item is NavGroup {
  return "children" in item;
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  function closeMenu() {
    setMenuOpen(false);
    setOpenGroup(null);
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/60 bg-bg/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <Link href="/" aria-label="KCP Holdings 홈" className="flex items-center" onClick={closeMenu}>
          <Image
            src="/logo-header-dark.png"
            alt="KCP Holdings"
            width={1428}
            height={272}
            priority
            className="h-9 md:h-10 w-auto"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-7 text-sm text-muted">
          {navItems.map((item) =>
            isGroup(item) ? (
              <div key={item.label} className="group relative">
                <Link href={item.href} className="hover:text-text transition-colors">
                  {item.label}
                </Link>
                <div className="invisible absolute left-0 top-full pt-3 opacity-0 transition-all group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <div className="w-56 rounded-md border border-border bg-panel p-1.5 shadow-xl">
                    {item.children.map((c) => (
                      <Link
                        key={c.href}
                        href={c.href}
                        className="block rounded px-3 py-2 text-sm text-muted transition-colors hover:bg-panel2 hover:text-text"
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link key={item.label} href={item.href} className="hover:text-text transition-colors">
                {item.label}
              </Link>
            )
          )}
          <Link
            href={contact.href}
            className="rounded-md bg-accent px-4 py-2 text-text hover:bg-accent/90 transition-colors"
          >
            {contact.label}
          </Link>
        </nav>

        <button
          type="button"
          aria-label={menuOpen ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
          className="flex h-9 w-9 items-center justify-center rounded-md border border-border text-muted transition-colors hover:text-text lg:hidden"
        >
          {menuOpen ? (
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M2 2l14 14M16 2L2 16" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M2 4.5h14M2 9h14M2 13.5h14" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>

      {menuOpen && (
        <nav className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-border/60 bg-bg/95 px-6 py-4 backdrop-blur lg:hidden">
          <div className="flex flex-col gap-1 text-sm">
            {navItems.map((item) =>
              isGroup(item) ? (
                <div key={item.label}>
                  <button
                    type="button"
                    onClick={() => setOpenGroup((g) => (g === item.label ? null : item.label))}
                    aria-expanded={openGroup === item.label}
                    className="flex w-full items-center justify-between rounded px-2 py-2.5 text-muted transition-colors hover:bg-panel2 hover:text-text"
                  >
                    {item.label}
                    <span className={`transition-transform ${openGroup === item.label ? "rotate-180" : ""}`}>⌄</span>
                  </button>
                  {openGroup === item.label && (
                    <div className="ml-2 mt-1 flex flex-col gap-1 border-l border-border pl-3">
                      {item.children.map((c) => (
                        <Link
                          key={c.href}
                          href={c.href}
                          onClick={closeMenu}
                          className="rounded px-2 py-2 text-muted transition-colors hover:text-text"
                        >
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={closeMenu}
                  className="rounded px-2 py-2.5 text-muted transition-colors hover:bg-panel2 hover:text-text"
                >
                  {item.label}
                </Link>
              )
            )}
            <Link
              href={contact.href}
              onClick={closeMenu}
              className="mt-2 rounded-md bg-accent px-4 py-2.5 text-center text-text transition-colors hover:bg-accent/90"
            >
              {contact.label}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
