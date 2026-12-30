export const cloudQuickStartArticle = {
  id: 'cloud-quick-start',
  title: '雲端版快速開始',
  slug: 'cloud-quick-start',
  excerpt: '店家開通 OUPOS 雲端版的步驟：建立 passkey、填寫店家資料、匯入菜單、設定人員與 iPad 收銀機，並開放線上點餐。',
  category_id: 'getting-started',
  is_published: true,
  display_order: 2,
  sidebar_title: null as string | null,
  icon: 'hugeicons:cloud' as string | null,
  created_at: '2026-12-26T12:00:00Z',
  updated_at: '2026-12-30T12:00:00Z',
  content: `
<p>雲端版由 OUPOS 開通。還沒有帳號時，請先<a href="mailto:support@oupos.app">聯絡我們</a>。</p>

<h2>一、開通帳號</h2>
<ol>
  <li>打開 OUPOS 寄出的開通信，按「開通商家帳號」。連結有期限，而且只能使用一次。</li>
  <li>按「建立 passkey」，用 Face ID、Touch ID 或裝置密碼確認。</li>
  <li>到 <a href="https://merchant.oupos.app">merchant.oupos.app</a>，按「使用 passkey 登入」。</li>
</ol>
<p>信件 App 內建的瀏覽器可能無法建立 passkey。遇到時，請複製信中的連結，貼到 Safari 或 Chrome。</p>
<p>建議到「我的帳號」，在另一台自己的裝置再新增一把 passkey。其中一台遺失時，還能登入。</p>

<h2>二、在商家後台設定</h2>
<ol>
  <li><strong>商家基本資料：</strong>填寫分店名稱、電話、地址、類別、營業時段與商家 logo。</li>
  <li><strong>菜單管理：</strong>新增分類、餐點、價格與選項，或匯入菜單檔。做法見<a href="/article/menu-and-inventory">菜單與售完管理</a>。</li>
  <li><strong>付款方式：</strong>選擇 iPad 與線上要開放的付款方式。使用 LINE Pay 前，要先向 LINE Pay 申請。iPad 掃碼和線上付款是兩組不同的金鑰，要分別填入。</li>
  <li><strong>桌位與 QR：</strong>新增桌位，列印點餐 QR 碼。想讓顧客隨時掃碼點餐，請開啟「未開桌也能點餐」。</li>
  <li><strong>店長與店員：</strong>需要時，為每個人建立自己的 passkey。</li>
</ol>
<h3>店長和店員的差別</h3>
<ul>
  <li><strong>店長：</strong>可以管理這家分店的訂單、退款、菜單、桌位、報表與收銀，不能新增人員或看付款金鑰。</li>
  <li><strong>店員：</strong>用 passkey 登入商家 App，只能看這家分店今天的訂單，不能退款，也看不到報表與會員。</li>
</ul>
<p>新增 passkey 時，請本人在旁邊，用自己的手機掃描畫面上的 QR 碼。兩台裝置都要開啟藍牙。</p>

<h2>三、設定 iPad 收銀機</h2>
<ol>
  <li>打開 iPad 上的 OUPOS，按「管理員登入」。</li>
  <li>按「設為收銀機」。</li>
  <li>到「收銀密碼」新增店員，設定 6 位數密碼。</li>
  <li>到「接單出單」輸入出單機的 IP，連接埠通常是 9100，再按「儲存並測試列印」。請在路由器把出單機設成固定 IP。</li>
  <li>登出管理，由店員選擇名字、輸入密碼，再輸入錢櫃金額開始收銀。</li>
</ol>
<p>請允許「通知」與「區域網路」。沒有開啟通知時，iPad 鎖定後不會為新訂單響鈴；沒有開啟區域網路時，無法出單。</p>

<h2>四、開放線上點餐</h2>
<ol>
  <li>到商家後台的「線上點餐設定」，開啟線上點餐，選擇是否自動接單。</li>
  <li>在同一頁設定外帶、備餐時間，以及能不能取餐時才付款。</li>
  <li>要外送時，再設定出發地址、各距離的運費、最低消費與免運金額。外送由店裡自己的人員送。</li>
  <li>先用自己的手機送出一筆測試訂單，確認 iPad 會響鈴並出單。</li>
  <li>到「外帶點餐連結」取得網址與 QR 碼。</li>
</ol>
<p><strong>沒有開啟自動接單時，店家要在 10 分鐘內回覆，否則訂單會自動取消。</strong>已用 LINE Pay 付款的訂單會申請全額退款。接單方式見<a href="/article/daily-operations">每日接單與收款</a>。</p>

<h2>五、讓顧客找到你的店</h2>
<p>到「商家基本資料」的「上架」，開啟「顯示在 OUPOS 首頁」或「讓 Google 搜尋到這家店」。基本資料要先填完整。</p>
<ul>
  <li>OUPOS 首頁只顯示有開放線上外帶的分店。</li>
  <li>Google 通常要幾天到幾週才會出現。關閉後，也要過一段時間才會移除。</li>
</ul>
<p>你也可以設定「店家宣傳圖」與「店家通知」。通知會在顧客打開店家頁面時跳出，適合公告店休或提早打烊。</p>

<h2>常見問題</h2>
<h3>店員忘記密碼或被鎖住</h3>
<p>連續輸入錯誤 5 次會鎖定 15 分鐘。管理員可以在 iPad 的「收銀密碼」解鎖或重新設定。</p>
<h3>手機可以看報表嗎？</h3>
<p>可以。用手機瀏覽器登入商家後台，或使用<a href="/article/merchant-app">商家 App</a>。</p>
<h3>沒有網路可以使用嗎？</h3>
<p>雲端版需要網路。請準備網路中斷時的接單與收款方式。</p>
<h3>iPad 自己登出了</h3>
<p>為了安全，收銀畫面閒置 30 分鐘、管理畫面閒置 15 分鐘會自動登出。重新輸入密碼或登入就能繼續。</p>
  `.trim(),
};
