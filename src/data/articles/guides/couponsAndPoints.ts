export const couponsAndPointsArticle = {
  id: 'coupons-and-points',
  title: '優惠券與點數設定',
  slug: 'coupons-and-points',
  excerpt: '店家在商家後台設定會員點數、建立優惠券，並用電話、自動發送或代碼送給顧客。',
  category_id: 'guides',
  is_published: true,
  display_order: 4,
  sidebar_title: null as string | null,
  icon: 'hugeicons:coupon-01' as string | null,
  created_at: '2026-12-30T12:00:00Z',
  updated_at: '2026-12-30T12:00:00Z',
  content: `
<p>本頁適用雲端版，在<a href="https://merchant.oupos.app">商家後台</a>的「會員優惠」設定。優惠券與點數由整個品牌的所有分店共用。</p>

<h2>設定點數</h2>
<ol>
  <li>到「點數設定」，開啟點數功能。</li>
  <li>設定消費多少元得 1 點、點數有效天數，以及幾點折 1 元。</li>
  <li>需要時，設定每筆最多折抵多少，或排除不給點數的餐點。</li>
</ol>
<p>儲存後馬上生效。關閉點數功能時，會員已有的點數會保留，但不能再得點或折抵。</p>

<h2>建立優惠券</h2>
<ol>
  <li>到「優惠券」按「新增優惠券」。</li>
  <li>選擇種類：折固定金額、打折、免費送指定餐點，或指定餐點優惠。</li>
  <li>設定最低消費、期限、數量與適用分店。</li>
  <li>確認內容後建立。</li>
</ol>
<p><strong>建立後不能修改內容。</strong>要更改時，請複製成新的一張，再停止舊的。</p>

<h2>送給顧客</h2>
<p>建立後，顧客還不會拿到。請到「發送優惠券」選擇方式：</p>
<ul>
  <li><strong>用電話號碼：</strong>一次送一張給一位會員。對方要先加入會員，系統不會傳簡訊通知。</li>
  <li><strong>自動發送：</strong>送給新會員、快生日的會員，或單筆消費達到金額的會員。生日券在生日前 7 天送出，顧客要先填寫生日滿 30 天。</li>
  <li><strong>用點數換：</strong>讓顧客自己用點數換優惠券。</li>
  <li><strong>用代碼領取：</strong>使用系統產生的 10 碼，或自訂 7 到 20 個英文字母或數字。代碼只會顯示一次，請先複製保存。</li>
</ul>
<p>自動發送或使用代碼時，建議設定發送總量，避免發出太多。生日券每年重複送時，不要把每位會員的上限設為 1 張。</p>

<h2>停止優惠</h2>
<ul>
  <li><strong>停止發送：</strong>不再發出新的，顧客已經領到的仍然可以使用。</li>
  <li><strong>全部停用：</strong>不再發出，已經領到的也暫時不能使用，之後可以恢復。</li>
</ul>
  `.trim(),
};
