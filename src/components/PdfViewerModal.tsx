import { useEffect, useRef } from 'react';

export interface PdfViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle: string;
  pdfUrl: string;
  verifyUrl?: string;
  verifyLabel?: string;
}

export default function PdfViewerModal({
  isOpen,
  onClose,
  title,
  subtitle,
  pdfUrl,
  verifyUrl,
  verifyLabel = 'Verify certificate',
}: PdfViewerModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen || !dialog) return;

    const trigger = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';

    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      if (trigger instanceof HTMLElement) trigger.focus({ preventScroll: true });
    };
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="document-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className="m-auto h-[88dvh] max-h-[88dvh] w-[calc(100%-2rem)] max-w-4xl overflow-hidden rounded-lg border border-white/20 bg-[#141a1d] p-0 text-white backdrop:bg-black/80"
    >
      <div className="flex h-full flex-col">
        <header className="border-b border-white/10 p-4">
          <p className="text-sm text-slate-400">{subtitle}</p>
          <h2 id="document-title" className="mt-1 text-lg font-medium">{title}</h2>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
            <button autoFocus type="button" onClick={onClose} className="rounded border border-white/20 px-3 py-2 hover:border-cyan-200">Close</button>
            <a href={pdfUrl} target="_blank" rel="noreferrer" className="py-2 text-cyan-200 underline">Open PDF in new tab</a>
            {verifyUrl && <a href={verifyUrl} target="_blank" rel="noreferrer" className="py-2 text-cyan-200 underline">{verifyLabel}</a>}
          </div>
        </header>
        <iframe src={pdfUrl} title={title} className="min-h-0 w-full flex-1 bg-white" />
      </div>
    </dialog>
  );
}
