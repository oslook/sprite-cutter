import React, { useRef } from 'react';
import { X, Upload, Grid, Scissors, Download } from 'lucide-react';
import { Translations } from '../types';
import { useDialogBehaviour } from '../hooks/useDialogBehaviour';
import Button from './Button';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
  texts: Translations;
}

const STEP_ICONS = [
  { icon: <Upload size={20} />, color: 'bg-blue-100 text-blue-700' },
  { icon: <Grid size={20} />, color: 'bg-indigo-100 text-indigo-700' },
  { icon: <Scissors size={20} />, color: 'bg-orange-100 text-orange-700' },
  { icon: <Download size={20} />, color: 'bg-green-100 text-green-700' },
];

const HelpModal: React.FC<HelpModalProps> = ({ isOpen, onClose, texts }) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useDialogBehaviour(isOpen, onClose, panelRef, closeRef);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="help-modal-title"
        className="relative bg-white rounded-2xl shadow-xl w-full max-w-md max-h-[85vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200"
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 id="help-modal-title" className="text-xl font-bold text-gray-900">
              {texts.howToUse}
            </h2>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label={texts.close}
              className="text-gray-500 hover:text-gray-700 hover:bg-gray-100 p-1 rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              <X size={20} />
            </button>
          </div>

          <ol className="space-y-5">
            {texts.steps.map((step, index) => (
              <li key={step.title} className="flex items-start gap-4">
                <span
                  className={`p-3 rounded-xl shrink-0 ${STEP_ICONS[index]?.color ?? 'bg-gray-100 text-gray-700'}`}
                >
                  {STEP_ICONS[index]?.icon}
                </span>
                <span className="pt-0.5">
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1 block">
                    {index + 1}
                  </span>
                  <span className="block text-gray-900 font-medium leading-snug">
                    {step.title}
                  </span>
                  <span className="block text-sm text-gray-600 mt-1 leading-relaxed">
                    {step.desc}
                  </span>
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-8">
            <Button fullWidth onClick={onClose}>
              {texts.gotIt}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpModal;