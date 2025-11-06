import React, { useState } from 'react';
import ShortenForm from './components/ShortenForm';
import UrlList from './components/UrlList';

export default function App() {
  const [refreshKey, setRefreshKey] = useState(0);
  return (
    <div className="min-h-screen p-6 md:p-12">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">URL Shortener</h1>
        <ShortenForm onCreated={() => setRefreshKey(k => k + 1)} />
        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-3">Recent</h2>
          <UrlList key={refreshKey} />
        </div>
      </div>
    </div>
  );
}
