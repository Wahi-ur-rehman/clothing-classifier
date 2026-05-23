import { useState, type ChangeEvent } from 'react';

type Prediction = {
  model: string;
  predicted_label: string;
  confidence: number;
  top_classes: Array<{ label: string; confidence: number }>;
};

type StatusState = {
  kind: 'idle' | 'predicting' | 'ready' | 'error';
  text: string;
};

const CLOTHING_LABELS: Record<string, string> = {
  'T-shirt/top': 'T-shirt / top',
  Trouser: 'Trouser',
  Pullover: 'Pullover',
  Dress: 'Dress',
  Coat: 'Coat',
  Sandal: 'Sandal',
  Shirt: 'Shirt',
  Sneaker: 'Sneaker',
  Bag: 'Bag',
  'Ankle boot': 'Ankle boot',
};

function formatPercent(value: number) {
  return `${(value * 100).toFixed(2)}%`;
}

function getFriendlyLabel(label: string) {
  return CLOTHING_LABELS[label] || label;
}

export default function App() {
  const [status, setStatus] = useState<StatusState>({
    kind: 'idle',
    text: 'Upload a clothing photo to get a classification.',
  });
  const [isPredicting, setIsPredicting] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [fileName, setFileName] = useState('');
  const [prediction, setPrediction] = useState<Prediction | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handlePrediction(file: File) {
    setError(null);
    setIsPredicting(true);
    setPrediction(null);
    setStatus({ kind: 'predicting', text: 'Analyzing your image...' });

    try {
      const reader = new FileReader();
      const base64 = await new Promise<string>((resolve, reject) => {
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = () => reject(reader.error || new Error('Unable to read the image.'));
        reader.readAsDataURL(file);
      });

      const response = await fetch('/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64: base64, model: 'cnn' }),
      });

      const payload = await response.json();
      if (!response.ok) {
        throw new Error(payload.error || 'Prediction failed.');
      }

      setPrediction(payload as Prediction);
      setStatus({
        kind: 'ready',
        text: `Predicted: ${getFriendlyLabel((payload as Prediction).predicted_label)}`,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Prediction failed.');
      setStatus({ kind: 'error', text: 'Could not classify the image. Try another photo.' });
    } finally {
      setIsPredicting(false);
    }
  }

  function onUploadChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    setFileName(file.name);
    setPreview((current) => {
      if (current) {
        URL.revokeObjectURL(current);
      }

      return URL.createObjectURL(file);
    });

    void handlePrediction(file);
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(99,102,241,0.16),_transparent_28%),linear-gradient(180deg,#fff9f4_0%,#ffffff_100%)] px-4 pb-16 pt-6 text-on-surface sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-5xl flex-col gap-6">
        <section className="rounded-[32px] border border-white/70 bg-white/80 p-6 shadow-[0_30px_120px_rgba(15,23,42,0.08)] sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-memory-indigo">Clothes classifier</p>
          <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Upload an image and identify the clothing category instantly.</h1>
          <p className="mt-4 text-base leading-7 text-on-surface-variant">
            This app accepts JPG, PNG, WEBP, grayscale, black-and-white, and RGB images and returns the closest clothing category from the trained model.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <label className="rounded-full bg-memory-indigo px-5 py-3 text-sm font-bold text-white shadow-[0_12px_30px_rgba(79,70,229,0.35)] transition hover:bg-memory-indigo/90">
              <input type="file" accept="image/*" className="hidden" onChange={onUploadChange} />
              Choose image
            </label>
            <span className="rounded-full border border-outline-variant bg-surface-container px-4 py-2 text-sm text-on-surface-variant">
              {fileName || 'No file selected yet'}
            </span>
          </div>

          <p className={`mt-4 text-sm font-semibold ${status.kind === 'error' ? 'text-red-600' : 'text-on-surface-variant'}`}>
            {status.text}
          </p>
        </section>

        {error ? (
          <div className="rounded-3xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        ) : null}

        <section className="grid gap-4 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-[28px] border border-white/70 bg-white/80 p-5 shadow-[0_20px_80px_rgba(79,70,229,0.08)]">
            <div className="mb-3 flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-outline">Preview</p>
                <h2 className="mt-2 text-xl font-black text-on-surface">Your uploaded image</h2>
              </div>
              <span className="rounded-full bg-surface-container px-3 py-1 text-xs font-bold text-memory-indigo">
                {isPredicting ? 'Analyzing' : 'Ready'}
              </span>
            </div>
            <div className="min-h-[300px] rounded-[24px] bg-surface-container p-4">
              {preview ? (
                <img src={preview} alt="Uploaded preview" className="h-full max-h-[300px] w-full rounded-2xl object-contain" />
              ) : (
                <div className="flex h-full min-h-[300px] items-center justify-center rounded-2xl border border-dashed border-outline-variant text-center text-sm text-on-surface-variant">
                  Upload a photo to preview it here.
                </div>
              )}
            </div>
          </div>

          <div className="rounded-[28px] border border-white/70 bg-white/80 p-5 shadow-[0_20px_80px_rgba(79,70,229,0.08)]">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-outline">Prediction</p>
            <h2 className="mt-2 text-2xl font-black text-on-surface">
              {prediction ? getFriendlyLabel(prediction.predicted_label) : 'Waiting for upload'}
            </h2>
            <p className="mt-3 text-sm text-on-surface-variant">
              {prediction
                ? `The model matched this image as ${getFriendlyLabel(prediction.predicted_label)} with ${formatPercent(prediction.confidence)} confidence.`
                : 'Choose an image to see the clothing category and confidence score.'}
            </p>

            {prediction ? (
              <div className="mt-5 rounded-[24px] bg-surface-container p-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-semibold text-on-surface">Confidence</span>
                  <span className="text-base font-black text-memory-indigo">{formatPercent(prediction.confidence)}</span>
                </div>
                <div className="mt-4 space-y-2">
                  {prediction.top_classes.map((item) => (
                    <div key={`${prediction.model}-${item.label}`} className="flex items-center justify-between gap-3 rounded-2xl bg-white px-3 py-2">
                      <span className="text-sm text-on-surface-variant">{getFriendlyLabel(item.label)}</span>
                      <span className="text-sm font-semibold text-on-surface">{formatPercent(item.confidence)}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </section>
      </div>
    </div>
  );
}
