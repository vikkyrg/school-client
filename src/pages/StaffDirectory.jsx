import PageBanner from '../components/common/PageBanner';
import React, { useEffect, useState } from 'react';
import Container from '../components/common/Container';
import Breadcrumb from '../components/common/Breadcrumb';
import api from '../services/api';
import { Search, Users } from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_URL || '/api';

const STAFF_CATEGORIES = [
  'All',
  'Stracey Memorial Composite PU College',
  'Stracey Memorial High School',
  'Stracey Memorial Primary School',
  'Physical Education',
];

export default function StaffDirectory() {
  const [staffList, setStaffList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedCat, setSelectedCat] = useState('All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    api
      .get('/staff')
      .then((res) => setStaffList(res.data?.data || []))
      .catch((err) => setError(err.response?.data?.message || 'Unable to load faculty directory.'))
      .finally(() => setLoading(false));
  }, []);

  const filteredStaff = staffList.filter((s) => {
    const matchesCat =
      selectedCat === 'All' || s.institution === selectedCat || s.department === selectedCat;
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      s.name?.toLowerCase().includes(q) ||
      s.designation?.toLowerCase().includes(q) ||
      s.department?.toLowerCase().includes(q) ||
      s.institution?.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  return (
    <div>
      <PageBanner
        eyebrow="Educators & Mentors"
        title="Faculty & Staff Directory"
        subtitle="Meet the experienced principals, headmistresses, lecturers, and teachers dedicated to student progress at Stracey."
      />

      <Breadcrumb items={[{ label: 'Community', to: '/staff' }, { label: 'Faculty Directory' }]} />

      <div className="py-16 bg-white">
        <Container>
          {/* Filters */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-12">
            <div className="flex flex-wrap items-center gap-2">
              {STAFF_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCat(cat)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    selectedCat === cat
                      ? 'bg-[#234E78] text-white'
                      : 'bg-[#F1F3F0] text-[#646B73] hover:bg-gray-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-64">
              <input
                type="text"
                placeholder="Search faculty..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-full border border-gray-300 text-xs focus:outline-none focus:ring-2 focus:ring-[#234E78]"
              />
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-96 rounded-2xl bg-gray-200/70 animate-pulse" />
              ))}
            </div>
          ) : error ? (
            <p className="text-center text-sm text-red-600 py-12">{error}</p>
          ) : filteredStaff.length === 0 ? (
            <div className="text-center py-14 rounded-2xl bg-[#FAFAF7] border border-gray-200 text-[#646B73]">
              <Users className="w-9 h-9 text-[#C9A66B] mx-auto mb-2" />
              <p className="text-sm font-medium">No staff members found.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredStaff.map((staff) => (
                <div
                  key={staff._id}
                  className="rounded-2xl overflow-hidden bg-[#FAFAF7] border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
                >
                  <div className="h-64 overflow-hidden relative bg-gray-100">
                    <img
                      src={`${API_BASE}/staff/${staff._id}/image`}
                      alt={staff.name}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#17344E]/80 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <span className="text-[11px] font-bold text-[#C9A66B] uppercase tracking-wider">
                        {staff.department}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <h3 className="font-serif text-xl font-bold text-[#17344E]">
                        {staff.name}
                      </h3>
                      <p className="text-xs text-[#234E78] font-semibold mt-0.5">
                        {staff.designation}
                      </p>
                      <p className="text-xs text-[#646B73] mt-1">
                        {staff.institution}
                      </p>
                      <div className="pt-3 border-t border-gray-200 text-xs text-[#646B73] space-y-1">
                        <p><strong>Qualification:</strong> {staff.qualification}</p>
                        {staff.experience && (
                          <p><strong>Experience:</strong> {staff.experience}</p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Container>
      </div>
    </div>
  );
}
