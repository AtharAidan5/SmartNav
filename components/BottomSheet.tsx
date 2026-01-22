
import React from 'react';

interface BottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
}

const BottomSheet: React.FC<BottomSheetProps> = ({ isOpen, onClose, children, title }) => {
  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-30 z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
        aria-hidden="true"
      ></div>
      
      {/* Sheet */}
      <div
        className={`absolute bottom-0 left-0 right-0 bg-gray-50 dark:bg-gray-800 rounded-t-2xl shadow-2xl transition-transform duration-300 ease-in-out z-40 flex flex-col`}
        style={{ maxHeight: '80vh', transform: isOpen ? 'translateY(0)' : 'translateY(100%)' }}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={title || "Information panel"}
      >
        <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex-shrink-0">
          <div className="w-12 h-1.5 bg-gray-300 dark:bg-gray-600 rounded-full mx-auto" aria-hidden="true"></div>
           <div className="flex justify-center items-center relative h-8 mt-2">
            {title && <h2 className="text-xl font-bold text-center font-display text-gray-800 dark:text-white">{title}</h2>}
            <button onClick={onClose} className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800 dark:hover:text-white p-2 rounded-full" aria-label="Close panel">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </div>
        </div>
        <div className="overflow-y-auto px-0">
          {children}
        </div>
      </div>
    </>
  );
};

export default BottomSheet;
