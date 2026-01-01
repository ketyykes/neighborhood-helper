# SEO 改善待辦事項

> **Phase 1 已完成** ✅
> 本文件記錄 Phase 2（視覺與品牌）和 Phase 3（內容最佳化）的待辦事項。

---

## 📊 Phase 1 完成項目（參考）

✅ **完善 Metadata API**
- 新增完整的 Open Graph、Twitter Cards 設定
- 設定 metadataBase、keywords、authors 等資訊
- 修正 HTML lang 屬性為 `zh-TW`

✅ **建立結構化資料（JSON-LD）**
- Organization Schema（組織資訊）
- WebSite Schema（網站基本資訊）
- FAQPage Schema（常見問題）
- WebApplication Schema（社群平台）

✅ **建立 sitemap.xml**
- 使用 Next.js 15 的 `MetadataRoute.Sitemap`
- 設定首頁的更新頻率和優先級

✅ **建立 robots.txt**
- 使用 Next.js 15 的 `MetadataRoute.Robots`
- 允許所有爬蟲抓取並指向 sitemap

---

## 🎨 Phase 2：視覺與品牌（中優先級）

**預計工作時間**：4-6 小時
**影響力**：🟡 中高

### 2.1 建立 Favicon 和 App Icons

**需要建立的圖片檔案**：

- [ ] `src/app/icon.png` - **512x512** 或 **1024x1024**
  - 用途：主要應用程式圖示
  - 設計建議：使用專案的雞婆主題（chicken-bg.png 為基礎）
  - 主色：`#FAB538`（黃色）
  - 背景：白色或透明

- [ ] `src/app/apple-icon.png` - **180x180**
  - 用途：Apple 裝置專用圖示
  - 設計建議：與 icon.png 相同設計，確保在小尺寸下清晰

- [ ] `src/app/favicon.ico`（可選）- **32x32**
  - 用途：瀏覽器回退圖示
  - 設計建議：簡化版本的 logo，確保 32x32 仍可辨識

**設計要點**：
- 確保圖示在小尺寸（32px）下仍然清晰可辨識
- 使用一致的品牌色彩（#FAB538）
- 考慮在暗色模式下的顯示效果
- 測試在不同裝置和瀏覽器的顯示效果

**實作方式**：
Next.js 15 會自動識別這些檔案並產生對應的 metadata，無需額外程式碼。

---

### 2.2 建立 Open Graph 分享圖片

**需要建立的圖片**：

- [ ] `public/images/og-image.png` - **1200x630**
  - 用途：Facebook、LinkedIn 等平台分享預覽
  - 設計要素：
    - 標題：「雞婆鄰里互助會」（大字、粗體）
    - 副標題：「你的『雞婆』，值得被看見」
    - 視覺：雞婆圖示 + GDG Tainan Logo
    - 主色：`#FAB538`
    - 背景：漸層或純色，確保文字清晰可讀
  - 注意事項：
    - 文字不要太小（考慮手機顯示）
    - 重要資訊避免放在邊緣（可能被裁切）
    - 確保對比度足夠（文字與背景）

- [ ] `public/images/twitter-image.png` - **1200x600**
  - 用途：Twitter/X 平台分享預覽
  - 設計建議：與 og-image.png 相似，但比例調整為 2:1

**設計工具建議**：
- Figma（免費，推薦）
- Canva（快速製作）
- Photoshop / Illustrator（專業設計）

**設計檢查清單**：
- [ ] 文字在小螢幕（手機）上清晰可讀
- [ ] 品牌色彩一致
- [ ] 圖片中包含關鍵資訊（專案名稱、標語）
- [ ] 測試在 Facebook、Twitter 的預覽效果

