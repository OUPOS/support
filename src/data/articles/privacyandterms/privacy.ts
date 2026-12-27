/**
 * 所有 OUPOS 產品共用的隱私權政策。order.oupos.app、OUPOS 點餐 App 都連到 /article/privacy，網址不可改。
 * 內容要和實際的資料處理一致：功能改變蒐集、提供對象或保存期間時，同時更新本頁與日期。
 */
export const privacyArticle = {
  id: 'privacy',
  title: '隱私權政策',
  slug: 'privacy',
  excerpt: 'OUPOS 線上點餐、點餐 App、iPad 收銀、商家後台與開源單機版如何蒐集、使用、提供、保存與刪除資料。',
  category_id: 'privacy-and-terms',
  is_published: true,
  display_order: 1,
  sidebar_title: null as string | null,
  icon: 'hugeicons:shield-check-01' as string | null,
  created_at: '2026-11-16T19:30:00Z',
  updated_at: '2026-12-27T12:00:00Z',
  content: `
<p><strong>最後更新：2026 年 12 月 27 日</strong></p>
<p>OUPOS（以下稱「我們」）重視你的個人資料。本政策依《個人資料保護法》，說明我們蒐集哪些資料、如何使用、提供給誰、保存多久，以及你有哪些權利。</p>
<blockquote><p><strong>重點</strong></p>
<p>我們不販售個人資料，不投放廣告，也不使用廣告追蹤。</p>
<p>桌邊掃碼點餐不用登入，也不要求姓名或電話。</p>
<p>你加入的店家可以看到你的姓名與手機號碼。你可以隨時撤回。</p>
<p>開源單機版的營業資料只存在你的 iPad，不會傳給我們。</p></blockquote>

<h2>一、適用範圍</h2>
<table><thead><tr><th>產品</th><th>使用者</th><th>請看</th></tr></thead><tbody>
<tr><td>線上點餐網站（order.oupos.app）、iPhone「OUPOS 點餐」App 與輕巧 App（App Clip）</td><td>顧客</td><td>第三至五節</td></tr>
<tr><td>雲端版 iPad 收銀 App、商家後台網站（merchant.oupos.app）、iPhone「OUPOS 商家」App</td><td>店家與店員</td><td>第六節</td></tr>
<tr><td>開源單機版 iPad App</td><td>自行安裝的店家</td><td>第七節</td></tr>
</tbody></table>
<p>其他各節適用所有產品。LINE Pay、Google、Apple、LINE 等第三方服務，依它們自己的政策處理資料。店家在 OUPOS 以外自行蒐集的資料，由該店家負責。</p>

<h2>二、誰在處理你的資料</h2>
<ul>
<li><strong>OUPOS</strong>：負責你的 OUPOS 帳號、登入與平台的運作。聯絡方式：<a href="mailto:support@oupos.app">support@oupos.app</a>。</li>
<li><strong>你點餐或加入的店家</strong>：對自己的訂單、會員與店員資料負責。我們依店家使用的服務，代為保存與處理這些資料。</li>
</ul>
<p>蒐集的特定目的包括：契約、類似契約或其他法律關係事務；消費者、客戶管理與服務；網路購物及其他電子商務服務；資通安全與管理。</p>

<h2>三、顧客：我們蒐集的資料與用途</h2>
<table><thead><tr><th>情況</th><th>資料</th><th>用途</th></tr></thead><tbody>
<tr><td>註冊與登入</td><td>Email、密碼（只保存無法還原的雜湊值）、passkey 公開金鑰；使用 Google、Apple 或 LINE 登入時，該服務提供的帳號識別碼與 Email</td><td>建立帳號、確認身分</td></tr>
<tr><td>驗證手機</td><td>手機號碼、簡訊驗證碼</td><td>確認號碼屬於你、加入店家、通知重要的帳號異動</td></tr>
<tr><td>會員中心</td><td>你選填的姓名、常用地址、最愛店家</td><td>方便點餐與管理自己的資料</td></tr>
<tr><td>加入店家</td><td>姓名、手機號碼、同意與撤回的紀錄</td><td>聯絡取餐、累積點數、提供該店的會員優惠</td></tr>
<tr><td>生日</td><td>你選填的生日月日</td><td>在你加入的店家提供生日優惠；店家看不到你的生日</td></tr>
<tr><td>點餐</td><td>分店、桌位、餐點、選項、備註、金額、取餐時間、訂單狀態</td><td>處理訂單、客服與帳務</td></tr>
<tr><td>外送</td><td>收件人、送餐地址、地址備註、手機號碼、運費、出發與送達時間</td><td>計算能否外送與運費、送餐、聯絡你</td></tr>
<tr><td>LINE Pay 付款</td><td>付款與退款的金額、狀態與交易編號</td><td>收款、退款、對帳</td></tr>
<tr><td>點數、優惠券與會員條碼</td><td>點數異動、優惠券領取與使用紀錄、條碼使用紀錄</td><td>提供會員優惠、把店內消費記到你的帳號</td></tr>
<tr><td>線上訂單未取餐</td><td>商家標記未取餐的訂單與時間；由已驗證的手機號碼與 Email 算出的比對碼（以我們保管的金鑰計算，不含號碼或 Email 本身）</td><td>判斷是否暫停線上點餐，防止濫用</td></tr>
<tr><td>使用網站或 App</td><td>IP 位址、登入時間與方式、裝置與連線資訊、操作與錯誤紀錄</td><td>維護安全、防止濫用、排除問題</td></tr>
</tbody></table>
<ul>
<li><strong>未登入的桌邊點餐</strong>：不要求姓名、電話或帳號，只處理餐點、桌位、備註、付款狀態與必要的連線資訊。</li>
<li><strong>我們不會取得</strong>：信用卡號碼、LINE Pay 密碼、Google／Apple／LINE 的密碼，以及指紋或臉部資料。</li>
<li><strong>Google 或 LINE 的大頭貼</strong>：在 iPhone App 登入時，照片只存在那支 iPhone，不會存到我們的伺服器。登出後刪除。</li>
<li><strong>LINE 提供的 Email</strong>：只顯示給你自己看，不會用來寄送安全通知。</li>
<li><strong>備註</strong>：請不要填寫身分證字號、病歷等與點餐無關的敏感資料。需要告知過敏時，請只寫必要的內容，並直接向店員確認。</li>
</ul>
<h3>合併帳號</h3>
<p>你綁定的 Google、Apple 或 LINE 如果已經有另一個 OUPOS 帳號，你可以在確認後合併。訂單、點數、優惠券、最愛店家、地址、加入的店家與登入方式會移到目前的帳號，舊帳號會登出並停止使用。合併後無法復原。兩個帳號綁定不同手機號碼時，不能合併。</p>

<h2>四、顧客：店家看得到什麼</h2>
<ul>
<li><strong>訂單</strong>：接單的店家會看到訂單內容與備註。會員的線上訂單，也會讓店家知道是哪位會員。</li>
<li><strong>外送</strong>：該筆訂單的店家會看到收件人、手機號碼、送餐地址與地址備註。</li>
<li><strong>你加入的店家</strong>：可以看到你的姓名與手機號碼，以及你在該店的點數、優惠券與消費。你在會員中心更改姓名後，這些店家會看到新的姓名。</li>
<li><strong>只有你看得到</strong>：最愛店家、常用地址，以及你在其他店家的訂單。你用常用地址點外送時，該筆訂單的店家才會收到那個地址。</li>
</ul>
<h3>加入店家的三種方式</h3>
<ol>
<li><strong>個別加入</strong>：你在該店的頁面按下「同意並加入」。</li>
<li><strong>自動加入</strong>：你曾經勾選並同意「自動加入店家會員」。之後在新的店家出示會員條碼或以會員身分點餐時，會自動成為該店會員。同意畫面寫明時，也包括把你以前在店裡用同一個手機號碼建立的會員接上你的帳號；那家店會因此知道你有 OUPOS 帳號，沒有這種紀錄的店不會知道。我們不會預先勾選；沒去過的店家看不到你的資料。</li>
<li><strong>在店內加入</strong>：店員告知用途後，用你提供的手機號碼與姓名登記。</li>
</ol>
<h3>停止或撤回</h3>
<ul>
<li><strong>停止自動加入</strong>：到會員中心的「加入的商家」。已經加入的店家不受影響。</li>
<li><strong>撤回對一家店的同意</strong>：到該店的會員頁。撤回後，店家不能再透過 OUPOS 查看你的姓名與手機號碼，你也不能再使用該店的會員功能，除非重新加入。已經成立的訂單仍是該店的交易紀錄。</li>
</ul>
<h3>店內消費與歷史訂單</h3>
<p>你在店內出示會員條碼，或請店員輸入你的手機號碼時，店員會看到你的姓名與號碼，那筆消費也會出現在你的歷史訂單。註冊前用同一個手機號碼累積的消費，會在你驗證號碼並加入該店後出現。如果看到不是自己的消費，請聯絡我們。</p>

<h2>五、顧客：Cookie 與裝置上的資料</h2>
<ul>
<li><strong>登入 cookie</strong>：讓網站維持登入，最長 90 天，登出後失效。</li>
<li><strong>瀏覽器儲存空間</strong>：記住看過的分店、尚未送出的餐點，以及未完成的下單或付款，避免重複下單。未登入點餐時，也用來在同一個瀏覽器查看訂單。</li>
<li><strong>iPhone App 與輕巧 App</strong>：在 iPhone 上保存同類資料，登入憑證則存在 iOS 鑰匙圈。</li>
<li><strong>真人驗證</strong>：Cloudflare Turnstile 會檢查瀏覽器資訊，阻擋自動程式。</li>
</ul>
<p>我們只使用提供服務所需的項目。如果停用必要的 cookie，你將無法在網站登入。</p>

<h2>六、店家與店員：雲端版的資料</h2>
<table><thead><tr><th>資料</th><th>用途</th></tr></thead><tbody>
<tr><td>店家名稱、地址、電話、類別、營業時段、logo、宣傳圖、通知與菜單</td><td>點餐、收銀，以及在點餐網站公開顯示</td></tr>
<tr><td>負責人、店長與店員的姓名、角色、權限；負責人的 Email</td><td>登入、權限管理、安全通知</td></tr>
<tr><td>passkey 公開金鑰、收銀密碼（只保存無法還原的雜湊值）、登入中的裝置</td><td>確認身分</td></tr>
<tr><td>訂單、收款、退款、班別、現金收支、日結、會員、點數與優惠券</td><td>營運、對帳與報表</td></tr>
<tr><td>LINE Pay 等付款服務的商店金鑰</td><td>代店家向付款服務請款與退款。金鑰以加密方式保存</td></tr>
<tr><td>收銀機的裝置識別資料與推播代碼</td><td>確認是已登錄的 iPad、通知新訂單</td></tr>
<tr><td>操作紀錄（操作人、時間、項目、部分 IP 位址）</td><td>安全、稽核與爭議處理</td></tr>
</tbody></table>
<ul>
<li><strong>公開資料</strong>：店家選擇上架後，名稱、地址、電話、營業時段、菜單與圖片會顯示在 OUPOS 首頁，也可能被 Google 等搜尋引擎收錄。</li>
<li><strong>iPad 權限</strong>：相機用來掃會員條碼與取餐碼；區域網路用來連接出單機；加入照片用來儲存桌號 QR 碼；通知用來提醒新訂單。你可以在 iPadOS 的「設定」關閉。</li>
<li><strong>Face ID</strong>：由 Apple 系統處理。我們只收到驗證結果，不會取得臉部資料。</li>
<li><strong>推播</strong>：新訂單通知經由 Apple 傳送，只顯示桌號或訂單類型，不含餐點、金額或顧客身分。</li>
<li><strong>我們的人員</strong>：只有在客服、帳務或安全需要時，經授權的人員才能在限定範圍與時間內查看店家資料。店家可以在商家後台的「平台存取紀錄」查看。</li>
</ul>
<p>店家應告知店員與顧客資料的用途，並只蒐集營運需要的資料。</p>

<h2>七、開源單機版 iPad App</h2>
<p>開源單機版不連接 OUPOS 雲端，也不需要 Google、Apple、LINE 或 Email 登入。</p>
<ul>
<li><strong>存在哪裡</strong>：菜單、訂單、報表與設定存在 iPad 本機；管理員與員工帳號存在 iPadOS 鑰匙圈，密碼只保存加鹽的衍生值。我們無法從遠端查看或刪除。</li>
<li><strong>出單</strong>：開啟出單機後，訂單內容會透過店內區域網路傳到你設定的出單機。</li>
<li><strong>AI 菜單匯入</strong>：App 不會呼叫 AI 服務。你自行上傳到 ChatGPT、Claude、Gemini 等服務的內容，依該服務的政策處理。</li>
<li><strong>備份</strong>：JSON 備份檔包含訂單與備註，不包含帳號密碼。請自行妥善保管。</li>
<li><strong>刪除</strong>：刪除 App 通常會移除營業資料，但鑰匙圈資料、裝置備份與你另外匯出的檔案可能仍然存在。</li>
</ul>
<p>他人修改或自行架設的版本，由該版本的提供者負責。</p>

<h2>八、協助我們提供服務的廠商</h2>
<table><thead><tr><th>廠商</th><th>用途</th><th>接觸的資料</th></tr></thead><tbody>
<tr><td>Cloudflare</td><td>網站傳輸、防護與真人驗證</td><td>IP 位址、瀏覽器與連線資訊</td></tr>
<tr><td>主機供應商</td><td>存放系統、資料庫與圖片</td><td>本政策所列的雲端資料</td></tr>
<tr><td>Brevo</td><td>寄送 Email 與簡訊</td><td>Email、手機號碼、訊息內容</td></tr>
<tr><td>LINE Pay</td><td>線上付款與退款</td><td>訂單編號、金額與交易資料</td></tr>
<tr><td>Google 地圖</td><td>查詢外送地址與行車距離</td><td>送餐地址與店家出發地址，不含你的姓名、手機或帳號</td></tr>
<tr><td>Google、Apple、LINE</td><td>你選擇用它們登入時確認身分</td><td>登入所需的資料</td></tr>
<tr><td>Apple</td><td>iPad 推播、確認 App 與裝置</td><td>推播代碼、裝置驗證資料、通知文字</td></tr>
<tr><td>Have I Been Pwned</td><td>檢查新密碼是否出現在已知的外洩清單</td><td>密碼雜湊值的前 5 碼，無法還原密碼，也不含你的身分</td></tr>
</tbody></table>
<p>法院或主管機關依法要求時，我們也可能在必要範圍內提供資料。</p>
<h3>Google 使用者資料</h3>
<p>我們透過 Google 登入取得的資料，只用於登入、辨識帳號與顯示你的帳號資訊，不會用於廣告、不會出售，也不會用於無關的用途。我們對這些資料的使用與移轉，遵守 <a href="https://developers.google.com/terms/api-services-user-data-policy">Google API Services User Data Policy</a>，包括 Limited Use 的規定。你可以在 <a href="https://myaccount.google.com/connections">Google 帳戶的第三方連結</a>移除授權；這不會同時刪除你的 OUPOS 帳號。</p>

<h2>九、使用地區與方式</h2>
<p>我們的主機位於美國，上述廠商也可能在其他國家或地區處理資料，所以你的資料會傳輸到臺灣以外。資料以自動化系統處理；客服、帳務或安全調查需要時，由獲授權的人員處理。</p>

<h2>十、保存多久</h2>
<table><thead><tr><th>資料</th><th>保存期間</th></tr></thead><tbody>
<tr><td>顧客帳號、登入方式、手機號碼、姓名與會員資料</td><td>到你刪除帳號為止</td></tr>
<tr><td>常用地址、最愛店家</td><td>到你移除或刪除帳號為止</td></tr>
<tr><td>購物車</td><td>最後一次更新後 24 小時</td></tr>
<tr><td>外送的收件人、手機、地址與備註</td><td>送達後 30 天；沒有標示送達的最久 60 天。查詢運費用的地址最久 3 天</td></tr>
<tr><td>訂單、付款與退款紀錄</td><td>依稅務、會計等法令要求的期間。刪除帳號後，不再連結到你的 Email、手機與姓名（未取餐標記的比對碼除外，見下列），你寫的備註也會清除</td></tr>
<tr><td>未登入點餐的查看憑證與備註</td><td>下單後 7 天</td></tr>
<tr><td>已處理的 Email 與簡訊通知紀錄</td><td>30 天</td></tr>
<tr><td>店家與店員的營運資料</td><td>店家使用服務期間，以及結束後依法或處理爭議所需的期間</td></tr>
<tr><td>系統操作紀錄</td><td>儲存空間達到上限後，由新的紀錄覆蓋</td></tr>
<tr><td>未取餐標記的比對碼</td><td>第一次標記後 2 年；商家取消標記時立即刪除比對碼。刪除帳號後仍保留到期滿，避免以重新註冊規避暫停</td></tr>
<tr><td>由 OUPOS 停止線上點餐的紀錄與比對碼</td><td>到解除為止，刪除帳號後也是</td></tr>
<tr><td>加密備份</td><td>伺服器上的資料庫備份保留 14 天；另外保存的備份在到期後刪除。已刪除的資料在備份到期前，仍可能存在備份中</td></tr>
</tbody></table>
<h3>暫停線上點餐</h3>
<p>你的線上外帶訂單沒有人取餐時，商家可以在應取餐時間後 30 天內標記為未取餐。帳號有已驗證的 Email 時，我們會寄信通知你。兩年內在同一商家累計 2 次，你會暫時無法在該商家線上點餐；在兩個不同商家各有 1 次，則暫時無法在 OUPOS 線上點餐。次數由系統自動計算，不足 2 次時自動恢復。我們以已驗證的手機號碼與 Email 辨識是否為同一人。發現濫用時，我們也可能由專人停止你的線上點餐。</p>
<p>店內點餐、已成立的訂單、點數與會員資格不受影響。商家看不到你在其他商家的未取餐紀錄。如果標記有誤，請聯絡該商家取消，或來信 <a href="mailto:support@oupos.app">support@oupos.app</a> 要求由專人重新檢視，也可以來信索取你的未取餐紀錄。線上點餐暫停時，外帶與外送都不能點。</p>

<h2>十一、你的權利</h2>
<p>你可以要求查詢或閱覽、取得複製本、補充或更正、停止蒐集、處理或利用，以及刪除你的個人資料。</p>
<ul>
<li><strong>更正資料、管理登入方式</strong>：到會員中心的「我的資料」。</li>
<li><strong>刪除顧客帳號</strong>：到「我的資料」最下方。送出後帳號立刻鎖定，7 天後刪除，刪除後無法復原。詳見<a href="/article/delete-account">刪除帳號</a>。</li>
<li><strong>取得複製本與其他要求</strong>：寄信到 <a href="mailto:support@oupos.app">support@oupos.app</a>。</li>
<li><strong>店員與店內會員資料</strong>：請先聯絡該店家，我們會協助處理。</li>
</ul>
<p>我們會先確認你的身分，並在法定期限內回覆。請不要在信中提供密碼或完整的付款卡資料。依法必須保存的資料可能無法立即刪除，我們會說明原因。</p>
<p>你可以自由選擇是否提供資料。不登入仍可瀏覽菜單與桌邊點餐；不驗證手機或不加入店家，就不能使用會員線上點餐、點數與優惠券。</p>

<h2>十二、如何保護資料</h2>
<p>雲端服務使用加密連線，並以加密方式保存手機號碼、Email、常用地址、外送資料與付款金鑰。密碼只保存無法還原的雜湊值。只有工作需要的人員可以存取資料，敏感操作會留下紀錄。</p>
<p>沒有任何系統能保證絕對安全。如果發生個人資料外洩，我們會依法查明，並以適當方式通知受影響的人。</p>

<h2>十三、未成年人</h2>
<p>未滿 18 歲的人，請在法定代理人閱讀並同意本政策後，再註冊或提供個人資料。法定代理人可以聯絡我們，要求查詢或刪除未成年人的資料。</p>

<h2>十四、政策更新</h2>
<p>更新後的政策會公布在本頁並標示日期。變更明顯影響你的權益時，我們會在生效前以網站公告或 Email 通知。依法需要重新同意時，我們會先取得你的同意。</p>

<h2>十五、聯絡我們</h2>
<ul>
<li>服務提供者：OUPOS</li>
<li>Email：<a href="mailto:support@oupos.app">support@oupos.app</a></li>
<li>LINE 官方帳號：<a href="https://line.me/R/ti/p/@183fjvbn">@183fjvbn</a></li>
<li>官方網站：<a href="https://oupos.app">oupos.app</a></li>
</ul>
  `.trim(),
};
