import type { Metadata } from 'next';

/**
 * 網站基礎設定
 * 集中管理網站的核心資訊，方便全域使用
 */
export const siteConfig = {
  name: 'Nosy Neighbors Mutual Aid Association',
  nameZh: '好管閒事鄰居互助協會',
  description: 'Build Stronger Communities, Share and Create Together',
  descriptionZh: '建立更緊密的社區，共同分享與創造',
  url: 'https://neighborhood-helper.pages.dev',
  ogImage: '/og-image.png', // 1200x630px，請準備此圖片放入 public/ 目錄
  locale: 'zh_TW',
  type: 'website',
} as const;

/**
 * 取得網站基礎設定
 * @returns 網站設定物件
 */
export function getSiteConfig() {
  return siteConfig;
}

/**
 * 生成頁面 SEO Metadata
 *
 * @example
 * ```typescript
 * // 使用預設值（首頁）
 * export const metadata = generateSEOMetadata();
 *
 * // 自訂標題和描述
 * export const metadata = generateSEOMetadata({
 *   title: '關於我們',
 *   description: '了解我們的使命與願景',
 *   path: '/about',
 * });
 *
 * // 自訂 OG 圖片
 * export const metadata = generateSEOMetadata({
 *   title: '活動頁面',
 *   image: '/events-og.png',
 *   type: 'article',
 * });
 * ```
 */
export function generateSEOMetadata(options?: {
  /** 頁面標題（繁體中文） */
  titleZh?: string;
  /** 頁面描述（繁體中文） */
  descriptionZh?: string;
  /** Open Graph 圖片路徑（相對於 public/ 目錄） */
  image?: string;
  /** 頁面相對路徑（例如：/about） */
  path?: string;
  /** Open Graph 類型 */
  type?: 'website' | 'article';
  /** 文章發布時間（當 type 為 'article' 時使用） */
  publishedTime?: string;
  /** 文章作者（當 type 為 'article' 時使用） */
  authors?: string[];
}): Metadata {
  const {
    titleZh = siteConfig.nameZh,
    descriptionZh = siteConfig.descriptionZh,
    image = siteConfig.ogImage,
    path = '',
    type = siteConfig.type,
    publishedTime,
    authors,
  } = options || {};

  const url = `${siteConfig.url}${path}`;
  const ogImageUrl = image.startsWith('http') ? image : `${siteConfig.url}${image}`;

  return {
    metadataBase: new URL(siteConfig.url),

    title: {
      default: titleZh,
      template: `%s | ${siteConfig.nameZh}`,
    },

    description: descriptionZh,

    keywords: [
      '社區互助',
      '鄰里互助',
      '社區共享',
      '互助協會',
      '好管閒事',
      'community',
      'mutual aid',
      'neighborhood',
      'sharing',
    ],

    authors: authors ? authors.map((name) => ({ name })) : undefined,

    creator: siteConfig.nameZh,
    publisher: siteConfig.nameZh,

    // Open Graph (Facebook, LinkedIn 等)
    openGraph: {
      type,
      locale: siteConfig.locale,
      url,
      title: titleZh,
      description: descriptionZh,
      siteName: siteConfig.nameZh,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${titleZh} - ${siteConfig.nameZh}`,
        },
      ],
      ...(publishedTime && type === 'article' && { publishedTime }),
      ...(authors && type === 'article' && { authors }),
    },

    // Twitter Card
    twitter: {
      card: 'summary_large_image',
      title: titleZh,
      description: descriptionZh,
      images: [ogImageUrl],
      // 如果有 Twitter 帳號，可以在此加入
      // creator: '@your_twitter_handle',
      // site: '@your_twitter_handle',
    },

    // 搜尋引擎爬蟲規則
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },

    // 網站圖示（Favicon）
    icons: {
      icon: '/favicon.ico',
      shortcut: '/favicon-16x16.png',
      apple: '/apple-touch-icon.png',
      // 其他尺寸的圖示可以在此加入
    },

    // Google Search Console 驗證碼
    // 註冊步驟：
    // 1. 前往 https://search.google.com/search-console
    // 2. 點擊「新增資源」
    // 3. 輸入網站網址：https://neighborhood-helper.pages.dev
    // 4. 選擇「HTML 標記」驗證方式
    // 5. 複製 content 內容（例如：abc123def456...）
    // 6. 取消下方註解並貼上驗證碼
    // verification: {
    //   google: 'your-google-verification-code-here',
    // },

    // 規範網址（避免重複內容問題）
    alternates: {
      canonical: url,
      // 如果未來有多語言版本，可以在此加入
      // languages: {
      //   'en-US': `${siteConfig.url}/en${path}`,
      //   'zh-TW': `${siteConfig.url}${path}`,
      // },
    },
  };
}

/**
 * 生成 JSON-LD 結構化資料
 * 用於首頁或特定頁面，讓 Google 更理解網站內容
 *
 * @example
 * ```typescript
 * <script
 *   type="application/ld+json"
 *   dangerouslySetInnerHTML={{ __html: JSON.stringify(generateWebSiteJsonLd()) }}
 * />
 * ```
 */
export function generateWebSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.nameZh,
    alternateName: siteConfig.name,
    description: siteConfig.descriptionZh,
    url: siteConfig.url,
    inLanguage: 'zh-TW',
    // 如果有搜尋功能，可以加入搜尋框 markup
    // potentialAction: {
    //   '@type': 'SearchAction',
    //   target: `${siteConfig.url}/search?q={search_term_string}`,
    //   'query-input': 'required name=search_term_string',
    // },
  };
}

/**
 * 生成組織資訊的結構化資料
 * 用於首頁，讓 Google 認識您的組織
 *
 * @example
 * ```typescript
 * <script
 *   type="application/ld+json"
 *   dangerouslySetInnerHTML={{ __html: JSON.stringify(generateOrganizationJsonLd()) }}
 * />
 * ```
 */
export function generateOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.nameZh,
    alternateName: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/logo.png`, // 請準備 logo 圖片
    description: siteConfig.descriptionZh,
    // 如果有社群媒體帳號，可以在此加入
    // sameAs: [
    //   'https://www.facebook.com/your-page',
    //   'https://www.instagram.com/your-account',
    //   'https://twitter.com/your-account',
    // ],
    // 如果有聯絡資訊，可以在此加入
    // contactPoint: {
    //   '@type': 'ContactPoint',
    //   email: 'contact@neighborhood-helper.pages.dev',
    //   contactType: 'Customer Service',
    //   availableLanguage: ['zh-TW', 'en'],
    // },
  };
}
