export const onlineOrderingArticle = {
  id: 'online-ordering',
  title: '線上點餐與會員',
  slug: 'online-ordering',
  excerpt: '顧客使用 OUPOS 桌邊掃碼、線上外帶與外送、LINE Pay、會員條碼、點數與優惠券的說明。',
  category_id: 'guides',
  is_published: true,
  display_order: 1,
  sidebar_title: null as string | null,
  icon: 'hugeicons:shopping-cart-01' as string | null,
  created_at: '2026-12-26T12:00:00Z',
  updated_at: '2026-12-28T11:03:00Z',
  content: `
<h2>桌邊掃碼點餐</h2>
<ol>
  <li>掃描桌上的 QR code，不需要登入。</li>
  <li>選擇餐點與選項，確認桌號與金額後送出。</li>
  <li>依畫面選擇到櫃檯付款，或使用店家開放的 LINE Pay。</li>
</ol>

<h2>外帶與外送</h2>
<ol>
  <li>到 <a href="https://order.oupos.app">order.oupos.app</a> 選擇店家。</li>
  <li>登入並驗證手機號碼。</li>
  <li>選擇餐點、時間與付款方式。外送要先查詢地址能否送達與運費。</li>
  <li>送出後，在訂單頁查看進度。外帶取餐時，出示取餐 QR code 或訂單編號。</li>
</ol>
<p>只有部分店家提供外帶、外送或 LINE Pay，以畫面為準。</p>

<h2>會員條碼、點數與優惠券</h2>
<p>在「會員中心」打開「會員條碼」，讓店員掃描，就能把店內消費記到你的帳號。條碼會定時更新，請不要截圖給別人使用。點數與優惠券只能在發送的店家使用。</p>

<h2>常見問題</h2>
<h3>訂單一直沒有回覆</h3>
<p>店家在 10 分鐘內沒有接單時，訂單會自動取消。已用 LINE Pay 付款的訂單，系統會申請全額退款。</p>
<h3>已經付款，畫面還在「確認中」</h3>
<p>請不要重複付款。稍後重新打開訂單頁；仍未更新時，請聯絡店家或我們。</p>
<h3>可以取消訂單嗎？</h3>
<p>等待付款的訂單可以在訂單頁取消。有指定取餐或送達時間的訂單，在店家接單前，訂單頁有「取消訂單」按鈕時，也可以取消；已用 LINE Pay 付款的會全額退款。選「盡快」的訂單，或店家已接的訂單，請直接聯絡店家。</p>
<h3>餐點有問題</h3>
<p>請先聯絡店家。無法解決時，請把店名與訂單編號寄到 <a href="mailto:support@oupos.app">support@oupos.app</a>。</p>
<h3>Google、Apple 或 LINE 登入後，看不到以前的訂單</h3>
<p>你可能有另一個帳號。先登入主要帳號，再到「我的資料」綁定另一種登入方式。畫面提供合併時，請確認內容後再繼續，因為合併後無法復原。</p>
<h3>不想讓店家看到我的資料</h3>
<p>到「會員中心」的「加入的商家」，選擇店家後按「退出這家店」。詳見<a href="/article/privacy">隱私權政策</a>。</p>
  `.trim(),
};