**測試工具**：
- [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/)
- [Twitter Card Validator](https://cards-dev.twitter.com/validator)

---

### 2.3 建立 PWA Manifest Icons

**需要建立的圖片**（用於未來 PWA 功能）：

- [ ] `public/icon-192.png` - **192x192**
  - 用途：Android 裝置「加入主畫面」小圖示

- [ ] `public/icon-512.png` - **512x512**
  - 用途：Android 裝置「加入主畫面」大圖示

**設計建議**：
- 與 `src/app/icon.png` 使用相同設計
- 確保在不同尺寸下都清晰可辨識

---

### 2.4 建立 Web App Manifest

**新增檔案**：`src/app/manifest.ts`

```typescript
import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: '雞婆鄰里互助會',
    short_name: '雞婆互助',
    description: '記錄你在社群的分享貢獻',
    start_url: '/',
    display: 'standalone',
    background_color: '#FFFFFF',
    theme_color: '#FAB538',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
}
```

**實作步驟**：
1. 建立 `src/app/manifest.ts` 檔案
2. 複製上方程式碼並儲存
3. 確保 icon-192.png 和 icon-512.png 已放置在 `public/` 目錄
4. 測試：執行 `pnpm dev`，訪問 `http://localhost:3000/manifest.json` 確認輸出

---

### 2.5 更新現有的 Metadata（指向新圖片）

**修改檔案**：`src/app/layout.tsx`

**待辦**：
- [ ] 確認 `public/images/og-image.png` 和 `twitter-image.png` 已建立後，metadata 會自動生效
- [ ] 測試社交媒體分享預覽效果
- [ ] 如有需要，可在 metadata 中新增 `manifest: '/manifest.json'`（目前已有）

---

## 📝 Phase 3：內容最佳化（中優先級）

**預計工作時間**：3-4 小時
**影響力**：🟡 中

### 3.1 語義化標題結構調整

**問題**：
目前頁面缺少清晰的標題階層（h1、h2、h3），影響 SEO 和無障礙設計。

**修改策略**：
確保每個頁面只有一個 `<h1>`，其他區塊使用 `<h2>`、`<h3>` 等標題。

**待修改檔案**：

#### 3.1.1 Hero 區塊
**檔案**：`src/components/sections/Hero.tsx`

- [ ] 將主標題改為 `<h1>`（目前可能是 `<div>` 或其他標籤）
- [ ] 確認標題文字：「你的『雞婆』，值得被看見」

**建議修改**：
```tsx
<TextAnimate
  as="h1"  // 改為 h1
  animation="slideLeft"
  by="character"
  className="text-2xl sm:text-3xl lg:text-5xl font-black text-white leading-tight tracking-tight"
>
  {HERO.title}
</TextAnimate>
```

#### 3.1.2 關於區塊
**檔案**：`src/components/sections/AboutUs.tsx`

- [ ] 新增 `<h2>關於雞婆鄰里互助會</h2>`

#### 3.1.3 如何累積 GP 區塊
**檔案**：`src/components/sections/HowToEarnGP.tsx`

- [ ] 主標題：`<h2>如何累積 GP 點數</h2>`
- [ ] 子標題（如果有）：
  - `<h3>實體分享</h3>`
  - `<h3>線上分享</h3>`
  - `<h3>文字分享</h3>`
  - `<h3>其他活動主揪</h3>`
  - `<h3>節慶活動主揪</h3>`

#### 3.1.4 常見問題區塊
**檔案**：`src/components/sections/FAQ.tsx`

- [ ] 主標題：`<h2>常見問題</h2>`
- [ ] 每個問題：`<h3>什麼是雞婆點數？</h3>`（依此類推）

**語義化檢查清單**：
- [ ] 頁面只有一個 `<h1>`
- [ ] 標題層級正確（不跳級，如 h2 → h4）
- [ ] 每個主要區塊都有標題
- [ ] 標題文字清晰描述內容

---

### 3.2 圖片 Alt 文字優化

**問題**：
部分圖片缺少語義化的 `alt` 文字，影響無障礙設計和 SEO。

**修改策略**：
為所有圖片新增描述性的 `alt` 文字，避免使用「圖片」、「照片」等無意義詞彙。

**待修改檔案**：

#### 3.2.1 Hero 背景圖
**檔案**：`src/components/sections/Hero.tsx`

- [ ] 找到背景圖片的 `<Image>` 元件
- [ ] 修改 `alt` 屬性

**建議修改**：
```tsx
<Image
  src="/images/chicken-bg.png"
  alt="雞婆鄰里互助會社群平台 - 台南 GDG 技術分享背景圖"
  fill
  className="object-cover object-top"
  priority
  quality={85}
  sizes="100vw"
/>
```

#### 3.2.2 功能圖示
**檔案**：搜尋所有使用圖示的元件（如 `ChannelFeatures.tsx`）

- [ ] 為每個圖示新增語義化 `alt` 文字

**範例**：
```tsx
// 不佳的 alt
<Image src="/images/forum-icon.svg" alt="圖示" />

// 良好的 alt
<Image
  src="/images/forum-icon.svg"
  alt="討論區圖示 - 分享資訊"
  width={48}
  height={48}
/>
```

#### 3.2.3 裝飾性圖片
如果圖片純粹是裝飾用途（不傳達資訊），使用空的 `alt=""`：

```tsx
<Image src="/decorative-pattern.svg" alt="" />
```

**Alt 文字撰寫原則**：
- [ ] 描述圖片內容和功能
- [ ] 避免「圖片」、「照片」等贅字
- [ ] 簡潔明瞭（建議 125 字元以內）
- [ ] 裝飾性圖片使用 `alt=""`

---

### 3.3 Core Web Vitals 監控設定

**目標**：
建立效能監控系統，追蹤 LCP、FID、CLS 等關鍵指標。

**新增檔案**：`src/app/web-vitals.tsx`

```tsx
'use client'

import { useReportWebVitals } from 'next/web-vitals'

export function WebVitals() {
  useReportWebVitals((metric) => {
    // 可以在這裡將資料傳送到分析服務
    // 例如：Google Analytics、Vercel Analytics 等
    console.log(metric)

    // 範例：傳送到 Google Analytics
    // if (window.gtag) {
    //   window.gtag('event', metric.name, {
    //     value: Math.round(metric.value),
    //     metric_id: metric.id,
    //     metric_value: metric.value,
    //     metric_delta: metric.delta,
    //   })
    // }
  })

  return null
}
```

**整合到 Layout**：
**修改檔案**：`src/app/layout.tsx`

```tsx
import { WebVitals } from './web-vitals'

export default function RootLayout({ children }) {
  return (
    <html lang="zh-TW">
      <body>
        <WebVitals />
        {/* 其他內容 */}
      </body>
    </html>
  )
}
```

**實作步驟**：
- [ ] 建立 `src/app/web-vitals.tsx` 檔案
- [ ] 在 `layout.tsx` 中引入並使用
- [ ] 測試：開啟開發者工具 Console，查看效能指標輸出
- [ ] 可選：整合到 Google Analytics 或 Vercel Analytics

**關鍵指標說明**：
- **LCP (Largest Contentful Paint)**：最大內容繪製時間（目標：<2.5s）
- **FID (First Input Delay)**：首次輸入延遲（目標：<100ms）
- **CLS (Cumulative Layout Shift)**：累積版面配置位移（目標：<0.1）
- **FCP (First Contentful Paint)**：首次內容繪製時間（目標：<1.8s）
- **TTFB (Time to First Byte)**：首位元組時間（目標：<600ms）

---

### 3.4 圖片效能最佳化

**目標**：
進一步優化圖片載入效能，減少頁面載入時間。

**優化項目**：

#### 3.4.1 使用 Next.js Image 的 sizes 屬性

**待修改檔案**：所有使用 `<Image>` 的元件

- [ ] 為非 `fill` 的圖片新增 `sizes` 屬性

**範例**：
```tsx
<Image
  src="/images/icon.png"
  alt="功能圖示"
  width={64}
  height={64}
  sizes="(max-width: 768px) 48px, 64px"
/>
```

#### 3.4.2 設定適當的 loading 屬性

- [ ] 首屏圖片：`priority={true}`（已設定）
- [ ] 非首屏圖片：`loading="lazy"`

**範例**：
```tsx
// Hero 區塊（首屏）
<Image src="/hero.png" alt="..." priority />

// FAQ 區塊（非首屏）
<Image src="/icon.png" alt="..." loading="lazy" />
```

#### 3.4.3 考慮使用 WebP/AVIF 格式

- [ ] 將現有 PNG/JPG 圖片轉換為 WebP 或 AVIF
- [ ] Next.js 會自動處理格式轉換（需確認設定）

**工具**：
- [Squoosh](https://squoosh.app/)（線上壓縮工具）
- ImageOptim（Mac）
- TinyPNG（線上壓縮）

---

### 3.5 建立 404 頁面

**新增檔案**：`src/app/not-found.tsx`

```tsx
import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#FAB538] text-white px-4">
      <h1 className="text-6xl font-black mb-4">404</h1>
      <h2 className="text-2xl font-bold mb-6">找不到這個頁面</h2>
      <p className="text-lg mb-8 text-center max-w-md">
        看起來這個頁面不存在，或許你可以回到首頁繼續探索雞婆鄰里互助會！
      </p>
      <Link
        href="/"
        className="bg-white text-[#FAB538] px-8 py-3 rounded-full font-bold hover:shadow-lg transition-shadow"
      >
        返回首頁
      </Link>
    </div>
  )
}
```

**實作步驟**：
- [ ] 建立 `src/app/not-found.tsx` 檔案
- [ ] 測試：訪問不存在的路徑（如 `/test-404`）
- [ ] 確認樣式符合品牌風格

---

## 🔄 Phase 4：進階優化（低優先級，可後續實作）

### 4.1 設定 CSP（Content Security Policy）

**目的**：防止 XSS 攻擊，提升安全性。

**修改檔案**：`next.config.ts`

```typescript
const nextConfig = {
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: "default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline'; style-src 'self' 'unsafe-inline';",
          },
        ],
      },
    ]
  },
}
```

- [ ] 新增 CSP 標頭設定
- [ ] 測試確保功能正常運作

---

### 4.2 無障礙設計強化

**檢查項目**：

- [ ] 確保鍵盤導航完整（Tab 鍵可以瀏覽所有互動元素）
- [ ] 新增適當的 ARIA 標籤（如 `aria-label`、`aria-describedby`）
- [ ] 色彩對比度檢查（使用 [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)）
- [ ] Focus 狀態明顯（`:focus-visible` 樣式）

**工具**：
- [axe DevTools](https://www.deque.com/axe/devtools/)（瀏覽器擴充套件）
- [Lighthouse](https://developers.google.com/web/tools/lighthouse)（Chrome 內建）
- [WAVE](https://wave.webaim.org/)（線上工具）

---

### 4.3 建立動態 Metadata 系統

**目的**：為未來的動態頁面（如個人資料頁）準備可重用的 metadata 產生器。

**新增檔案**：`src/lib/metadata.ts`

```typescript
import { Metadata } from 'next'

export function generateMetadata({
  title,
  description,
  image,
}: {
  title: string
  description: string
  image?: string
}): Metadata {
  const baseUrl = 'https://neighborhood-helper.pages.dev'

  return {
    title: `${title} | 雞婆鄰里互助會`,
    description,
    openGraph: {
      title,
      description,
      images: image ? [{ url: image }] : undefined,
      url: baseUrl,
    },
    twitter: {
      title,
      description,
      images: image ? [image] : undefined,
    },
  }
}
```

**使用範例**（未來頁面）：
```tsx
// src/app/profile/[id]/page.tsx
export async function generateMetadata({ params }) {
  const user = await getUser(params.id)

  return generateMetadata({
    title: `${user.name} 的雞婆足跡`,
    description: `查看 ${user.name} 在社群的分享貢獻記錄`,
    image: user.avatar,
  })
}
```

---

## 📋 圖片資產需求清單總覽

### 必要圖片（Phase 2）

| 檔案路徑 | 尺寸 | 用途 | 優先級 |
|---------|------|------|--------|
| `src/app/icon.png` | 512x512 或 1024x1024 | 主要應用程式圖示 | 🔴 高 |
| `src/app/apple-icon.png` | 180x180 | Apple 裝置圖示 | 🔴 高 |
| `public/images/og-image.png` | 1200x630 | Open Graph 分享圖 | 🔴 高 |
| `public/images/twitter-image.png` | 1200x600 | Twitter 分享圖 | 🔴 高 |
| `public/icon-192.png` | 192x192 | PWA 小圖示 | 🟡 中 |
| `public/icon-512.png` | 512x512 | PWA 大圖示 | 🟡 中 |
| `src/app/favicon.ico` | 32x32 | 瀏覽器回退圖示 | 🟢 低 |

### 設計規格建議

**色彩**：
- 主色：`#FAB538`（雞婆黃）
- 輔色：`#171712`（深色）、`#FFFFFF`（白色）

**字型**：
- 使用 Work Sans（與網站一致）

**風格**：
- 簡約、現代
- 突出「雞婆」主題（可使用 chicken.png 作為視覺元素）
- 確保在小尺寸下仍可辨識

---

## 🎯 實作優先順序建議

### 立即實作（Phase 2 核心）
1. 建立 `src/app/icon.png` 和 `apple-icon.png`
2. 建立 Open Graph 分享圖（`og-image.png` 和 `twitter-image.png`）
3. 測試社交媒體分享效果

### 第二階段（Phase 2 補充）
4. 建立 PWA manifest 和對應圖示
5. 測試「加入主畫面」功能

### 第三階段（Phase 3）
6. 優化語義化標題結構
7. 改善圖片 alt 文字
8. 設定 Core Web Vitals 監控

### 後續優化（Phase 4）
9. 無障礙設計強化
10. CSP 安全標頭
11. 動態 Metadata 系統

---

## 📊 完成後的檢查清單

### SEO 檢查
- [ ] Google Search Console 驗證
- [ ] 提交 sitemap 到 Google Search Console
- [ ] 使用 [Rich Results Test](https://search.google.com/test/rich-results) 驗證結構化資料
- [ ] 使用 Lighthouse 跑 SEO 分數（目標：90+）

### 社交媒體檢查
- [ ] Facebook Sharing Debugger 測試
- [ ] Twitter Card Validator 測試
- [ ] LinkedIn Post Inspector 測試

### 效能檢查
- [ ] Lighthouse Performance 分數（目標：90+）
- [ ] Core Web Vitals 數據收集
- [ ] 圖片載入時間監控

### 無障礙檢查
- [ ] Lighthouse Accessibility 分數（目標：95+）
- [ ] axe DevTools 掃描無錯誤
- [ ] 鍵盤導航完整測試

---

## 🔗 實用資源連結

### SEO 工具
- [Google Search Console](https://search.google.com/search-console)
- [Google Rich Results Test](https://search.google.com/test/rich-results)
- [Schema Markup Validator](https://validator.schema.org/)

### 社交媒體測試
- [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/)
- [Twitter Card Validator](https://cards-dev.twitter.com/validator)
- [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/)

### 效能測試
- [Google PageSpeed Insights](https://pagespeed.web.dev/)
- [WebPageTest](https://www.webpagetest.org/)
- [GTmetrix](https://gtmetrix.com/)

### 無障礙測試
- [WAVE Web Accessibility Evaluation Tool](https://wave.webaim.org/)
- [axe DevTools](https://www.deque.com/axe/devtools/)
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)

### 圖片工具
- [Squoosh](https://squoosh.app/)（圖片壓縮）
- [TinyPNG](https://tinypng.com/)（PNG/JPG 壓縮）
- [Favicon Generator](https://realfavicongenerator.net/)（Favicon 產生器）

---

## 📝 備註

1. **圖片製作優先**：Phase 2 的進度主要取決於圖片資產的製作速度。建議先完成圖片設計，再進行程式碼實作。

2. **測試環境**：建議在正式部署前，先在開發環境測試所有功能，確保無誤後再部署到生產環境。

3. **持續監控**：SEO 是持續性的工作，建議定期（每週或每月）檢查 Google Search Console 數據，並根據數據調整策略。

4. **效能追蹤**：Phase 3 的 Web Vitals 監控設定後，建議整合到分析工具（如 Google Analytics 或 Vercel Analytics），以便長期追蹤效能變化。

5. **無障礙設計**：無障礙不僅是 SEO 的一部分，更是對使用者的尊重。建議將無障礙設計納入開發流程的標準檢查項目。

---

**更新日期**：2026-01-01
**文件版本**：1.0
**維護者**：GDG Tainan 開發團隊
