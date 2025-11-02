import type { MetadataRoute } from 'next';
import { getSiteConfig } from '@/lib/metadata';

/**
 * 自動生成 XML Sitemap
 *
 * 此檔案會在建置時自動生成 sitemap.xml，讓搜尋引擎更容易發現和索引您的網站頁面。
 *
 * 產生的 sitemap 可在以下網址訪問：
 * - https://neighborhood-helper.pages.dev/sitemap.xml
 *
 * 提交 Sitemap 到搜尋引擎：
 * 1. Google Search Console: https://search.google.com/search-console
 * 2. Bing Webmaster Tools: https://www.bing.com/webmasters
 *
 * @returns Sitemap 物件陣列
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const siteConfig = getSiteConfig();

  return [
    {
      // 首頁
      url: siteConfig.url,
      lastModified: new Date(),
      changeFrequency: 'daily', // 首頁更新頻率較高
      priority: 1.0, // 最高優先順序
    },

    // 未來可以在此加入更多頁面
    // 範例：
    // {
    //   url: `${siteConfig.url}/about`,
    //   lastModified: new Date(),
    //   changeFrequency: 'monthly',
    //   priority: 0.8,
    // },
    // {
    //   url: `${siteConfig.url}/events`,
    //   lastModified: new Date(),
    //   changeFrequency: 'weekly',
    //   priority: 0.9,
    // },
    // {
    //   url: `${siteConfig.url}/contact`,
    //   lastModified: new Date(),
    //   changeFrequency: 'monthly',
    //   priority: 0.7,
    // },
  ];
}

/**
 * 如果有動態路由（例如部落格文章、活動頁面），可以使用以下方式動態生成：
 *
 * @example
 * ```typescript
 * export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
 *   const siteConfig = getSiteConfig();
 *
 *   // 1. 擷取動態資料
 *   const posts = await fetch('https://api.example.com/posts').then((res) => res.json());
 *
 *   // 2. 生成靜態頁面
 *   const staticPages: MetadataRoute.Sitemap = [
 *     {
 *       url: siteConfig.url,
 *       lastModified: new Date(),
 *       changeFrequency: 'daily',
 *       priority: 1.0,
 *     },
 *   ];
 *
 *   // 3. 生成動態頁面
 *   const dynamicPages: MetadataRoute.Sitemap = posts.map((post) => ({
 *     url: `${siteConfig.url}/posts/${post.slug}`,
 *     lastModified: new Date(post.updatedAt),
 *     changeFrequency: 'monthly',
 *     priority: 0.8,
 *   }));
 *
 *   // 4. 合併並回傳
 *   return [...staticPages, ...dynamicPages];
 * }
 * ```
 */
