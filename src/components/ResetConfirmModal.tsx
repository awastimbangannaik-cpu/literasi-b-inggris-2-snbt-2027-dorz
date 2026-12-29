import { AlertTriangle } from 'lucide-react';

interface ResetConfirmModalProps {
  onConfirm: () => void;
  onCancel: () => void;
}

export function ResetConfirmModal({ onConfirm, onCancel }: ResetConfirmModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reset-dialog-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
    >
      <div className="w-full max-w-md rounded-2xl border border-rose-400/40 bg-[#0b162d] p-6 shadow-2xl space-y-5">
        <div className="flex items-start gap-3.5">
          <div className="h-10 w-10 rounded-xl bg-rose-500/15 border border-rose-400/35 flex items-center justify-center shrink-0">
            <AlertTriangle className="h-5 w-5 text-rose-300" aria-hidden="true" />
          </div>
          <div className="space-y-1.5">
            <h2 id="reset-dialog-title" className="font-display text-lg font-bold text-white">
              Konfirmasi Reset Progres
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Seluruh jawaban yang sudah dipilih, tanda soal, dan waktu latihan akan dihapus
              permanen dari penyimpanan browser. Kamu akan kembali ke soal nomor 1.
            </p>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-1">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-200 hover:bg-slate-800 transition cursor-pointer"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-lg bg-rose-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-rose-500 transition cursor-pointer"
          >
            Ya, Hapus &amp; Ulangi
          </button>
        </div>
      </div>
    </div>
  );
}
