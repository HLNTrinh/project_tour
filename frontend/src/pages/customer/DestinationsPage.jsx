import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { formatVnd } from '../../utils/format';
import CustomerLayout from '../../components/layout/CustomerLayout';
import SceneArtwork from '../../components/common/SceneArtwork';

export default function DestinationsPage() {
  const { destinations, showToast } = useApp();
  const navigate = useNavigate();
  const [regionTab, setRegionTab] = useState('Tất cả');
  const [searchQ, setSearchQ] = useState('');

  const tabs = [
    { k: 'Tất cả', l: `Tất cả (${destinations.length})` },
    { k: 'Miền Bắc', l: `Miền Bắc (${destinations.filter((d) => d.region === 'Miền Bắc').length})` },
    { k: 'Miền Trung', l: `Miền Trung (${destinations.filter((d) => d.region === 'Miền Trung').length})` },
    { k: 'Miền Nam & Đảo', l: `Miền Nam & Đảo (${destinations.filter((d) => d.region === 'Miền Nam & Đảo').length})` },
  ];

  const list = destinations.filter((d) => {
    const okRegion = regionTab === 'Tất cả' || d.region === regionTab;
    const okSearch =
      !searchQ.trim() ||
      d.name.toLowerCase().includes(searchQ.toLowerCase()) ||
      d.province.toLowerCase().includes(searchQ.toLowerCase());
    return okRegion && okSearch;
  });

  return (
    <CustomerLayout>
      <section className="relative bg-[#0F172A] text-white py-14 overflow-hidden">
        <div className="absolute inset-0 opacity-45">
          <SceneArtwork scene="danang" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-[#38BDF8]">Hành trình khắp ba miền</div>
            <h1 className="text-3xl sm:text-4xl font-bold">Khám phá điểm đến Việt Nam</h1>
          </div>
          <div className="flex items-center gap-6">
            <div><div className="text-2xl font-bold">8+</div><div className="text-xs text-slate-300">Điểm đến</div></div>
            <div><div className="text-2xl font-bold">140</div><div className="text-xs text-slate-300">Tour chọn lọc</div></div>
            <div><div className="text-2xl font-bold">3</div><div className="text-xs text-slate-300">Miền di sản</div></div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {tabs.map((t) => (
              <button
                key={t.k}
                type="button"
                onClick={() => setRegionTab(t.k)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                  regionTab === t.k
                    ? 'bg-[#0369A1] text-white'
                    : 'bg-white border border-[#E2E8F0] text-[#475569] hover:bg-slate-50'
                }`}
              >
                {t.l}
              </button>
            ))}
          </div>
          <input
            type="text"
            value={searchQ}
            onChange={(e) => setSearchQ(e.target.value)}
            placeholder="Tìm điểm đến, tỉnh thành..."
            className="vt-input !w-64 text-xs"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {list.map((d) => (
            <div key={d.id} className="vt-card vt-card-hover overflow-hidden flex flex-col">
              <div className="relative h-40 overflow-hidden">
                <SceneArtwork scene={d.scene} />
                <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-slate-900/75 text-white text-[11px] font-semibold">
                  {d.region}
                </span>
                <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-white/95 text-[#0F172A] text-[11px] font-bold">
                  {d.tours} tour
                </span>
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-[#0F172A]">{d.name}</h2>
                  <div className="text-xs text-[#0284C7] font-semibold">{d.province}</div>
                  <p className="text-xs text-[#475569] mt-1.5 line-clamp-2">{d.desc}</p>
                </div>
                <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between">
                  <div>
                    <div className="text-[11px] text-[#475569]">Giá từ</div>
                    <div className="font-bold text-[#0F172A] tabular-nums">{formatVnd(d.fromPrice)}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate(`/tours?dest=${encodeURIComponent(d.name)}`)}
                    className="text-xs font-bold text-[#0284C7] hover:underline cursor-pointer"
                  >
                    Xem tour →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="vt-card p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4 bg-[#E0F2FE]/40 border-[#BAE6FD]">
          <div>
            <h3 className="text-lg font-bold text-[#0F172A]">Chưa chọn được điểm đến cho kỳ nghỉ sắp tới?</h3>
            <p className="text-sm text-[#475569]">
              Khám phá toàn bộ danh sách tour hoặc liên hệ đội ngũ tư vấn hành trình của VietTrip.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/tours" className="vt-btn-blue px-4 py-2.5 text-xs">
              Khám phá tất cả tour
            </Link>
            <button
              type="button"
              onClick={() => showToast('Đội ngũ tư vấn VietTrip: 1900 6868', 'info')}
              className="vt-btn-outline px-4 py-2.5 text-xs"
            >
              Liên hệ tư vấn
            </button>
          </div>
        </div>
      </div>
    </CustomerLayout>
  );
}
