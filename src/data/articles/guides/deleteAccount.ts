/** App 與點餐網站的審查、說明可能連到 /article/delete-account，網址不可改。 */
export const deleteAccountArticle = {
  id: 'delete-account',
  title: '刪除帳號',
  slug: 'delete-account',
  excerpt: '如何刪除 OUPOS 線上點餐帳號、店家帳號，以及開源單機版 iPad 上的帳號與資料。',
  category_id: 'guides',
  is_published: true,
  display_order: 6,
  sidebar_title: null as string | null,
  icon: null as string | null,
  created_at: '2026-11-16T19:30:00Z',
  updated_at: '2026-12-30T12:00:00Z',
  content: `
<h2>線上點餐帳號（顧客）</h2>
<ol>
  <li>登入 <a href="https://order.oupos.app">order.oupos.app</a> 或 OUPOS 點餐 App。</li>
  <li>到「會員中心」的「我的資料」。</li>
  <li>在頁面下方選擇「刪除帳號」，依畫面確認。</li>
</ol>
<p><strong>送出後，帳號立刻鎖定，所有裝置都會登出。資料會在 7 天後刪除，刪除後無法復原。</strong></p>
<ul>
  <li>你在各店家的點數與優惠券會一併失去。</li>
  <li>如果有未完成的訂單，刪除可能會延後。</li>
  <li>想在 7 天內取消，請用通知中的客服代碼<a href="mailto:support@oupos.app">聯絡我們</a>。</li>
  <li>帳號沒有已驗證的手機或 Email 時，我們無法通知你。客服代碼只會在點餐網站送出後的畫面顯示一次，請截圖或抄下來。從 iPhone App 申請時不會顯示代碼；想保留取消的機會，請改用點餐網站申請。</li>
  <li>訂單、付款與退款紀錄會依法保存，但不再連結到你的 Email、手機與姓名。</li>
</ul>
<p>無法登入時，請寄信到 <a href="mailto:support@oupos.app">support@oupos.app</a>。我們會先確認你的身分。</p>
<h3>只想退出一家店</h3>
<p>不用刪除帳號。到「會員中心」的「加入的商家」，選擇店家後按「退出這家店」。</p>

<h2>雲端版店家帳號</h2>
<ul>
  <li><strong>店長，或使用商家 App 的店員：</strong>請負責人到商家後台的「店長與店員」取消。取消後，這個人不能再登入。</li>
  <li><strong>iPad 收銀的店員：</strong>請管理員到 iPad 的「收銀密碼」停用。</li>
  <li><strong>整個店家：</strong>請負責人寄信到 <a href="mailto:support@oupos.app">support@oupos.app</a>。終止前，請先完成訂單與退款，並提出需要匯出的資料。</li>
</ul>

<h2>開源單機版</h2>
<ul>
  <li><strong>員工帳號：</strong>管理員到「設定」的「員工帳號」刪除。</li>
  <li><strong>營業資料：</strong>需要保留時，先到「設定」的「備份還原」匯出，再刪除 App。</li>
  <li><strong>管理員帳號：</strong>目前沒有單獨刪除的功能。刪除 App 後，帳號資料可能仍保留在 iPadOS 鑰匙圈。需要協助時，請<a href="mailto:support@oupos.app">聯絡我們</a>。</li>
</ul>
<p>資料只存在你的 iPad，我們無法從遠端刪除或救回。</p>

<p>各類資料的保存期間，請見<a href="/article/privacy">隱私權政策</a>。</p>
  `.trim(),
};
