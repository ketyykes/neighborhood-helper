import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const baseUrl = 'https://neighborhood-helper.pages.dev'

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // 如果有不希望被搜尋引擎索引的路徑，可以在這裡新增
      // disallow: ['/api/', '/admin/'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
