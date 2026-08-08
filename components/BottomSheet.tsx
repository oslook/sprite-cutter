import React, { useRef } from 'react';
import { X } from 'lucide-react';
import { useDialogBehaviour } from '../hooks/useDialogBehaviour';

interface BottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  closeLabel: string;
  children: React.ReactNode;
}

/**
 * Slide-up panel for the small-screen layout, where the settings column is
 * taller than the viewport and would otherwise push the preview two screens
 * down. Hidden from lg upwards, which keeps its own sticky sidebar.
 */
const BottomSheet: React.FC<BottomSheetProps> = ({
  isOpen,
  onClose,
  title,
  closeLabel,
  children,
}) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useDialogBehaviour(isOpen, onClose, panelRef, closeRef);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end lg:hidden">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-sheet-title"
        className="relative w-full bg-white rounded-t-2xl shadow-xl max-h-[85dvh] flex flex-col animate-in slide-in-from-bottom duration-200"
      >
        {/* Header stays put so the close button is always reachable, however
            far the settings below have been scrolled. */}
        <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-gray-100 shrink-0">
          <h2
            id="settings-sheet-title"
            className="font-semibold text-gray-900"
          >
            {title}
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="text-gray-500 hover:text-gray-700 hover:bg-gray-100 p-1.5 rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <X size={20} />
          </button>
        </div>

        <div className="overflow-y-auto custom-scrollbar px-5 py-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
          {children}
        </div>
      </div>
    </div>
  );
};

export default BottomSheet;