export const welcomeArticle = {
  id: 'welcome',
  title: '歡迎使用 OUPOS',
  slug: 'welcome',
  excerpt: 'OUPOS 是為餐飲店打造的點餐與收銀系統，包含 iPad 收銀、線上點餐與會員。先找到適合你的說明。',
  category_id: 'getting-started',
  is_published: true,
  display_order: 1,
  sidebar_title: null as string | null,
  icon: 'hugeicons:star' as string | null,
  created_at: '2026-11-16T19:30:00Z',
  updated_at: '2026-12-30T14:00:00Z',
  content: `
<p>OUPOS 是為餐飲店打造的點餐與收銀系統。請先選擇你的身分：</p>
<ul>
  <li><strong>我是顧客：</strong>看<a href="/article/online-ordering">線上點餐與會員</a>。</li>
  <li><strong>我是店家，要開始使用 OUPOS：</strong>看<a href="/article/cloud-quick-start">雲端版快速開始</a>。</li>
  <li><strong>我是店員，要接單和收款：</strong>看<a href="/article/daily-operations">每日接單與收款</a>。</li>
</ul>

<h2>OUPOS 有哪些工具</h2>
<ul>
  <li><strong>iPad 收銀：</strong>店員點餐、接單、收款與出單。</li>
  <li><strong>商家後台：</strong>用電腦或手機瀏覽器打開 <a href="https://merchant.oupos.app">merchant.oupos.app</a>，設定菜單、付款、優惠券與人員。</li>
  <li><strong>商家 App：</strong>在 iPhone 上看訂單與報表、掃碼取餐，詳見<a href="/article/merchant-app">商家 App</a>。</li>
  <li><strong>線上點餐：</strong>顧客使用 <a href="https://order.oupos.app">order.oupos.app</a> 點外帶與外送。</li>
</ul>
<p>所有功能都包含在 Premium 方案，費用請見<a href="https://oupos.app/pricing">官網</a>。OUPOS 需要網路，資料存放在 OUPOS 雲端，並由 OUPOS 備份。</p>

<h2>與我們聯絡</h2>
<ul>
  <li>技術支援：<a href="mailto:support@oupos.app">support@oupos.app</a></li>
  <li>LINE 官方帳號：<a href="https://line.me/R/ti/p/@183fjvbn">@183fjvbn</a></li>
  <li>官方網站：<a href="https://oupos.app">oupos.app</a></li>
</ul>
<p>回報問題時，請不要附上密碼、付款金鑰或顧客個人資料。</p>
  `.trim(),
};
