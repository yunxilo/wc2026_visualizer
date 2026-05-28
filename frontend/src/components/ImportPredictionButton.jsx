import { Upload } from 'lucide-react';

export default function ImportPredictionButton({ onImport }) {
  const handleFile = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const text = await file.text();
      onImport(JSON.parse(text));
    } catch {
      onImport(null);
    } finally {
      event.target.value = '';
    }
  };

  return (
    <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-black/15 bg-white px-4 py-3 text-sm font-bold text-black transition hover:bg-zinc-100">
      <Upload size={16} />
      Import JSON
      <input
        accept="application/json"
        className="sr-only"
        type="file"
        onChange={handleFile}
      />
    </label>
  );
}
