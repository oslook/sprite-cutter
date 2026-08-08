import { Translations } from '../types';

const zhHant: Translations = {
  htmlLang: 'zh-Hant',
  languageName: '繁體中文',
  metaTitle: '圖片切割工具 — 線上分割精靈圖與九宮格',
  metaDescription:
    '在瀏覽器裡把精靈圖、貼圖包、九宮格圖片切成獨立檔案。自訂列數與欄數、裁掉邊緣、輸出 PNG 或 JPG、匯出 GIF 動畫、一鍵打包 ZIP。不必上傳，不用註冊。',

  title: '圖片切割工具',
  subtitle: '立刻把精靈圖切成一張張獨立的圖片。',
  uploadTitle: '把圖片拖到這裡，或點一下選擇檔案',
  uploadDesc: '支援 PNG、JPG、JPEG、WEBP、GIF',
  uploadHint: '全部在本機處理，圖片不會離開你的裝置。',
  settings: '設定',
  rows: '列數',
  cols: '欄數',
  format: '輸出格式',
  trimSettings: '裁掉邊緣 (px)',
  trimX: '左右',
  trimY: '上下',
  slicePreview: '切割預覽',
  downloadAll: '打包下載 ZIP',
  settingsShort: '設定',
  downloadAllShort: '下載 ZIP',
  reset: '重設',
  replaceImage: '換一張圖',
  startOver: '重新開始',
  dropToReplace: '放開即可換掉目前的圖片',
  processing: '處理中...',
  noImage: '請先上傳圖片',
  generated: '產生的圖片',
  width: '寬度',
  height: '高度',
  originalSize: '原圖',
  sliceSize: '每張切片',
  avgSize: '平均',
  heroTitle: '把一張精靈圖切成多張獨立圖片',
  heroSubtitle:
    '設定格線、裁掉縫隙，把所有影格打包成 ZIP 下載，或匯出成 GIF 動畫。整個過程都在瀏覽器裡完成。',
  howToUse: '使用說明',
  gotIt: '知道了，開始使用',
  close: '關閉',
  downloadSlice: '下載這張切片',

  gifSection: 'GIF 動畫',
  fps: '每秒影格數',
  gifLoop: '播放方式',
  gifLoopForever: '重複播放',
  gifLoopOnce: '只播一次',
  gifPreview: '動畫預覽',
  play: '播放',
  pause: '暫停',
  generateGif: '產生 GIF',
  encodingGif: '產生中',
  downloadGif: '下載 GIF',
  gifReady: '產生的 GIF',
  gifNeedsFrames: '至少要有 2 張切片才能做成動畫。',

  featuresTitle: '功能說明',
  customGrid: '自訂格線',
  customGridDesc:
    '輸入列數和欄數就能切割任何圖片，預覽上的格線會即時顯示切割位置。',
  smartTrimming: '裁掉邊緣',
  smartTrimmingDesc:
    '為每個格子統一裁掉指定的像素，去掉分隔線、外框，或影格之間的留白。',
  instantZip: '一鍵打包',
  instantZipDesc:
    '所有影格會依列與欄編號打包成一個 ZIP，也可以只下載其中任何一張。',
  gifExport: 'GIF 動畫',
  gifExportDesc:
    '用任意速度播放影格，並把整段序列匯出成重複播放的 GIF，透明背景一併保留。',

  howToTitle: '四個步驟完成圖片切割',
  howToSubtitle: '不用註冊、不用安裝，也不必等上傳。',
  steps: [
    {
      title: '加入圖片',
      desc: '把檔案拖到頁面上，或點一下選擇。支援 PNG、JPG、WEBP 和 GIF。',
    },
    {
      title: '設定列數與欄數',
      desc: '輸入數量或點選預設值。預覽會隨著輸入即時更新，方便你對齊。',
    },
    {
      title: '裁掉邊緣',
      desc: '如果圖上有分隔線或留白，就調大左右和上下的裁切值，直到紅色虛線框貼合畫面內容。',
    },
    {
      title: '下載',
      desc: '選擇 PNG 或 JPG，打包下載全部切片；也可以先看動畫效果，再匯出成 GIF。',
    },
  ],

  useCasesTitle: '適用情境',
  useCasesSubtitle: '只要是排成規則格線的圖片，都可以在這裡切開。',
  useCases: [
    {
      title: '遊戲精靈圖',
      desc: '把走路循環或連續動作拆成依序編號的影格，直接用在遊戲引擎或動畫工具裡。',
    },
    {
      title: '貼圖與表情符號',
      desc: '把整張貼圖切成單獨的檔案，符合通訊軟體一張圖一個貼圖的要求。',
    },
    {
      title: '九宮格貼文',
      desc: '把一張寬圖切成 3×1 或 3×3 的小圖，發佈後在個人頁面拼回完整畫面。',
    },
    {
      title: '掃描檔與商品照',
      desc: '一次把整頁掃描的照片，或多個商品的拼圖分成獨立圖片。',
    },
    {
      title: '圖示與頭像素材',
      desc: '把設計軟體匯出的圖示大圖，重新拆回一個個單獨的素材。',
    },
    {
      title: '圖磚與貼圖集',
      desc: '不必打開影像編輯軟體，直接從 tileset 或貼圖集裡取出等距排列的圖磚。',
    },
  ],

  privacyTitle: '圖片不會離開你的裝置',
  privacyBody:
    '切割是透過瀏覽器的 Canvas API 在本機完成。不會上傳、不會儲存，也沒有伺服器可以外洩。就算斷網，這個工具照樣能用。',
  formatsTitle: '格式與限制',
  formatsBody:
    '可以讀取 PNG、JPG、JPEG、WEBP 和 GIF（只讀第一個影格）。輸出 PNG 為無損並保留透明度，輸出 JPG 使用 0.9 品質、檔案較小。切片還可以合成 GIF 動畫 —— 要注意 GIF 的透明只有 1 位元，邊緣經過平滑處理的半透明像素會變成完全透明或完全不透明。格線最多支援 50×50，超大圖片只受裝置記憶體限制。',

  faqTitle: '常見問題',
  faq: [
    {
      q: '圖片會被上傳到伺服器嗎？',
      a: '不會。所有處理都透過 Canvas API 在你的瀏覽器裡完成，檔案不會經過任何伺服器。',
    },
    {
      q: '能保留透明背景嗎？',
      a: '輸出 PNG 就可以。JPG 沒有透明色版，透明的地方會變成實色背景，所以遊戲精靈和貼圖建議選 PNG。',
    },
    {
      q: '格子大小不完全一樣怎麼辦？',
      a: '工具會平均分割，所以排列不平均的圖片無法完全對齊。如果外框寬度一致，可以用裁切邊緣來補償；否則建議先裁剪原圖。',
    },
    {
      q: '怎麼去掉圖片之間的分隔線？',
      a: '調大左右和上下的裁切值，每個格子會從四邊各裁掉相應的像素，預覽裡的紅色虛線框就是最後會保留的範圍。',
    },
    {
      q: '匯出的檔案怎麼命名？',
      a: '每張切片會命名為 slice_列_欄，從 0 開始算，所以 slice_0_0 是左上角那一張。它們會放在 ZIP 裡的 slices 資料夾。',
    },
    {
      q: '有檔案大小限制嗎？',
      a: '沒有固定上限。圖片越大、格線越密就越吃記憶體，超大圖在舊裝置上可能會比較慢。',
    },
    {
      q: '可以切割 GIF 動畫嗎？',
      a: '當作來源時只會讀第一個影格。不過反過來完全支援：把圖切好之後，可以直接播放看效果，並匯出成一張新的 GIF 動畫。',
    },
    {
      q: '怎麼把精靈圖做成 GIF 動畫？',
      a: '先設定列數與欄數，讓每個格子剛好是一個影格，再選擇每秒影格數，然後按「產生 GIF」。影格會依閱讀順序播放 —— 從左到右、從上到下，而且可以選擇重複播放或只播一次。',
    },
    {
      q: '需要付費嗎？',
      a: '不用。這個工具免費、不必註冊，也沒有浮水印或匯出次數限制。',
    },
  ],

  footerNote: '完全在你的瀏覽器裡執行。不必上傳，也不用帳號。',
  switchLanguage: '語言',
};

export default zhHant;