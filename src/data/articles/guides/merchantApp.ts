export const merchantAppArticle = {
  id: 'merchant-app',
  title: '商家 App',
  slug: 'merchant-app',
  excerpt: '用 iPhone 查看 OUPOS 訂單與報表、掃碼取餐、更新外送進度、退款、設定售完與暫停線上點餐。',
  category_id: 'guides',
  is_published: true,
  display_order: 3,
  sidebar_title: null as string | null,
  icon: 'hugeicons:smart-phone-01' as string | null,
  created_at: '2026-12-30T12:00:00Z',
  updated_at: '2026-12-30T12:00:00Z',
  content: `
<p>「OUPOS 商家」是給雲端版店家使用的 iPhone App。<strong>目前正在準備 App Store 上架</strong>，開放下載後會更新本頁。在那之前，可以用手機瀏覽器登入<a href="https://merchant.oupos.app">商家後台</a>。</p>

<h2>登入</h2>
<p>按「使用通行密鑰登入」，和商家後台使用同一把 passkey。店員請先由負責人在商家後台的「店長與店員」新增，再用自己的 iPhone 建立 passkey。</p>
<p>管理多家店時，可以登入多個帳號再切換，資料不會混在一起。</p>

<h2>各頁可以做什麼</h2>
<ul>
  <li><strong>今日：</strong>查看訂單、付款方式與取餐時間，也能用會員手機、訂單號碼或末三碼查詢。</li>
  <li><strong>報表：</strong>查看單日或一段期間的營業額、收款方式、點數與優惠券。</li>
  <li><strong>會員：</strong>查看會員與訂單紀錄，調整點數或發送優惠券。</li>
  <li><strong>優惠券：</strong>建立優惠券，設定發送方式。</li>
  <li><strong>店家：</strong>設定營業與公休時間、店家通知、商品售完，或暫停線上點餐。</li>
</ul>
<p>看得到的功能依你的權限而定。店員只會看到今天的訂單。</p>

<h2>掃碼取餐</h2>
<ol>
  <li>在「今日」按「掃碼」，對準顧客手機上的取餐 QR 碼。</li>
  <li>還沒付款時，先收現金，再選擇現金要放回哪一台 iPad 的錢櫃。要有開班中的 iPad 才能收現金。</li>
  <li>按下確認後，訂單會記為已收款並完成取餐。</li>
</ol>

<h2>外送</h2>
<ol>
  <li>打開訂單，查看顧客的電話與地址，可以直接撥打電話或打開 Google 地圖。</li>
  <li>出發時按「已出發」，送到時按「已送達」。</li>
  <li>交給顧客時，掃描顧客的取餐 QR 碼，完成取餐。</li>
</ol>

<h2>退款與取消</h2>
<p>有權限的人可以打開訂單辦理退款、取消訂單，或核准 iPad 送出的申請。現金付款的部分要在 iPad 上退款，錢櫃的帳才會對。刷卡付款的，還要在刷卡機上退款。</p>

<h2>暫停線上點餐</h2>
<p>忙不過來時，到「店家」按「暫停線上點餐」。顧客不能掃桌上的 QR 點餐，也不能點外帶或外送，直到你按「恢復線上點餐」。已經送出的訂單不受影響。</p>

<h2>顧客沒有來取餐</h2>
<p>有權限的人可以在訂單按「標記未取餐」。標記不會退款，也不會取消訂單。標錯或顧客後來有來拿時，可以取消標記。</p>
<p>多次未取餐會暫停顧客的線上點餐，請確認後再標記。</p>

<h2>手機遺失</h2>
<p>請立刻用另一台裝置登入商家後台，到「我的帳號」移除那台裝置的 passkey。店長或店員的手機遺失時，請負責人到「店長與店員」移除。無法登入時，請<a href="mailto:support@oupos.app">聯絡我們</a>。</p>
  `.trim(),
};
