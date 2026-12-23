import React from 'react'
import { ModalShell } from './ModalShell'
import { IconFileText, IconExternalLink, IconDownload } from './UiIcons'

// Only allow same-origin relative PDF paths (blocks javascript:, data:, protocol-relative //, external origins, path traversal)
export function isSafePdfUrl(url) {
  if (typeof url !== 'string') return false
  const trimmed = url.trim()
  if (!trimmed || trimmed.includes('..') || trimmed.includes('\\') || trimmed.includes('//')) return false
  return /^(\.?\/)[a-zA-Z0-9._/-]+\.pdf$/i.test(trimmed)
}

export function PdfViewerModal({ doc, resolvedTheme = 'light', onClose }) {
  if (!doc || !isSafePdfUrl(doc.url)) return null

  const title = doc.title || doc.label

  return (
    <ModalShell
      resolvedTheme={resolvedTheme}
      onClose={onClose}
      ariaLabel={`Visionneuse PDF : ${title}`}
      maxWidthClass="max-w-5xl"
      heightClass="h-[92vh]"
      backdropClass="bg-slate-950/75 p-2 sm:p-4"
      titleContent={
        <>
          <IconFileText size={15} className="text-sky-300 shrink-0" />
          <span className="font-bold truncate">{title}</span>
          <span className="hidden sm:inline bg-white/15 text-sky-100 text-[9.5px] px-2 py-0.5 rounded font-mono">
            PDF
          </span>
        </>
      }
      headerActions={
        <>
          <a
            href={doc.url}
            download
            className="px-2.5 py-1 bg-white/10 hover:bg-white/20 text-white rounded text-[11px] font-medium transition-colors inline-flex items-center gap-1.5"
            title="Télécharger le PDF"
          >
            <IconDownload size={13} />
            <span className="hidden sm:inline">Télécharger</span>
          </a>
          <a
            href={doc.url}
            target="_blank"
            rel="noopener noreferrer"
            className="px-2.5 py-1 bg-white/10 hover:bg-white/20 text-white rounded text-[11px] font-medium transition-colors inline-flex items-center gap-1.5"
            title="Ouvrir dans un nouvel onglet"
          >
            <IconExternalLink size={13} />
            <span className="hidden md:inline">Nouvel onglet</span>
          </a>
        </>
      }
      footerLeft={
        <span className="text-[11px] opacity-80 font-mono truncate block">
          Document : {doc.url}
        </span>
      }
    >
      <div className="flex-1 bg-slate-900 relative">
        <iframe src={doc.url} title={title} className="w-full h-full border-0" />
      </div>
    </ModalShell>
  )
}
