export const installationArticle = {
  id: 'installation',
  title: '安裝開源單機版',
  slug: 'installation',
  excerpt: '從 GitHub 取得 OUPOS 開源單機版，用 Xcode 安裝到 iPad。App Store 目前尚未上架。',
  category_id: 'getting-started',
  is_published: false,
  display_order: 3,
  sidebar_title: null as string | null,
  icon: 'hugeicons:download-04' as string | null,
  created_at: '2026-11-16T19:30:00Z',
  updated_at: '2026-12-26T12:00:00Z',
  content: `
<p>開源單機版適用 iPadOS 17 或更新版本。目前尚未在 App Store 上架，需要用 Mac 與 Xcode 安裝。</p>
<ol>
  <li>到 <a href="https://github.com/OUPOS/OUPOS-pos">GitHub</a> 下載原始碼。</li>
  <li>用 Xcode 開啟專案，選擇自己的 Apple 開發者帳號。</li>
  <li>把 iPad 接上 Mac，選擇該 iPad 後執行。</li>
</ol>
<p>安裝完成後，請看<a href="/article/quick-start">單機版快速開始</a>。</p>
<p>不想自行安裝？可以改用<a href="/article/cloud-quick-start">雲端版</a>。</p>
  `.trim(),
};
