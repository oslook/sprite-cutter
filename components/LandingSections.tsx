import React from 'react';
import {
  Grid,
  Scissors,
  Download,
  ShieldCheck,
  FileImage,
  Gamepad2,
  Smile,
  LayoutGrid,
  ScanLine,
  Shapes,
  Blocks,
  Film,
} from 'lucide-react';
import { Translations } from '../types';

interface LandingSectionsProps {
  texts: Translations;
}

const USE_CASE_ICONS = [Gamepad2, Smile, LayoutGrid, ScanLine, Shapes, Blocks];

const STEP_TINTS = [
  'bg-blue-100 text-blue-700',
  'bg-indigo-100 text-indigo-700',
  'bg-orange-100 text-orange-700',
  'bg-green-100 text-green-700',
];

const LandingSections: React.FC<LandingSectionsProps> = ({ texts }) => (
  <>
    {/* Features */}
    <section aria-labelledby="features-heading" className="pt-16 sm:pt-20">
      <h2
        id="features-heading"
        className="text-2xl sm:text-3xl font-bold text-gray-900 text-center"
      >
        {texts.featuresTitle}
      </h2>
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          {
            icon: <Grid />,
            tint: 'bg-blue-50 text-blue-700',
            title: texts.customGrid,
            desc: texts.customGridDesc,
          },
          {
            icon: <Scissors />,
            tint: 'bg-indigo-50 text-indigo-700',
            title: texts.smartTrimming,
            desc: texts.smartTrimmingDesc,
          },
          {
            icon: <Download />,
            tint: 'bg-green-50 text-green-700',
            title: texts.instantZip,
            desc: texts.instantZipDesc,
          },
          {
            icon: <Film />,
            tint: 'bg-orange-50 text-orange-700',
            title: texts.gifExport,
            desc: texts.gifExportDesc,
          },
        ].map((feature) => (
          <div key={feature.title} className="text-center">
            <div
              className={`w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 ${feature.tint}`}
            >
              {feature.icon}
            </div>
            <h3 className="font-semibold text-gray-900">{feature.title}</h3>
            <p className="mt-2 text-sm text-gray-600 leading-relaxed">
              {feature.desc}
            </p>
          </div>
        ))}
      </div>
    </section>

    {/* How-to — rendered as real content so it is indexable, unlike the modal. */}
    <section
      aria-labelledby="howto-heading"
      className="mt-20 sm:mt-24 bg-white rounded-3xl border border-gray-200 p-8 sm:p-10"
    >
      <div className="text-center max-w-2xl mx-auto">
        <h2
          id="howto-heading"
          className="text-2xl sm:text-3xl font-bold text-gray-900"
        >
          {texts.howToTitle}
        </h2>
        <p className="mt-3 text-gray-600">{texts.howToSubtitle}</p>
      </div>

      <ol className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
        {texts.steps.map((step, index) => (
          <li key={step.title} className="flex items-start gap-4">
            <span
              className={`w-9 h-9 shrink-0 rounded-full flex items-center justify-center font-bold text-sm ${
                STEP_TINTS[index] ?? 'bg-gray-100 text-gray-700'
              }`}
              aria-hidden="true"
            >
              {index + 1}
            </span>
            <div>
              <h3 className="font-semibold text-gray-900">{step.title}</h3>
              <p className="mt-1 text-sm text-gray-600 leading-relaxed">
                {step.desc}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>

    {/* Use cases */}
    <section aria-labelledby="usecases-heading" className="mt-20 sm:mt-24">
      <div className="text-center max-w-2xl mx-auto">
        <h2
          id="usecases-heading"
          className="text-2xl sm:text-3xl font-bold text-gray-900"
        >
          {texts.useCasesTitle}
        </h2>
        <p className="mt-3 text-gray-600">{texts.useCasesSubtitle}</p>
      </div>

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {texts.useCases.map((useCase, index) => {
          const Icon = USE_CASE_ICONS[index] ?? Shapes;
          return (
            <div
              key={useCase.title}
              className="bg-white rounded-2xl border border-gray-200 p-6 transition-shadow hover:shadow-md"
            >
              <Icon size={22} className="text-indigo-600" aria-hidden="true" />
              <h3 className="mt-4 font-semibold text-gray-900">
                {useCase.title}
              </h3>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                {useCase.desc}
              </p>
            </div>
          );
        })}
      </div>
    </section>

    {/* Privacy + formats */}
    <section className="mt-20 sm:mt-24 grid grid-cols-1 md:grid-cols-2 gap-6">
      <div
        className="bg-green-50 border border-green-200 rounded-2xl p-8"
        aria-labelledby="privacy-heading"
        role="region"
      >
        <ShieldCheck size={24} className="text-green-700" aria-hidden="true" />
        <h2
          id="privacy-heading"
          className="mt-4 text-xl font-bold text-gray-900"
        >
          {texts.privacyTitle}
        </h2>
        <p className="mt-3 text-sm text-gray-700 leading-relaxed">
          {texts.privacyBody}
        </p>
      </div>

      <div
        className="bg-white border border-gray-200 rounded-2xl p-8"
        aria-labelledby="formats-heading"
        role="region"
      >
        <FileImage size={24} className="text-indigo-600" aria-hidden="true" />
        <h2
          id="formats-heading"
          className="mt-4 text-xl font-bold text-gray-900"
        >
          {texts.formatsTitle}
        </h2>
        <p className="mt-3 text-sm text-gray-700 leading-relaxed">
          {texts.formatsBody}
        </p>
      </div>
    </section>

    {/* FAQ */}
    <section aria-labelledby="faq-heading" className="mt-20 sm:mt-24">
      <h2
        id="faq-heading"
        className="text-2xl sm:text-3xl font-bold text-gray-900 text-center"
      >
        {texts.faqTitle}
      </h2>
      <div className="mt-10 max-w-3xl mx-auto divide-y divide-gray-200 border-y border-gray-200">
        {texts.faq.map((item) => (
          <details key={item.q} className="group py-5">
            <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-medium text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded">
              <h3 className="text-base font-semibold">{item.q}</h3>
              <span
                className="shrink-0 text-gray-500 transition-transform group-open:rotate-45 text-xl leading-none"
                aria-hidden="true"
              >
                +
              </span>
            </summary>
            <p className="mt-3 text-sm text-gray-600 leading-relaxed pr-8">
              {item.a}
            </p>
          </details>
        ))}
      </div>
    </section>
  </>
);

export default LandingSections;