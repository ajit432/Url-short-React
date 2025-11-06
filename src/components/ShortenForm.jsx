import React, { useState } from 'react';
import { shortenUrl } from '../api';

export default function ShortenForm({ onCreated }) {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    if (!url) return setError('Please enter a URL');
    setLoading(true);
    try {
      const res = await shortenUrl(url);
      setResult(res.data.shortUrl || `${res.data.shortId}`);
      setUrl('');
      onCreated && onCreated();
    } catch (err) {
      setError(err?.response?.data?.message || err?.response?.data?.error || 'Server error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white shadow rounded p-6">
      <form onSubmit={submit} className="flex gap-2">
        <input
          className="flex-1 p-3 border rounded outline-none focus:ring"
          placeholder="Paste a long URL (e.g. a YouTube link)"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
        <button
          className="px-4 py-2 bg-indigo-600 text-white rounded disabled:opacity-60"
          disabled={loading}
          type="submit"
        >
          {loading ? 'Shortening...' : 'Shorten'}
        </button>
      </form>

      {error && <div className="mt-3 text-red-600">{error}</div>}

      {result && (
        <div className="mt-3">
          <div className="text-sm text-slate-500">Short URL</div>
          <a className="text-indigo-700 break-words" href={result} target="_blank" rel="noreferrer">
            {result}
          </a>
        </div>
      )}
    </div>
  );
}
