import Image from 'next/image'
import Link from 'next/link'

export function Footer() {
  return (
    <footer className="relative z-[1] border-t border-section bg-black py-10 pb-[max(2.5rem,env(safe-area-inset-bottom))] sm:py-14">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:gap-8 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 opacity-90 transition hover:opacity-100">
          <Image
            src="/images/logo/logo-dark.svg"
            alt="Sellum"
            width={100}
            height={24}
            className="h-6 w-auto"
          />
        </Link>
        <p className="text-center text-sm text-zinc-600 sm:text-right">
          © {new Date().getFullYear()} Sellum. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  )
}
