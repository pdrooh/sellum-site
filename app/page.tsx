import Script from 'next/script'
import { Landing } from '@/components/landing/Landing'

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Sellum',
  url: 'https://sellum.app',
  description:
    'Plataforma de vendas B2B com funil completo — do primeiro contato ao fechamento.',
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'A Sellum substitui meu CRM atual?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Depende da sua operação: a plataforma pode centralizar funil e gestão comercial B2B; avaliamos integrações e migração na demonstração.',
      },
    },
    {
      '@type': 'Question',
      name: 'Quanto tempo leva para o time adotar?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'O foco em UX reduz curva de aprendizado. Na demo mostramos fluxos reais e boas práticas para acelerar adoção.',
      },
    },
    {
      '@type': 'Question',
      name: 'Serve para equipes pequenas e médias?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sim — o valor está em padronizar processo e visibilidade, independentemente do tamanho do time comercial.',
      },
    },
    {
      '@type': 'Question',
      name: 'Como solicitar uma demonstração?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Use o botão “Solicitar demonstração” nesta página. Entraremos em contato para alinhar contexto e agenda.',
      },
    },
  ],
}

export default function Home() {
  return (
    <>
      <Script
        id="ld-json-organization"
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <Script
        id="ld-json-faq"
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Landing />
    </>
  )
}
