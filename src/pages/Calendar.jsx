import React, { useEffect, useState } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import PageBanner from '../components/common/PageBanner';
import Container from '../components/common/Container';
import Breadcrumb from '../components/common/Breadcrumb';
import api from '../services/api';

export default function Calendar() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedEvent, setSelectedEvent] = useState(null);

  useEffect(() => {
    api
      .get('/calendar')
      .then((res) => setItems(res.data?.data || []))
      .finally(() => setLoading(false));
  }, []);

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();

  return (
    <div>
      <PageBanner eyebrow="Academic Schedule" title="School Calendar" subtitle="Academic terms, examinations, holidays, and key institutional dates." />
      <Breadcrumb items={[{ label: 'News & Events', to: '/calendar' }, { label: 'Calendar' }]} />
      <div className="py-16 bg-white">
        <Container>
          {loading ? (
            <div className="h-96 rounded-2xl bg-gray-200/70 animate-pulse" />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 bg-[#FAFAF7] rounded-2xl border border-gray-200 p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-serif text-2xl font-bold text-[#17344E]">
                    {currentMonth.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}
                  </h2>
                  <div className="flex gap-2">
                    <button onClick={() => setCurrentMonth(new Date(year, month - 1, 1))} className="p-2 rounded-lg bg-white border hover:bg-gray-50 cursor-pointer"><ChevronLeft className="w-4 h-4" /></button>
                    <button onClick={() => setCurrentMonth(new Date(year, month + 1, 1))} className="p-2 rounded-lg bg-white border hover:bg-gray-50 cursor-pointer"><ChevronRight className="w-4 h-4" /></button>
                  </div>
                </div>
                <div className="grid grid-cols-7 gap-2 text-center text-xs font-bold text-[#646B73]">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => <div key={d} className="py-1">{d}</div>)}
                </div>
                <div className="grid grid-cols-7 gap-2">
                  {Array.from({ length: firstDay }).map((_, i) => <div key={`e-${i}`} className="h-20 rounded-lg bg-white/50" />)}
                  {Array.from({ length: daysInMonth }).map((_, i) => {
                    const day = i + 1;
                    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                    const dayEvents = items.filter((it) => it.eventDate && it.eventDate.slice(0, 10) === dateStr);
                    return (
                      <div key={day} className={`h-20 rounded-lg border p-1.5 overflow-y-auto ${dayEvents.length ? 'bg-white border-[#C9A66B]' : 'bg-white border-gray-200'}`}>
                        <div className="text-xs font-bold text-[#17344E]">{day}</div>
                        {dayEvents.map((ev) => (
                          <button key={ev._id} onClick={() => setSelectedEvent(ev)} className="w-full text-left mt-1 px-1.5 py-0.5 rounded bg-[#234E78] text-white text-[10px] truncate cursor-pointer">
                            {ev.title}
                          </button>
                        ))}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-serif text-xl font-bold text-[#17344E]">
                  {selectedEvent ? 'Event Details' : 'Upcoming Events'}
                </h3>
                {selectedEvent ? (
                  <div className="p-6 rounded-2xl bg-[#FAFAF7] border border-[#C9A66B] space-y-2">
                    <span className="text-[11px] font-bold uppercase text-[#C9A66B]">{selectedEvent.category}</span>
                    <h4 className="font-serif text-lg font-bold text-[#17344E]">{selectedEvent.title}</h4>
                    <p className="text-xs text-[#646B73] flex items-center gap-1.5">
                      <CalendarIcon className="w-3.5 h-3.5" />
                      {new Date(selectedEvent.eventDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </p>
                    {selectedEvent.venue && (
                      <p className="text-xs text-[#646B73] flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5" /> {selectedEvent.venue}
                      </p>
                    )}
                    {selectedEvent.description && <p className="text-xs text-[#646B73] pt-2">{selectedEvent.description}</p>}
                    <button onClick={() => setSelectedEvent(null)} className="mt-2 text-xs font-bold text-[#234E78] hover:underline cursor-pointer">Show all upcoming</button>
                  </div>
                ) : items.length === 0 ? (
                  <p className="text-sm text-[#646B73]">No calendar events scheduled.</p>
                ) : (
                  <div className="space-y-3">
                    {items.slice(0, 6).map((ev) => (
                      <div key={ev._id} onClick={() => setSelectedEvent(ev)} className="p-4 rounded-xl bg-[#FAFAF7] border border-gray-200 hover:border-[#234E78] cursor-pointer">
                        <span className="text-[10px] font-bold uppercase text-[#C9A66B]">{ev.category}</span>
                        <h4 className="font-semibold text-sm text-[#17344E]">{ev.title}</h4>
                        <p className="text-xs text-[#646B73] mt-0.5">{new Date(ev.eventDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </Container>
      </div>
    </div>
  );
}
