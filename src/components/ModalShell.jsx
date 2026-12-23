import React from 'react'
import { useEscapeKey } from '../hooks/useEscapeKey'
import { getThemeStyles } from '../utils/themeClasses'
import { IconClose } from './UiIcons'

export function ModalShell({
  resolvedTheme = 'light',
  onClose,
  ariaLabel,
  titleContent,
  headerActions = null,
  maxWidthClass = 'max-w-3xl',
  heightClass = 'max-h-[88vh]',
  backdropClass = 'bg-slate-950/65 p-3 sm:p-6',
  footerLeft = null,
  closeLabel = 'Fermer',
  children
}) {
  useEscapeKey(onClose)
  const theme = getThemeStyles(resolvedTheme)

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
      className={`fixed inset-0 z-50 flex items-center justify-center backdrop-blur-xs animate-fade-in ${backdropClass}`}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        className={`border rounded-lg shadow-2xl w-full flex flex-col overflow-hidden ${maxWidthClass} ${heightClass} ${theme.modalShell}`}
      >
        {/* Cisco Window Titlebar */}
        <div className="bg-linear-to-r from-[#0b2239] via-[#003f60] to-[#005073] text-white px-4 py-2.5 flex items-center justify-between gap-2 text-xs font-semibold border-b border-[#061829] shrink-0">
          <div className="flex items-center gap-2 min-w-0">{titleContent}</div>
          <div className="flex items-center gap-2 shrink-0">
            {headerActions}
            <button
              type="button"
              onClick={onClose}
              className="p-1 hover:bg-red-600/90 rounded text-slate-200 hover:text-white transition-colors cursor-pointer"
              title="Fermer (Échap)"
              aria-label="Fermer la fenêtre"
            >
              <IconClose size={15} />
            </button>
          </div>
        </div>

        {/* Main Modal Content */}
        {children}

        {/* Footer */}
        <div
          className={`border-t px-4 py-2 flex items-center justify-between gap-3 text-xs shrink-0 ${theme.modalChrome}`}
        >
          <div className="min-w-0">{footerLeft}</div>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 bg-[#005073] hover:bg-[#006694] text-white rounded-md text-xs font-semibold transition-colors cursor-pointer shrink-0"
          >
            {closeLabel}
          </button>
        </div>
      </div>
    </div>
  )
}
