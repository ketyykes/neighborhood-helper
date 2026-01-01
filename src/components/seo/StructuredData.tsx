import Script from 'next/script'
import { FAQ_ITEMS } from '@/lib/constants'

export function StructuredData() {
  // 組織資訊 Schema
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'GDG Tainan',
    url: 'https://gdg-tainan.org',
    logo: 'https://neighborhood-helper.pages.dev/chicken-bg.png',
    sameAs: [
      // 社交媒體連結可以在這裡新增
      // 'https://www.facebook.com/gdgtainan',
      // 'https://twitter.com/gdgtainan',
    ],
    description: 'GDG Tainan 是台南的 Google Developer Group 社群，致力於技術分享與交流。',
  }

  // 網站資訊 Schema
  const webSiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: '雞婆鄰里互助會',
    url: 'https://neighborhood-helper.pages.dev',
    description: '記錄你在 GDG Tainan 社群的分享貢獻。透過雞婆點數（GP）系統，讓你的熱情與付出被真實看見。',
    publisher: {
      '@type': 'Organization',
      name: 'GDG Tainan',
    },
    inLanguage: 'zh-TW',
  }

  // FAQ Schema
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map(item => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }

  // 軟體應用程式 Schema（社群平台）
  const webApplicationSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: '雞婆鄰里互助會',
    applicationCategory: 'CommunicationApplication',
    operatingSystem: 'Web',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'TWD',
    },
    description: '透過雞婆點數（GP）系統記錄社群分享貢獻的平台',
  }

  return (
    <>
      <Script
        id="organization-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <Script
        id="website-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }}
      />
      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Script
        id="webapp-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webApplicationSchema) }}
      />
    </>
  )
}
