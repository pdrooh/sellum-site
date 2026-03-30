'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useEffect, useState } from 'react'
import { useNavSectionActive } from '@/hooks/useNavSectionActive'
import { useScrollProgress } from '@/hooks/useScrollProgress'

const dashboardUrl = process.env.NEXT_PUBLIC_DASHBOARD_URL ?? '#'

const navLinks = [
  { href: '#built-for', label: 'Plataforma' },
  { href: '#beneficios', label: 'Benefícios' },
  { href: '#planos', label: 'Planos' },
  { href: '#como-funciona', label: 'Como funciona' },
  { href: '#faq', label: 'FAQ' },
] as const

const NAV_SECTION_IDS = [
  'built-for',
  'beneficios',
  'planos',
  'como-funciona',
  'faq',
] as const

export function Header() {
  const [solid, setSolid] = useState(false)

  const activeSectionId = useNavSectionActive(NAV_SECTION_IDS)
  const scrollProgress = useScrollProgress()

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navLinkClass = useCallback(
    (href: string) => {
      const id = href.slice(1)
      const active = activeSectionId === id
      return `rounded-full px-3.5 py-2 text-sm font-medium transition ${
        active
          ? 'bg-white/[0.08] text-white shadow-[0_0_0_1px_rgba(42,61,214,0.35)]'
          : 'text-zinc-400 hover:bg-white/[0.06] hover:text-white'
      }`
    },
    [activeSectionId],
  )

  const mobileLinkClass = useCallback(
    (href: string) => {
      const id = href.slice(1)
      const active = activeSectionId === id
      return `btn-secondary-tech shrink-0 !px-3 !py-2 !min-h-[36px] text-xs font-medium transition ${
        active
          ? '!border-[#2a3dd6]/45 !bg-[#161BA9]/20 !text-white shadow-[0_0_0_1px_rgba(42,61,214,0.35)]'
          : '!text-zinc-200 hover:border-[#2a3dd6]/45'
      }`
    },
    [activeSectionId],
  )

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background,border-color,backdrop-filter] duration-300 ${
        solid
          ? 'border-b border-white/[0.06] bg-black backdrop-blur-xl backdrop-saturate-150'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="relative mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:h-[4.25rem] sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex min-h-[44px] min-w-[44px] shrink-0 items-center gap-2 py-1"
        >
          <Image
            src="/images/logo/logo-dark.svg"
            alt="Sellum"
            width={120}
            height={28}
            className="h-6 w-auto opacity-95 sm:h-7"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex lg:gap-1" aria-label="Principal">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={navLinkClass(l.href)}
            >
              {l.label}
            </Link>
          ))}
          <span className="mx-2 hidden h-4 w-px bg-white/10 xl:block" aria-hidden />
          <Link
            href={dashboardUrl}
            className="rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 text-sm font-medium text-zinc-200 transition hover:border-white/20 hover:bg-white/[0.06] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2a3dd6]/70"
          >
            Entrar
          </Link>
          <Link
            href="#solicitar-demo"
            className="ml-2 rounded-full bg-gradient-to-b from-[#2a3dd6] to-[#161BA9] px-5 py-2 text-sm font-semibold text-white shadow-[0_0_0_1px_rgba(255,255,255,0.1)_inset,0_10px_36px_-6px_rgba(22,27,169,0.55)] transition hover:brightness-110 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4d82ff]/60"
          >
            Solicitar demo
          </Link>
        </nav>

        <div className="flex flex-1 items-center gap-2 lg:hidden">
          <nav
            className="flex-1 min-w-0 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            aria-label="Principal (mobile)"
          >
            <div className="flex items-center gap-2 px-1">
              {navLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className={mobileLinkClass(l.href)}
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </nav>

          <Link
            href={dashboardUrl}
            className="btn-secondary-tech !px-3 !py-2 !min-h-[36px] text-xs"
          >
            Entrar
          </Link>
          <Link
            href="#solicitar-demo"
            className="btn-primary-tech !px-5 !py-2 !min-h-[36px] text-xs justify-center"
          >
            Solicitar demo
          </Link>
        </div>

        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] overflow-hidden bg-white/[0.04]"
          aria-hidden
        >
          <div
            className="h-full origin-left bg-gradient-to-r from-[#2a3dd6] via-[#4d82ff] to-[#161BA9]"
            style={{
              transform: `scaleX(${scrollProgress})`,
              willChange: 'transform',
            }}
          />
        </div>
      </div>

      {/* Mobile sem drawer/hambúrguer (links em carrossel horizontal) */}
    </header>
  )
}
