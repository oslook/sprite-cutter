import { Translations } from '../types';

const en: Translations = {
  htmlLang: 'en',
  languageName: 'English',
  metaTitle: 'SpriteCutter — Free Online Sprite Sheet Splitter',
  metaDescription:
    'Split sprite sheets, sticker packs and grid images into separate files right in your browser. Custom rows and columns, edge trimming, PNG or JPG, animated GIF export, one-click ZIP. No upload, no signup.',

  title: 'SpriteCutter',
  subtitle: 'Split your sprite sheets into individual images instantly.',
  uploadTitle: 'Drop an image here, or click to browse',
  uploadDesc: 'PNG, JPG, JPEG, WEBP, GIF',
  uploadHint: 'Everything runs locally — your image never leaves this device.',
  settings: 'Configuration',
  rows: 'Rows',
  cols: 'Columns',
  format: 'Output Format',
  trimSettings: 'Trim Edges (px)',
  trimX: 'Horizontal',
  trimY: 'Vertical',
  slicePreview: 'Preview Slices',
  downloadAll: 'Download All as ZIP',
  settingsShort: 'Settings',
  downloadAllShort: 'Download ZIP',
  reset: 'Reset',
  replaceImage: 'Replace image',
  startOver: 'Start over',
  dropToReplace: 'Drop to replace the current image',
  processing: 'Processing...',
  noImage: 'Please upload an image to start',
  generated: 'Generated Images',
  width: 'Width',
  height: 'Height',
  originalSize: 'Original',
  sliceSize: 'Each slice',
  avgSize: 'avg',
  heroTitle: 'Split a sprite sheet into separate images',
  heroSubtitle:
    'Set the grid, trim the gaps, download every frame as a ZIP or export the sequence as an animated GIF. Runs entirely in your browser.',
  howToUse: 'How to use',
  gotIt: "Got it, let's start",
  close: 'Close',
  downloadSlice: 'Download this slice',

  gifSection: 'Animated GIF',
  fps: 'Frames per second',
  gifLoop: 'Playback',
  gifLoopForever: 'Loop',
  gifLoopOnce: 'Play once',
  gifPreview: 'Animation preview',
  play: 'Play',
  pause: 'Pause',
  generateGif: 'Generate GIF',
  encodingGif: 'Encoding',
  downloadGif: 'Download GIF',
  gifReady: 'Generated GIF',
  gifNeedsFrames: 'Needs at least 2 slices to animate.',

  featuresTitle: 'What it does',
  customGrid: 'Custom Grid',
  customGridDesc:
    'Slice any sheet by defining rows and columns, with a live overlay showing exactly where the cuts land.',
  smartTrimming: 'Edge Trimming',
  smartTrimmingDesc:
    'Shave a fixed number of pixels off every cell to drop grid lines, borders or padding between frames.',
  instantZip: 'Instant ZIP',
  instantZipDesc:
    'Grab all frames in one archive, named by row and column, or download any single slice on its own.',
  gifExport: 'Animated GIF',
  gifExportDesc:
    'Play the frames back at any speed and export the whole sequence as a looping GIF, transparency included.',

  howToTitle: 'How to split an image in four steps',
  howToSubtitle: 'No account, no install, no upload queue.',
  steps: [
    {
      title: 'Add your image',
      desc: 'Drag a file onto the page or click to browse. PNG, JPG, WEBP and GIF all work.',
    },
    {
      title: 'Set rows and columns',
      desc: 'Type the grid size or pick a preset. The overlay updates as you type so you can check the alignment.',
    },
    {
      title: 'Trim the edges',
      desc: 'If the sheet has dividing lines or padding, raise the horizontal and vertical trim until the red guide hugs your artwork.',
    },
    {
      title: 'Download',
      desc: 'Choose PNG or JPG, then save everything as a ZIP — or preview the frames as an animation and export them as a GIF.',
    },
  ],

  useCasesTitle: 'Common uses',
  useCasesSubtitle: 'Anything laid out on a regular grid can be split here.',
  useCases: [
    {
      title: 'Game sprite sheets',
      desc: 'Break a walk cycle or animation strip into numbered frames ready for your engine or animation tool.',
    },
    {
      title: 'Sticker and emoji packs',
      desc: 'Turn a contact sheet of stickers into separate files for messaging apps that need one image each.',
    },
    {
      title: 'Instagram grid posts',
      desc: 'Cut a wide photo into 3×1 or 3×3 tiles that line up into a single picture on your profile.',
    },
    {
      title: 'Contact sheets and scans',
      desc: 'Separate a page of scanned photos or product shots into individual images in one pass.',
    },
    {
      title: 'Icon and avatar sets',
      desc: 'Split an icon sheet exported from a design tool back into the individual assets you need.',
    },
    {
      title: 'Texture atlases',
      desc: 'Pull evenly spaced tiles out of a tileset or texture atlas without opening an image editor.',
    },
  ],

  privacyTitle: 'Your images stay on your device',
  privacyBody:
    'Slicing happens in the browser using the Canvas API. Nothing is uploaded, nothing is stored, and there is no server to leak it. You can disconnect from the network and the tool keeps working.',
  formatsTitle: 'Formats and limits',
  formatsBody:
    'Reads PNG, JPG, JPEG, WEBP and GIF (first frame). Exports PNG for lossless output with transparency, or JPG at quality 0.9 for smaller files. The frames can also be combined into an animated GIF — note that GIF transparency is 1-bit, so soft anti-aliased edges become either fully opaque or fully transparent. Grids up to 50×50 are supported; very large sheets are limited only by your available memory.',

  faqTitle: 'Frequently asked questions',
  faq: [
    {
      q: 'Are my images uploaded anywhere?',
      a: 'No. All processing runs locally in your browser through the Canvas API. Your files never touch a server.',
    },
    {
      q: 'Does it keep transparency?',
      a: 'Yes, if you export as PNG. JPG has no alpha channel, so transparent areas become a solid background — pick PNG for game sprites and stickers.',
    },
    {
      q: 'What if my grid cells are not exactly equal?',
      a: 'The image is divided into equal cells, so uneven layouts will not line up perfectly. Use edge trimming to compensate for consistent borders, or crop the sheet first.',
    },
    {
      q: 'How do I remove the lines between frames?',
      a: 'Raise the horizontal and vertical trim values. Each cell is cropped by that many pixels on all sides, and the red dashed guide in the preview shows what will be kept.',
    },
    {
      q: 'How are the files named?',
      a: 'Each slice is named slice_row_column, counting from zero, so slice_0_0 is the top-left frame. They arrive in a slices folder inside the ZIP.',
    },
    {
      q: 'Is there a file size limit?',
      a: 'There is no fixed cap. Very large images and dense grids use more memory, so extremely big sheets may be slow on older devices.',
    },
    {
      q: 'Can I split an animated GIF?',
      a: 'Only the first frame is read as input. The reverse works fully though: once a sheet is split, you can play the frames back and export them as a new animated GIF.',
    },
    {
      q: 'How do I turn a sprite sheet into an animated GIF?',
      a: 'Set the rows and columns so each cell holds one frame, pick a frame rate, then press Generate GIF. Frames play in reading order — left to right, top to bottom — and you can loop the animation or play it once.',
    },
    {
      q: 'Does it cost anything?',
      a: 'No. The tool is free, needs no account, and has no watermarks or export limits.',
    },
  ],

  footerNote: 'Runs entirely in your browser. No uploads, no accounts.',
  switchLanguage: '切换到中文',
};

export default en;