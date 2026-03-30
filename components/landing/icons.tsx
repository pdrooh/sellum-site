import type { SVGProps } from 'react'

export function IconConnect(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden {...props}>
      <path
        strokeWidth={1.5}
        strokeLinecap="round"
        d="M8 12h8M12 8v8M4 12a8 8 0 1016 0 8 8 0 00-16 0z"
      />
    </svg>
  )
}

export function IconFunnel(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden {...props}>
      <path
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4 5h16l-6 7v6l-4 2v-8L4 5z"
      />
    </svg>
  )
}

export function IconInsight(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden {...props}>
      <path
        strokeWidth={1.5}
        strokeLinecap="round"
        d="M4 19h16M7 15l3-8 4 9 2-5h4"
      />
    </svg>
  )
}

export function IconCheck(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden {...props}>
      <path strokeWidth={2} strokeLinecap="round" d="M5 13l4 4L19 7" />
    </svg>
  )
}
