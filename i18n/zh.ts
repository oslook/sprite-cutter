import { Translations } from '../types';

const zh: Translations = {
  htmlLang: 'zh-Hans',
  languageName: '简体中文',
  metaTitle: '图片切分工具 — 在线拆分精灵图与九宫格',
  metaDescription:
    '在浏览器里把精灵图、表情包、九宫格图片切成独立文件。自定义行列、边缘裁切、导出 PNG 或 JPG、合成动图 GIF、一键打包 ZIP。无需上传，无需注册。',

  title: '图片切分工具',
  subtitle: '快速将拼图或多动作表情包切分为独立图片。',
  uploadTitle: '拖入图片，或点击选择文件',
  uploadDesc: '支持 PNG、JPG、JPEG、WEBP、GIF',
  uploadHint: '全程在本地处理，图片不会离开你的设备。',
  settings: '设置',
  rows: '行数',
  cols: '列数',
  format: '输出格式',
  trimSettings: '边缘裁切 (px)',
  trimX: '水平',
  trimY: '垂直',
  slicePreview: '切片预览',
  downloadAll: '打包下载 ZIP',
  settingsShort: '设置',
  downloadAllShort: '下载 ZIP',
  reset: '重置',
  replaceImage: '换一张图',
  startOver: '重新开始',
  dropToReplace: '松开即可替换当前图片',
  processing: '处理中...',
  noImage: '请先上传图片',
  generated: '生成的图片',
  width: '宽度',
  height: '高度',
  originalSize: '原图',
  sliceSize: '每张切片',
  avgSize: '平均',
  heroTitle: '把一张图切成多张独立图片',
  heroSubtitle:
    '设定行列、裁掉缝隙、打包下载所有切片，或把整个序列导出为动图 GIF。全程在浏览器本地完成。',
  howToUse: '使用说明',
  gotIt: '知道了，开始使用',
  close: '关闭',
  downloadSlice: '下载这张切片',

  gifSection: '动图 GIF',
  fps: '每秒帧数',
  gifLoop: '播放方式',
  gifLoopForever: '循环',
  gifLoopOnce: '播放一次',
  gifPreview: '动画预览',
  play: '播放',
  pause: '暂停',
  generateGif: '生成 GIF',
  encodingGif: '生成中',
  downloadGif: '下载 GIF',
  gifReady: '生成的 GIF',
  gifNeedsFrames: '至少需要 2 张切片才能合成动画。',

  featuresTitle: '功能说明',
  customGrid: '自定义网格',
  customGridDesc:
    '输入行数和列数即可切分任意图片，预览图上的网格会实时显示切割位置。',
  smartTrimming: '边缘裁切',
  smartTrimmingDesc:
    '为每个格子统一裁掉指定像素，去掉分割线、描边或图与图之间的留白。',
  instantZip: '一键打包',
  instantZipDesc:
    '所有切片按行列编号打包成一个 ZIP，也可以单独下载其中任意一张。',
  gifExport: '动图 GIF',
  gifExportDesc:
    '按任意速度回放所有帧，并把整个序列导出为循环播放的 GIF，透明背景一并保留。',

  howToTitle: '四步完成图片切分',
  howToSubtitle: '不用注册，不用安装，不用等待上传。',
  steps: [
    {
      title: '添加图片',
      desc: '把文件拖到页面上，或点击选择。支持 PNG、JPG、WEBP 和 GIF。',
    },
    {
      title: '设定行列',
      desc: '输入网格数量或点选预设值。预览会随输入实时更新，方便你对齐。',
    },
    {
      title: '裁掉边缘',
      desc: '如果图上有分割线或留白，调大水平和垂直裁切值，直到红色虚线框贴合画面内容。',
    },
    {
      title: '下载',
      desc: '选择 PNG 或 JPG，打包下载全部切片；也可以预览动画效果并导出为动图 GIF。',
    },
  ],

  useCasesTitle: '适用场景',
  useCasesSubtitle: '只要是规则网格排布的图片，都可以在这里切开。',
  useCases: [
    {
      title: '游戏精灵图',
      desc: '把行走循环或动作序列拆成按顺序编号的帧，直接用于游戏引擎或动画工具。',
    },
    {
      title: '表情包与贴纸',
      desc: '把整版表情图切成单张文件，满足聊天软件一张图一个表情的要求。',
    },
    {
      title: '九宫格长图',
      desc: '把一张宽图切成 3×1 或 3×3 的小图，发布后在主页拼回完整画面。',
    },
    {
      title: '扫描件与商品图',
      desc: '一次性把整页扫描的照片或多个商品拼图分离成独立图片。',
    },
    {
      title: '图标与头像集',
      desc: '把设计稿导出的图标大图重新拆回一个个单独的素材。',
    },
    {
      title: '瓦片贴图',
      desc: '不用打开图像编辑器，直接从 tileset 或纹理图集中取出等距排列的瓦片。',
    },
  ],

  privacyTitle: '图片不会离开你的设备',
  privacyBody:
    '切分通过浏览器的 Canvas API 在本地完成。不上传、不存储，也没有服务器可以泄露它。断网状态下这个工具照样能用。',
  formatsTitle: '格式与限制',
  formatsBody:
    '可读取 PNG、JPG、JPEG、WEBP 和 GIF（仅首帧）。导出 PNG 为无损并保留透明通道，导出 JPG 使用 0.9 质量、文件更小。切片还可以合成为动图 GIF —— 注意 GIF 只支持 1-bit 透明，边缘的半透明抗锯齿像素会被处理成全透明或全不透明。支持最大 50×50 的网格，超大图片仅受设备内存限制。',

  faqTitle: '常见问题',
  faq: [
    {
      q: '图片会被上传到服务器吗？',
      a: '不会。所有处理都通过 Canvas API 在你的浏览器本地完成，文件不会经过任何服务器。',
    },
    {
      q: '能保留透明背景吗？',
      a: '导出 PNG 可以。JPG 没有透明通道，透明区域会变成实色背景，所以游戏精灵和表情包建议选 PNG。',
    },
    {
      q: '格子大小不完全相等怎么办？',
      a: '工具按等分方式切割，排布不均匀的图片无法完美对齐。边框宽度一致的话可以用边缘裁切来补偿，否则建议先裁剪原图。',
    },
    {
      q: '怎么去掉图片之间的分割线？',
      a: '调大水平和垂直裁切值，每个格子会从四边各裁掉相应像素，预览中的红色虚线框显示的就是最终保留的范围。',
    },
    {
      q: '导出的文件是怎么命名的？',
      a: '每张切片命名为 slice_行_列，从 0 开始计数，所以 slice_0_0 是左上角那张。它们会放在 ZIP 内的 slices 文件夹里。',
    },
    {
      q: '有文件大小限制吗？',
      a: '没有固定上限。图片越大、网格越密占用内存越多，超大图在老设备上可能会比较慢。',
    },
    {
      q: '可以切分动图 GIF 吗？',
      a: '作为输入时只会读取第一帧。但反过来完全可以：把图切好之后，能直接预览动画效果并导出成一张新的动图 GIF。',
    },
    {
      q: '怎么把精灵图做成动图 GIF？',
      a: '先设定行列，让每个格子正好是一帧，再选择每秒帧数，然后点「生成 GIF」。帧的播放顺序与阅读顺序一致 —— 从左到右、从上到下，并且可以选择循环播放还是只播一次。',
    },
    {
      q: '需要付费吗？',
      a: '完全免费，不用注册，没有水印，也不限制导出次数。',
    },
  ],

  footerNote: '全程在浏览器本地运行，无需上传，无需账号。',
  switchLanguage: 'Switch to English',
};

export default zh;