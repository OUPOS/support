export const welcomeArticle = {
  id: 'welcome',
  title: '歡迎使用 OUPOS',
  slug: 'welcome',
  excerpt: 'OUPOS 是為餐飲店打造的點餐與收銀系統，提供免費的開源單機版，以及連線的雲端版。先找到適合你的說明。',
  category_id: 'getting-started',
  is_published: true,
  display_order: 1,
  sidebar_title: null as string | null,
  icon: 'hugeicons:star' as string | null,
  created_at: '2026-11-16T19:30:00Z',
  updated_at: '2026-12-30T12:00:00Z',
  content: `
<p>OUPOS 是為餐飲店打造的點餐與收銀系統。請先選擇你的身分：</p>
<ul>
  <li><strong>我是顧客：</strong>看<a href="/article/online-ordering">線上點餐與會員</a>。</li>
  <li><strong>我是店家，要開始使用雲端版：</strong>看<a href="/article/cloud-quick-start">雲端版快速開始</a>。</li>
  <li><strong>我是店員，要接單和收款：</strong>看<a href="/article/daily-operations">每日接單與收款</a>。</li>
  <li><strong>我想自己安裝免費版：</strong>看<a href="/article/installation">安裝開源單機版</a>。</li>
</ul>

<h2>兩種版本</h2>
<table>
  <thead><tr><th></th><th>開源單機版</th><th>雲端版</th></tr></thead>
  <tbody>
    <tr><td>費用</td><td>免費，MIT 授權</td><td>依<a href="https://oupos.app/pricing">官網報價</a></td></tr>
    <tr><td>資料存放</td><td>你的 iPad</td><td>OUPOS 雲端</td></tr>
    <tr><td>網路</td><td>不需要。出單機要連店內網路</td><td>需要</td></tr>
    <tr><td>iPad 收銀、菜單、桌號與出單</td><td>有</td><td>有</td></tr>
    <tr><td>桌邊掃碼、線上外帶與外送</td><td>沒有</td><td>有</td></tr>
    <tr><td>會員、點數與優惠券</td><td>沒有</td><td>有</td></tr>
    <tr><td>線上付款</td><td>沒有，只記錄付款方式</td><td>LINE Pay（店家要自行申請）</td></tr>
    <tr><td>售完與庫存</td><td>手動切換售完</td><td>可設定數量，賣完自動售完</td></tr>
    <tr><td>報表</td><td>在 iPad 查看</td><td>在 iPad、商家後台或商家 App 查看</td></tr>
    <tr><td>備份</td><td>自行匯出 JSON 檔案</td><td>由 OUPOS 備份</td></tr>
  </tbody>
</table>
<p>實際功能依版本與方案而有所不同。兩種版本的資料不會互相同步。</p>

<h2>雲端版有哪些工具</h2>
<ul>
  <li><strong>iPad 收銀：</strong>店員點餐、接單、收款與出單。</li>
  <li><strong>商家後台：</strong>用電腦或手機瀏覽器打開 <a href="https://merchant.oupos.app">merchant.oupos.app</a>，設定菜單、付款、優惠券與人員。</li>
  <li><strong>商家 App：</strong>在 iPhone 上看訂單與報表、掃碼取餐，詳見<a href="/article/merchant-app">商家 App</a>。</li>
  <li><strong>線上點餐：</strong>顧客使用 <a href="https://order.oupos.app">order.oupos.app</a> 點外帶與外送。</li>
</ul>

<h2>與我們聯絡</h2>
<ul>
  <li>技術支援：<a href="mailto:support@oupos.app">support@oupos.app</a></li>
  <li>LINE 官方帳號：<a href="https://line.me/R/ti/p/@183fjvbn">@183fjvbn</a></li>
  <li>官方網站：<a href="https://oupos.app">oupos.app</a></li>
  <li>回報開源版問題：<a href="https://github.com/OUPOS/OUPOS-pos/issues">GitHub</a></li>
</ul>
<p>回報問題時，請不要附上密碼、付款金鑰或顧客個人資料。</p>
  `.trim(),
};
