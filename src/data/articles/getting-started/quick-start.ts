import { bn, h2, h3, p, bullet, numbered, codeBlock, callout, codeGroup, tabs, accordion, step, cardGroup, divider, inlineLink } from '../../blocks';

export const quickStartArticle = {
  id: 'quick-start',
  title: '單機版快速開始',
  slug: 'quick-start',
  excerpt: 'OUPOS 開源單機版的第一次設定：管理員、菜單、員工、付款方式、桌號與出單機。',
  category_id: 'getting-started',
  is_published: false,
  display_order: 4,
  sidebar_title: null as string | null,
  icon: 'hugeicons:rocket-01' as string | null,
  created_at: '2026-11-16T19:30:00Z',
  updated_at: '2026-12-26T12:00:00Z',
  content: bn([
    callout('info', [
      { type: 'text', text: '本頁適用開源單機版。使用雲端版請看', styles: {} },
      inlineLink('雲端版快速開始', '/article/cloud-quick-start'),
    ]),
    h2('首次開啟 OUPOS'),
    numbered('填入您的商家名稱，這將會是出單的標題。'),
    numbered('註冊管理員帳戶'),

    h2('建立您的菜單'),
    callout('info', [
      { type: 'text', text: '想用 AI 建立菜單嗎？', styles: {} },
      inlineLink('查看步驟', '/article/menu-and-inventory'),
    ]),
    numbered('前往設定頁面'),
    numbered('點選「菜單與配料」'),
    numbered('建立一個菜單分類'),
    numbered('切換至商品，填寫商品名稱、價格以及所屬的分類。'),
    numbered('如該商品有配料，請切換至配料頁面，先新增配料群組，再新增配料。'),
    numbered('填寫配料名稱與加價，並選擇所屬分類與適用商品。'),

    
    h2('建立員工帳號'),
    numbered('前往設定頁面'),
    numbered('點選「員工帳號」'),
    numbered('建立使用者名稱與密碼即完成。'),

    h2('建立支付方式'),
    numbered('前往設定頁面'),
    numbered('點選「支付方式」'),
    numbered('建立支付方式名稱。'),

    h2('建立桌號'),
    numbered('前往設定頁面'),
    numbered('點選「桌號」'),
    numbered('建立桌號名稱。'),

    h2('設定出單機'),
    p('可使用 Xprinter 系列，以下以 Xprinter XP-Q90EC 為例。'),
    numbered('前往設定頁面'),
    numbered('點選「出單機」'),
    numbered('輸入出單機的 IP，TCP 連接埠填寫 9100，紙張選擇 58 mm。'),  

    accordion('單機版需要網際網路嗎？', '不需要。使用出單機時，iPad 要連接店內網路。營業資料不會上傳到 OUPOS。'),
  ]),
};
