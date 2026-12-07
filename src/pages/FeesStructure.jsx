import PageBanner from '../components/common/PageBanner';
import React, { useEffect, useState } from 'react';
import Container from '../components/common/Container';
import SectionHeading from '../components/common/SectionHeading';
import Breadcrumb from '../components/common/Breadcrumb';
import Button from '../components/common/Button';
import api from '../services/api';
import { ArrowRight } from 'lucide-react';

const formatINR = (amount) => `₹${Number(amount || 0).toLocaleString('en-IN')}`;

export default function FeesStructure() {
  const [items, setItems] = useState([]);
  const [settings, setSettings] = useState({
    pageTitle: 'Pre-University Course Fees (Indicative)',
    pageDescription:
      'Fees are structured to provide modern laboratory maintenance, computer access, and library resources without prohibitive costs.',
    feeNote:
      '* Note: Fee figures are approximate and subject to annual management resolution and board curriculum updates. Structured installments are available upon request at the accounts office.',
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;
    const fetchFees = async () => {
      try {
        const res = await api.get('/fee-structure');
        if (mounted && res.data?.success) {
          setItems(res.data.data || []);
          if (res.data.settings) {
            setSettings((prev) => ({
              pageTitle: res.data.settings.pageTitle || prev.pageTitle,
              pageDescription: res.data.settings.pageDescription || prev.pageDescription,
              feeNote: res.data.settings.feeNote || prev.feeNote,
            }));
          }
        }
      } catch (err) {
        if (mounted) {
          setError(err.response?.data?.message || 'Unable to load fee structure right now.');
        }
      } finally {
        if (mounted) setLoading(false);
      }
    };
    fetchFees();
    return () => {
      mounted = false;
    };
  }, []);

  // Split title so the last two words get the gold highlight when matching default style
  const titleWords = settings.pageTitle.trim().split(' ');
  const primaryPart =
    titleWords.length > 2 ? titleWords.slice(0, -2).join(' ') : settings.pageTitle;
  const highlightPart = titleWords.length > 2 ? titleWords.slice(-2).join(' ') : '';

  return (
    <div>
      <PageBanner
        eyebrow="Transparent Tuition"
        title="Fee Structure & Guidelines"
        subtitle="Stracey Memorial is committed to moderate, accessible fees with installment facilities for all deserving students."
      />

      <Breadcrumb items={[{ label: 'Admissions', to: '/admissions' }, { label: 'Fee Structure' }]} />

      <div className="py-16 bg-white">
        <Container>
          <div className="max-w-4xl mx-auto space-y-12">
            <SectionHeading
              badge="Moderate & Inclusive"
              primaryPart={primaryPart}
              highlightPart={highlightPart}
              subtitle={settings.pageDescription}
            />

            {/* Fee Table */}
            <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#17344E] text-white">
                    <th className="p-4 font-serif">Stream / Course</th>
                    <th className="p-4 font-serif">Subject Combination</th>
                    <th className="p-4 font-serif">Approx. I PUC Fee</th>
                    <th className="p-4 font-serif">Approx. II PUC Fee</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {loading ? (
                    Array.from({ length: 4 }).map((_, idx) => (
                      <tr key={idx}>
                        <td colSpan={4} className="p-4">
                          <div className="h-5 bg-gray-200/70 rounded animate-pulse" />
                        </td>
                      </tr>
                    ))
                  ) : error ? (
                    <tr>
                      <td colSpan={4} className="p-6 text-center text-red-600 text-xs">
                        {error}
                      </td>
                    </tr>
                  ) : items.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="p-6 text-center text-[#646B73] text-sm">
                        No fee structure records available at the moment.
                      </td>
                    </tr>
                  ) : (
                    items.map((item) => (
                      <tr key={item._id} className="hover:bg-[#FAFAF7]">
                        <td className="p-4 font-semibold text-[#17344E]">{item.streamName}</td>
                        <td className="p-4 text-[#646B73]">{item.subjectCombination}</td>
                        <td className="p-4 font-bold text-[#234E78]">
                          {formatINR(item.firstPucFee)}
                        </td>
                        <td className="p-4 text-[#646B73]">{formatINR(item.secondPucFee)}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {settings.feeNote && (
              <p className="text-xs text-[#646B73] italic">{settings.feeNote}</p>
            )}

            {/* School Fees Notice */}
            <div className="p-6 rounded-2xl bg-[#FAFAF7] border border-gray-200 space-y-3">
              <h4 className="font-serif text-xl font-bold text-[#17344E]">
                Nursery, Primary &amp; High School Fees
              </h4>
              <p className="text-sm text-[#646B73] leading-relaxed">
                Fees for Stracey Memorial Nursery, Primary School (Classes 1–7), and High School (Classes 8–10) are regulated by the Stracey Memorial Education Society and kept accessible. Please contact the administrative desk on St. Mark's Road for the exact prospectus and class-wise fee schedules.
              </p>
              <div className="pt-2">
                <Button to="/admission-enquiry" variant="primary" size="sm" icon={ArrowRight}>
                  Enquire at Accounts Desk
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
}
