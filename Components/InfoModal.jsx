var { useState, useEffect, useRef, useCallback, useMemo, useContext, useReducer, useLayoutEffect, memo, lazy, Suspense } = React;

function InfoModal({ open, onClose, title, children }) {
  const modalRef = useRef();

  // Close modal when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        onClose();
      }
    };

    if (open) {
      document.addEventListener('mousedown', handleClickOutside);
      // Prevent body scroll when modal is open
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      // Re-enable body scroll when modal is closed
      document.body.style.overflow = 'unset';
    };
  }, [open, onClose]);

  // Close modal with Escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.keyCode === 27) { // Escape key
        onClose();
      }
    };

    if (open) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div 
        ref={modalRef}
        className="bg-white rounded-lg shadow-xl max-w-7xl w-full max-h-[90vh] overflow-y-auto relative"
      >
        {/* Modal Header with Close Button */}
        <div className="p-4 border-b border-gray-200 relative">
          <h2 className="text-2xl md:text-3xl font-extrabold text-emerald-800 text-center">{title}</h2>
          <button 
            onClick={onClose} 
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 text-2xl font-bold"
          >
            ✕
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-5 text-gray-700 text-sm leading-relaxed">
          {children}
        </div>

        {/* Modal Footer with Close Button */}
        <div className="flex justify-center p-4 border-t border-gray-200">
          <button 
            onClick={onClose}
            className="bg-emerald-600 text-white px-6 py-2 rounded-lg hover:bg-emerald-700 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
