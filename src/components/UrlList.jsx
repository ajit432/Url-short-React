import React, { useEffect, useState } from 'react';
import { listUrls } from '../api';

export default function UrlList() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchList = async () => {
    try {
      const res = await listUrls();
      setList(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  if (loading) return <div className="p-4">Loading...</div>;
  if (!list.length) return <div className="p-4 text-sm text-slate-500">No short URLs yet.</div>;

  return (
    <div className="mt-4 grid gap-3">
      {list.map((u) => (
        <div key={u.short_id} className="bg-white p-4 rounded shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div className="mb-2 sm:mb-0">
            <a className="text-indigo-600 font-medium" href={`${u.short_id.startsWith('http') ? u.short_id : `${import.meta.env.VITE_BASE_URL}/${u.short_id}`}`} target="_blank" rel="noreferrer">
              {import.meta.env.VITE_BASE_URL}/{u.short_id}
            </a>
            <div className="text-xs text-slate-500 mt-1 break-words">{u.original_url}</div>
          </div>
          <div className="text-sm text-slate-600">{u.clicks ?? 0} clicks</div>
        </div>
      ))}
    </div>
  );
}
