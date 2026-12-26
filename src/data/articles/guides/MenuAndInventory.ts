export const MenuAndInventoryArticle = {
  id: 'menu-and-inventory',
  title: '菜單與售完管理',
  slug: 'menu-and-inventory',
  excerpt: '在 OUPOS 雲端版與開源單機版新增菜單、用 AI 整理菜單，以及設定商品售完。',
  category_id: 'guides',
  is_published: true,
  display_order: 2,
  sidebar_title: null as string | null,
  icon: null as string | null,
  created_at: '2026-11-16T19:30:00Z',
  updated_at: '2026-12-26T12:00:00Z',
  content: `
<h2>雲端版</h2>
<ul>
  <li><strong>新增與修改：</strong>到商家後台的「菜單管理」，或 iPad 管理畫面的菜單，設定分類、餐點、價格與選項。</li>
  <li><strong>匯入：</strong>在「菜單管理」選擇匯入菜單，上傳 JSON 檔案並檢查預覽，再按「確認匯入」。</li>
  <li><strong>售完：</strong>在 iPad 管理畫面的菜單打開商品的「售完」。售完的商品不能點，恢復供應時再關閉。</li>
</ul>

<h2>開源單機版</h2>
<h3>新增菜單</h3>
<ol>
  <li>前往「設定」，點選「菜單與配料」。</li>
  <li>建立分類。</li>
  <li>切換至「商品」，填寫名稱、價格與分類。</li>
  <li>有配料時，先新增配料群組，再新增配料、加價與適用商品。</li>
</ol>
<h3>用 AI 整理菜單</h3>
<ol>
  <li>在「菜單與配料」點選「AI 新增菜單」，複製提示詞。</li>
  <li>把提示詞與菜單交給你慣用的 AI 工具，產生 JSON。</li>
  <li>貼上或選擇 JSON 檔案，檢查品名與價格後匯入。</li>
</ol>
<p>OUPOS 不提供 AI 服務，也不會自動上傳你的菜單。大量匯入前，請先備份。</p>
<h3>售完</h3>
<p>前往「售完管理」，切換商品的供應狀態。單機版不會依售出數量自動扣庫存。</p>
  `.trim(),
};
