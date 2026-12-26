export const cloudQuickStartArticle = {
  id: 'cloud-quick-start',
  title: '雲端版快速開始',
  slug: 'cloud-quick-start',
  excerpt: '店家開通 OUPOS 雲端版的步驟：建立 passkey、填寫店家資料、匯入菜單、設定 iPad 收銀機與線上點餐。',
  category_id: 'getting-started',
  is_published: true,
  display_order: 2,
  sidebar_title: null as string | null,
  icon: 'hugeicons:cloud' as string | null,
  created_at: '2026-12-26T12:00:00Z',
  updated_at: '2026-12-26T12:00:00Z',
  content: `
<p>雲端版由 OUPOS 開通。還沒有帳號時，請先<a href="mailto:support@oupos.app">聯絡我們</a>。</p>

<h2>一、開通帳號</h2>
<ol>
  <li>打開 OUPOS 寄出的開通信，按「開通商家帳號」。連結只能使用一次。</li>
  <li>按「建立 passkey」，用 Face ID、Touch ID 或裝置密碼確認。</li>
  <li>到 <a href="https://merchant.oupos.app">merchant.oupos.app</a> 用 passkey 登入。</li>
</ol>
<p>信件 App 內建的瀏覽器可能無法建立 passkey。遇到時，請複製信中的連結，貼到 Safari 或 Chrome。</p>

<h2>二、在商家後台設定</h2>
<ol>
  <li><strong>商家基本資料：</strong>填寫地址、電話、類別與營業時段。</li>
  <li><strong>菜單管理：</strong>新增分類、餐點、價格與選項，也可以匯入 JSON 菜單。</li>
  <li><strong>桌位與 QR：</strong>新增桌位，列印點餐 QR 碼。</li>
  <li><strong>付款方式：</strong>選擇要開放的付款方式。使用 LINE Pay 前，要先向 LINE Pay 申請並填入金鑰。</li>
  <li><strong>店長：</strong>有需要時，為每位店長建立自己的 passkey。</li>
</ol>

<h2>三、設定 iPad 收銀機</h2>
<ol>
  <li>打開 iPad 上的 OUPOS，按「管理員登入」。</li>
  <li>按「設為收銀機」。</li>
  <li>到「收銀密碼」新增店員，設定 6 位數密碼。</li>
  <li>到「接單出單」輸入出單機的 IP，連接埠通常是 9100。</li>
  <li>登出管理員，由店員選擇名字、輸入密碼並開班。</li>
</ol>
<p>請允許「通知」與「區域網路」。沒有開啟通知時，iPad 鎖定後不會為新訂單響鈴；沒有開啟區域網路時，無法出單。</p>

<h2>四、開放線上點餐</h2>
<ol>
  <li>到商家後台的「線上點餐設定」，設定接單方式、外帶與外送。</li>
  <li>先用自己的手機送出一筆測試訂單，確認 iPad 會響鈴並出單。</li>
  <li>到「外帶點餐連結」取得網址與 QR 碼。</li>
  <li>想出現在 OUPOS 首頁或 Google 時，到「商家基本資料」開啟上架。</li>
</ol>
<p><strong>沒有開啟自動接單時，店家要在 10 分鐘內回覆，否則訂單會自動取消。</strong>已用 LINE Pay 付款的訂單會申請退款。</p>

<h2>常見問題</h2>
<h3>店員忘記密碼或被鎖住</h3>
<p>連續輸入錯誤 5 次會鎖定 15 分鐘。管理員可以在 iPad 的「收銀密碼」解鎖或重新設定。</p>
<h3>手機可以看報表嗎？</h3>
<p>可以。用手機瀏覽器登入商家後台，就能查看營業報表與訂單。</p>
<h3>沒有網路可以使用嗎？</h3>
<p>雲端版需要網路。請準備網路中斷時的接單與收款方式。</p>
  `.trim(),
};
