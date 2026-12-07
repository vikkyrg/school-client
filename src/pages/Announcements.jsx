import React, { useEffect, useState } from 'react';
import { Megaphone, Calendar, AlertCircle } from 'lucide-react';
import PageBanner from '../components/common/PageBanner';
import Container from '../components/common/Container';
import Breadcrumb from '../components/common/Breadcrumb';
import api from '../services/api';

export default function Announcements() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get('/announcements')
      .then((res) => setItems(res.data?.data || []))
      .catch((err) => setError(err.response?.data?.message || 'Unable to load announcements.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <PageBanner eyebrow="Official Notices" title="Announcements" subtitle="Important circulars, examination notices, and updates from the administration." />
      <Breadcrumb items={[{ label: 'News & Events', to: '/announcements' }, { label: 'Announcements' }]} />
      <div className="py-16 bg-white">
        <Container>
          <div className="max-w-4xl mx-auto space-y-4">
            {loading ? (
              [1, 2, 3].map((i) => <div key={i} className="h-24 rounded-2xl bg-gray-200/70 animate-pulse" />)
            ) : error ? (
              <p className="text-center text-sm text-red-600 py-12">{error}</p>
            ) : items.length === 0 ? (
              <div className="text-center py-14 rounded-2xl bg-[#FAFAF7] border border-gray-200 text-[#646B73]">
                <Megaphone className="w-9 h-9 text-[#C9A66B] mx-auto mb-2" />
                <p className="text-sm font-medium">No active announcements at the moment.</p>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item._id}
                  className={`p-6 rounded-2xl border transition-all ${
                    item.isImportant
                      ? 'bg-amber-50/70 border-[#C9A66B] shadow-sm'
                      : 'bg-[#FAFAF7] border-gray-200'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#234E78]/10 text-[#234E78] text-[11px] font-bold uppercase">
                        {item.category}
                      </span>
                      {item.isImportant && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#C9A66B] text-[#17344E] text-[11px] font-bold uppercase">
                          <AlertCircle className="w-3 h-3" /> Important
                        </span>
                      )}
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#646B73]">
                      <Calendar className="w-3.5 h-3.5" />
                      {new Date(item.announcementDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#17344E]">{item.title}</h3>
                  <p className="mt-1.5 text-sm text-[#646B73] leading-relaxed">{item.description}</p>
                </div>
              ))
            )}
          </div>
        </Container>
      </div>
    </div>
  );
}
