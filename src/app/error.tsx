'use client';

interface ErrorPageProps {
  error: Error;
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-red-50 px-4">
      <h1 className="mb-2 text-xl font-bold text-red-700">
        予期しないエラーが発生しました
      </h1>
      <p className="mb-4 text-red-600">{error.message}</p>
      <button
        type="button"
        onClick={reset}
        className="rounded bg-red-600 px-4 py-2 text-white hover:bg-red-700"
      >
        再読み込み
      </button>
    </div>
  );
}
