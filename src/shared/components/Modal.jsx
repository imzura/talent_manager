import { useEffect } from "react";

const overlayStyle = {
  position: "fixed",
  inset: 0,
  zIndex: 50,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "1rem",
  background: "rgba(15, 23, 42, 0.45)",
  backdropFilter: "blur(8px)",
  WebkitBackdropFilter: "blur(8px)",
  animation: "fadeIn 0.2s ease",
};

function Modal({ isOpen, onClose, title, children }) {
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <>
      <style>{`
        @keyframes fadeIn  { from { opacity: 0 } to { opacity: 1 } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(14px) scale(0.98) } to { opacity: 1; transform: translateY(0) scale(1) } }
        .modal-panel-anim { animation: slideUp 0.22s cubic-bezier(0.16,1,0.3,1); }
      `}</style>

      {/* Sin onClick en el overlay — solo cierra con el botón X */}
      <div
        style={overlayStyle}
        aria-modal="true"
        role="dialog"
        aria-labelledby="modal-title"
      >
        <div
          className="modal-panel-anim relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Barra acento */}
          <div className="h-1 bg-linear-to-r from-indigo-600 via-indigo-400 to-indigo-200" />

          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 bg-gray-50 border-b border-gray-100">
            <h3 id="modal-title" className="text-base font-bold text-gray-900">
              {title}
            </h3>
            <button
              onClick={onClose}
              aria-label="Cerrar"
              className="flex items-center justify-center w-8 h-8 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-200 transition-all duration-150 hover:rotate-90"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M11 3L3 11M3 3l8 8"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          {/* Body */}
          <div className="px-6 py-5">{children}</div>
        </div>
      </div>
    </>
  );
}

export default Modal;
