import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Download,
  RefreshCw,
  Grid,
  Layers,
  Settings2,
  Image as ImageIcon,
  Scissors,
  HelpCircle,
  Github,
  RotateCcw,
  Upload,
  AlertTriangle,
} from 'lucide-react';
import { Language, SlicedImage, SliceConfig, Translations } from './types';
import {
  sliceImage,
  downloadAsZip,
  releaseSlices,
  getSliceGeometry,
} from './utils/imageProcessing';
import { localePath } from './i18n';
import Button from './components/Button';
import ImageUploader from './components/ImageUploader';
import PresetInput from './components/PresetInput';
import HelpModal from './components/HelpModal';
import LandingSections from './components/LandingSections';

const DEFAULT_CONFIG: SliceConfig = {
  rows: 2,
  cols: 2,
  format: 'png',
  trimX: 0,
  trimY: 0,
};

interface AppProps {
  lang: Language;
  texts: Translations;
}

const App: React.FC<AppProps> = ({ lang, texts }) => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [imageSize, setImageSize] = useState<{
    width: number;
    height: number;
  } | null>(null);
  const [config, setConfig] = useState<SliceConfig>(DEFAULT_CONFIG);
  const [slicedImages, setSlicedImages] = useState<SlicedImage[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isDraggingOver, setIsDraggingOver] = useState(false);

  const replaceInputRef = useRef<HTMLInputElement>(null);
  // Slices currently on screen, so we can revoke their blob URLs when a new
  // batch replaces them. Kept in a ref to stay out of the effect's deps.
  const activeSlices = useRef<SlicedImage[]>([]);

  const publishSlices = useCallback((next: SlicedImage[]) => {
    releaseSlices(activeSlices.current);
    activeSlices.current = next;
    setSlicedImages(next);
  }, []);

  // Re-slice whenever the image or grid changes, debounced so typing in the
  // number inputs does not kick off a run per keystroke.
  useEffect(() => {
    if (!imageSrc) return;

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setIsProcessing(true);
      setError(null);
      try {
        const slices = await sliceImage(
          imageSrc,
          config.rows,
          config.cols,
          config.format,
          config.trimX,
          config.trimY,
          controller.signal,
        );
        if (controller.signal.aborted) return;
        publishSlices(slices);
      } catch (e) {
        if (!controller.signal.aborted) {
          setError(
            e instanceof Error ? e.message : 'Could not process this image.',
          );
        }
      } finally {
        if (!controller.signal.aborted) setIsProcessing(false);
      }
    }, 250);

    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [imageSrc, config, publishSlices]);

  // Release every outstanding blob URL when the app unmounts.
  useEffect(
    () => () => {
      releaseSlices(activeSlices.current);
      activeSlices.current = [];
    },
    [],
  );

  /**
   * Loads a new file. The grid configuration is deliberately preserved —
   * swapping in another sheet of the same layout is the common case.
   */
  const handleImageSelect = (file: File) => {
    setError(null);
    setImageFile(file);

    const reader = new FileReader();
    reader.onload = (e) => {
      const src = e.target?.result as string;
      const img = new Image();
      img.onload = () => {
        setImageSize({ width: img.width, height: img.height });
        setImageSrc(src);
      };
      img.onerror = () => setError(texts.noImage);
      img.src = src;
    };
    reader.onerror = () => setError(texts.noImage);
    reader.readAsDataURL(file);
  };

  /** Clears everything and returns to the landing view. */
  const handleStartOver = () => {
    publishSlices([]);
    setImageFile(null);
    setImageSrc(null);
    setImageSize(null);
    setConfig(DEFAULT_CONFIG);
    setError(null);
  };

  const handleDownload = async () => {
    if (slicedImages.length === 0) return;
    const base = imageFile?.name.replace(/\.[^.]+$/, '') ?? 'sprites';
    await downloadAsZip(slicedImages, `${base}_slices.zip`);
  };

  const handleReplaceFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) handleImageSelect(e.target.files[0]);
    e.target.value = '';
  };

  // Whole-page drop target while an image is loaded, so dragging a new file
  // anywhere over the editor swaps it instead of doing nothing.
  const handleWindowDragOver = (e: React.DragEvent) => {
    if (!imageSrc) return;
    if (!Array.from(e.dataTransfer.types).includes('Files')) return;
    e.preventDefault();
    setIsDraggingOver(true);
  };

  const handleWindowDragLeave = (e: React.DragEvent) => {
    if (e.currentTarget === e.target) setIsDraggingOver(false);
  };

  const handleWindowDrop = (e: React.DragEvent) => {
    if (!imageSrc) return;
    e.preventDefault();
    setIsDraggingOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file?.type.startsWith('image/')) handleImageSelect(file);
  };

  const geometry = imageSize
    ? getSliceGeometry(
        imageSize.width,
        imageSize.height,
        config.rows,
        config.cols,
        config.trimX,
        config.trimY,
      )
    : null;

  const averageKb =
    slicedImages.length > 0
      ? Math.round(
          slicedImages.reduce((sum, img) => sum + img.blob.size, 0) /
            slicedImages.length /
            1024,
        )
      : 0;

  const otherLang: Language = lang === 'en' ? 'zh' : 'en';

  return (
    <div
      className="min-h-screen flex flex-col bg-gray-50 font-sans"
      onDragOver={handleWindowDragOver}
      onDragLeave={handleWindowDragLeave}
      onDrop={handleWindowDrop}
    >
      <HelpModal
        isOpen={showHelp}
        onClose={() => setShowHelp(false)}
        texts={texts}
      />

      {/* Drop-to-replace affordance */}
      {isDraggingOver && (
        <div className="fixed inset-0 z-40 bg-indigo-600/15 backdrop-blur-sm flex items-center justify-center pointer-events-none">
          <div className="bg-white rounded-2xl shadow-xl px-8 py-6 flex items-center gap-3 border-2 border-dashed border-indigo-500">
            <Upload className="text-indigo-600" />
            <span className="font-semibold text-gray-900">
              {texts.dropToReplace}
            </span>
          </div>
        </div>
      )}

      <header className="bg-white/90 border-b border-gray-200 sticky top-0 z-30 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <a
            href={localePath(lang)}
            className="flex items-center gap-2 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <span className="bg-gradient-to-br from-indigo-500 to-indigo-700 p-2 rounded-lg">
              <Layers className="text-white w-5 h-5" />
            </span>
            <span className="text-xl font-bold text-gray-900">
              {texts.title}
            </span>
          </a>

          <div className="flex items-center gap-1 sm:gap-2">
            {imageSrc && (
              <>
                {/* Primary escape hatch: swap the image, keep the grid. */}
                <button
                  type="button"
                  onClick={() => replaceInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  <Upload size={16} />
                  <span className="hidden sm:inline">{texts.replaceImage}</span>
                </button>
                <button
                  type="button"
                  onClick={handleStartOver}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  <RotateCcw size={16} />
                  <span className="hidden sm:inline">{texts.startOver}</span>
                </button>
                <span className="w-px h-6 bg-gray-200 mx-1" aria-hidden="true" />
              </>
            )}

            <button
              type="button"
              onClick={() => setShowHelp(true)}
              className="p-2 text-gray-600 hover:text-indigo-700 hover:bg-indigo-50 rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              aria-label={texts.howToUse}
            >
              <HelpCircle size={22} />
            </button>

            {/* Real links, so each locale is crawlable and shareable. */}
            <a
              href={localePath(otherLang)}
              hrefLang={otherLang}
              className="px-3 py-2 text-sm font-semibold text-gray-700 hover:text-indigo-700 hover:bg-indigo-50 rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              {lang === 'en' ? '中文' : 'EN'}
            </a>
          </div>
        </div>
      </header>

      <input
        ref={replaceInputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/gif"
        className="hidden"
        onChange={handleReplaceFile}
        tabIndex={-1}
      />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        {!imageSrc ? (
          <div className="pb-16">
            {/* Hero: headline, one line of context, then straight to the tool. */}
            <div className="pt-10 sm:pt-14 max-w-3xl mx-auto text-center">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight">
                {texts.heroTitle}
              </h1>
              <p className="mt-4 text-base sm:text-lg text-gray-600 leading-relaxed">
                {texts.heroSubtitle}
              </p>
            </div>

            <div className="mt-8 max-w-3xl mx-auto">
              <ImageUploader
                onImageSelected={handleImageSelect}
                texts={texts}
              />
              {error && (
                <p
                  role="alert"
                  className="mt-4 flex items-center justify-center gap-2 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-3"
                >
                  <AlertTriangle size={16} className="shrink-0" />
                  {error}
                </p>
              )}
            </div>

            <LandingSections texts={texts} />
          </div>
        ) : (
          <div className="py-6 sm:py-8">
            {error && (
              <p
                role="alert"
                className="mb-6 flex items-center gap-2 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-3"
              >
                <AlertTriangle size={16} className="shrink-0" />
                {error}
              </p>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Controls come first in the DOM so mobile gets the knobs and
                  the download button without scrolling past the preview. */}
              <div className="lg:col-span-4 lg:order-2">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 lg:sticky lg:top-24">
                  <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
                    <h2 className="font-semibold text-gray-900 flex items-center gap-2">
                      <Settings2 size={20} className="text-gray-700" />
                      {texts.settings}
                    </h2>
                    <button
                      type="button"
                      onClick={() => setConfig(DEFAULT_CONFIG)}
                      className="text-xs font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 px-2.5 py-1.5 rounded-md transition-colors"
                    >
                      {texts.reset}
                    </button>
                  </div>

                  <div className="space-y-7">
                    <div className="grid grid-cols-2 gap-5">
                      <PresetInput
                        label={texts.cols}
                        value={config.cols}
                        onChange={(val) => setConfig({ ...config, cols: val })}
                        presets={[2, 3, 4, 6]}
                      />
                      <PresetInput
                        label={texts.rows}
                        value={config.rows}
                        onChange={(val) => setConfig({ ...config, rows: val })}
                        presets={[2, 3, 4, 5]}
                      />
                    </div>

                    <div className="bg-gray-50 p-5 rounded-xl border border-gray-200">
                      <h3 className="text-sm font-semibold text-gray-900 mb-4 flex items-center gap-2">
                        <Scissors size={16} className="text-indigo-600" />
                        {texts.trimSettings}
                      </h3>
                      <div className="grid grid-cols-2 gap-4">
                        {(['trimX', 'trimY'] as const).map((key) => (
                          <div key={key}>
                            <label
                              htmlFor={`config-${key}`}
                              className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2"
                            >
                              {key === 'trimX' ? texts.trimX : texts.trimY}
                            </label>
                            <div className="relative">
                              <input
                                id={`config-${key}`}
                                type="number"
                                min={0}
                                value={config[key]}
                                onChange={(e) =>
                                  setConfig({
                                    ...config,
                                    [key]: Math.max(
                                      0,
                                      parseInt(e.target.value) || 0,
                                    ),
                                  })
                                }
                                className="w-full pl-3 pr-8 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm font-medium"
                              />
                              <span className="absolute right-3 top-2 text-xs text-gray-500">
                                px
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span
                        className="block text-sm font-medium text-gray-700 mb-3"
                        id="format-label"
                      >
                        {texts.format}
                      </span>
                      <div
                        role="group"
                        aria-labelledby="format-label"
                        className="grid grid-cols-2 gap-2 p-1 bg-gray-100 rounded-xl"
                      >
                        {(['png', 'jpg'] as const).map((fmt) => (
                          <button
                            key={fmt}
                            type="button"
                            onClick={() => setConfig({ ...config, format: fmt })}
                            aria-pressed={config.format === fmt}
                            className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
                              config.format === fmt
                                ? 'bg-white text-indigo-700 shadow-sm'
                                : 'text-gray-600 hover:text-gray-900'
                            }`}
                          >
                            {fmt.toUpperCase()}
                          </button>
                        ))}
                      </div>
                    </div>

                    <Button
                      onClick={handleDownload}
                      fullWidth
                      disabled={slicedImages.length === 0 || isProcessing}
                      icon={<Download size={20} />}
                      className="h-12 text-base"
                    >
                      {texts.downloadAll}
                    </Button>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-8 lg:order-1 flex flex-col gap-6">
                <section className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                  <div className="p-4 border-b border-gray-100 flex flex-wrap items-center justify-between gap-3">
                    <h2 className="font-semibold text-gray-900 flex items-center gap-2">
                      <Grid size={18} className="text-indigo-600" />
                      {texts.slicePreview}
                    </h2>
                    {imageSize && geometry && (
                      <dl className="text-xs text-gray-600 flex flex-wrap gap-x-4 gap-y-1">
                        <div className="flex items-center gap-1.5">
                          <dt>{texts.originalSize}:</dt>
                          <dd className="font-mono text-gray-900">
                            {imageSize.width}×{imageSize.height}
                          </dd>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <dt>{texts.sliceSize}:</dt>
                          <dd className="font-mono text-indigo-700">
                            {geometry.outputWidth}×{geometry.outputHeight}
                          </dd>
                        </div>
                      </dl>
                    )}
                  </div>

                  <div className="relative bg-checkerboard p-6 sm:p-8 flex items-center justify-center min-h-[320px] overflow-auto">
                    <div className="relative shadow-xl ring-1 ring-black/5">
                      <img
                        src={imageSrc}
                        alt={imageFile?.name ?? ''}
                        className="max-w-full max-h-[55vh] object-contain block"
                      />
                      <div
                        className="absolute inset-0 pointer-events-none border border-indigo-500/60"
                        style={{
                          display: 'grid',
                          gridTemplateColumns: `repeat(${config.cols}, 1fr)`,
                          gridTemplateRows: `repeat(${config.rows}, 1fr)`,
                        }}
                        aria-hidden="true"
                      >
                        {Array.from({
                          length: config.rows * config.cols,
                        }).map((_, i) => (
                          <div
                            key={i}
                            className="border-r border-b border-indigo-400/70 relative overflow-hidden"
                          >
                            {(config.trimX > 0 || config.trimY > 0) &&
                              geometry &&
                              geometry.cellWidth > 0 &&
                              geometry.cellHeight > 0 && (
                                <div
                                  className="absolute border border-red-500/70 border-dashed bg-red-500/10"
                                  style={{
                                    top: `${(config.trimY / geometry.cellHeight) * 100}%`,
                                    bottom: `${(config.trimY / geometry.cellHeight) * 100}%`,
                                    left: `${(config.trimX / geometry.cellWidth) * 100}%`,
                                    right: `${(config.trimX / geometry.cellWidth) * 100}%`,
                                  }}
                                />
                              )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {imageFile && (
                    <p className="px-4 py-3 border-t border-gray-100 text-xs text-gray-600 truncate">
                      {imageFile.name}
                    </p>
                  )}
                </section>

                <section className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center justify-between mb-4 gap-3">
                    <h2 className="font-semibold text-gray-900 flex items-center gap-2">
                      <ImageIcon size={18} className="text-indigo-600" />
                      {texts.generated}
                      <span className="text-xs font-semibold text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-full border border-indigo-100">
                        {slicedImages.length}
                      </span>
                    </h2>
                    {slicedImages.length > 0 && (
                      <p className="text-xs text-gray-600">
                        {config.format.toUpperCase()} · {averageKb} KB{' '}
                        {texts.avgSize}
                      </p>
                    )}
                  </div>

                  <div aria-live="polite" aria-busy={isProcessing}>
                    {isProcessing ? (
                      <div className="flex flex-col items-center justify-center py-14 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                        <RefreshCw
                          className="animate-spin mb-3 text-indigo-600"
                          size={30}
                        />
                        <p className="font-medium text-gray-600">
                          {texts.processing}
                        </p>
                      </div>
                    ) : (
                      <ul className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-3 max-h-[300px] overflow-y-auto p-2 custom-scrollbar bg-gray-50 rounded-xl border border-gray-100">
                        {slicedImages.map((img) => (
                          <li
                            key={img.id}
                            className="aspect-square bg-white rounded-lg overflow-hidden border border-gray-200 relative group"
                          >
                            <img
                              src={img.url}
                              alt={img.fileName}
                              className="w-full h-full object-contain p-1"
                            />
                            <a
                              href={img.url}
                              download={img.fileName}
                              aria-label={`${texts.downloadSlice}: ${img.fileName}`}
                              className="absolute inset-0 flex items-center justify-center bg-gray-900/60 text-white opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
                            >
                              <Download size={16} />
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </section>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="border-t border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-sm text-gray-600 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>{texts.footerNote}</p>
          <div className="flex items-center gap-4">
            <a
              href={localePath(otherLang)}
              hrefLang={otherLang}
              className="hover:text-indigo-700 transition-colors"
            >
              {texts.switchLanguage}
            </a>
            <a
              href="https://github.com/developer/sprite-cutter"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-gray-900 transition-colors"
            >
              <Github size={16} />
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;