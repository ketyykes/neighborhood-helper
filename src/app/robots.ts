import type { MetadataRoute } from 'next';
import { getSiteConfig } from '@/lib/metadata';

/**
 * 自動生成 robots.txt
 *
 * 此檔案會在建置時自動生成 robots.txt，告訴搜尋引擎哪些頁面可以爬取、哪些不行。
 *
 * 產生的 robots.txt 可在以下網址訪問：
 * - https://neighborhood-helper.pages.dev/robots.txt
 *
 * robots.txt 的作用：
 * 1. 引導搜尋引擎爬取策略
 * 2. 保護敏感頁面不被索引（例如 API 路由）
 * 3. 指向 sitemap.xml 位置
 *
 * @returns Robots 設定物件
 */
export default function robots(): MetadataRoute.Robots {
  const siteConfig = getSiteConfig();

  return {
    // 針對所有搜尋引擎爬蟲的規則
    rules: [
      {
        // 適用於所有搜尋引擎（Google, Bing, Yahoo 等）
        userAgent: '*',

        // 允許爬取所有公開頁面
        allow: '/',

        // 禁止爬取的路徑
        disallow: [
          '/api/', // API 路由不應被搜尋引擎索引
          // 未來可以在此加入更多需要保護的路徑
          // '/admin/',     // 管理後台
          // '/dashboard/', // 使用者儀表板
          // '/*.json$',    // JSON 檔案
          // '/private/',   // 私密內容
        ],
      },

      // 針對特定搜尋引擎的客製化規則（選用）
      // 範例：針對 Google Bot
      // {
      //   userAgent: 'Googlebot',
      //   allow: '/',
      //   disallow: '/api/',
      //   crawlDelay: 1, // 爬取延遲（秒）
      // },

      // 範例：針對 Bing Bot
      // {
      //   userAgent: 'Bingbot',
      //   allow: '/',
      //   disallow: '/api/',
      // },
    ],

    // Sitemap 位置（讓搜尋引擎知道哪裡可以找到完整的網站地圖）
    sitemap: `${siteConfig.url}/sitemap.xml`,

    // 或是提供多個 sitemap（當網站很大時）
    // sitemap: [
    //   `${siteConfig.url}/sitemap.xml`,
    //   `${siteConfig.url}/sitemap-posts.xml`,
    //   `${siteConfig.url}/sitemap-events.xml`,
    // ],
  };
}

/**
 * robots.txt 的最佳實踐：
 *
 * 1. **不要用於敏感資訊保護**
 *    robots.txt 是公開可見的，不要依賴它來保護機密資訊。
 *    應使用適當的身份驗證和授權機制。
 *
 * 2. **測試 robots.txt**
 *    使用 Google Search Console 的 robots.txt 測試工具：
 *    https://search.google.com/search-console/robots-txt-tester
 *
 * 3. **避免過度限制**
 *    太多 disallow 規則可能會阻礙搜尋引擎理解您的網站。
 *    只阻擋真正不需要被索引的內容。
 *
 * 4. **定期檢查**
 *    隨著網站成長，定期檢查並更新 robots.txt 規則。
 *
 * 5. **配合 noindex meta tag**
 *    對於不想被索引的頁面，可以在頁面 metadata 中加入：
 *    robots: { index: false, follow: false }
 */
