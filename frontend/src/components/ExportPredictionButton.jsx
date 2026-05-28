import { Download } from 'lucide-react';

export default function ExportPredictionButton({ data }) {
  const exportPrediction = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'world-cup-2026-prediction.json';
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <button
      className="inline-flex items-center justify-center gap-2 rounded-xl border border-black/15 bg-white px-4 py-3 text-sm font-bold text-black transition hover:bg-zinc-100"
      type="button"
      onClick={exportPrediction}
    >
      <Download size={16} />
      Export JSON
    </button>
  );
}
