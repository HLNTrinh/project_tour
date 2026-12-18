import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import CustomerLayout from '../../components/layout/CustomerLayout';
import TourCard from '../../components/common/TourCard';

export default function ExploreToursPage() {
  const { tours } = useApp();
  const [searchParams] = useSearchParams();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [destFilter, setDestFilter] = useState(searchParams.get('dest') || 'Tất cả điểm đến');
  const [catFilters, setCatFilters] = useState(() => {
    const c = searchParams.get('cat');
    return c ? [c] : [];
  });
  const [priceRange, setPriceRange] = useState('all');
  const [durationFilter, setDurationFilter] = useState('Tất cả');
  const [sortBy, setSortBy] = useState('popular');
  const [page, setPage] = useState(1);

  useEffect(() => {
    const q = searchParams.get('q');
    const d = searchParams.get('dest');
    const c = searchParams.get('cat');
    if (q !== null) setQuery(q);
    if (d) setDestFilter(d);
    if (c) setCatFilters([c]);
  }, [searchParams]);

  const toggleCat = (cat) => {
    setCatFilters((prev) => (prev.includes(cat) ? prev.filter((x) => x !== cat) : [...prev, cat]));
  };

  const resetAll = () => {
    setQuery('');
    setDestFilter('Tất cả điểm đến');
    setCatFilters([]);
    setPriceRange('all');
    setDurationFilter('Tất cả');
    setSortBy('popular');
  };

  let filtered = tours.slice();
  if (destFilter && destFilter !== 'Tất cả điểm đến') {
    filtered = filtered.filter(
      (t) =>
        t.destKey.toLowerCase().includes(destFilter.toLowerCase()) ||
        t.location.toLowerCase().includes(destFilter.toLowerCase())
    );
  }
  if (catFilters.length > 0) {
    filtered = filtered.filter((t) => catFilters.includes(t.category));
  }
  if (priceRange === 'under4') filtered = filtered.filter((t) => t.priceAdult < 4000000);
  if (priceRange === '4to6') filtered = filtered.filter((t) => t.priceAdult >= 4000000 && t.priceAdult <= 6000000);
  if (priceRange === 'over6') filtered = filtered.filter((t) => t.priceAdult > 6000000);
  if (durationFilter !== 'Tất cả') filtered = filtered.filter((t) => t.duration === durationFilter);
  if (query.trim()) {
    const q = query.trim().toLowerCase();
    filtered = filtered.filter((t) => t.title.toLowerCase().includes(q) || t.location.toLowerCase().includes(q));
  }
  if (sortBy === 'price-asc') filtered.sort((a, b) => a.priceAdult - b.priceAdult);
  if (sortBy === 'price-desc') filtered.sort((a, b) => b.priceAdult - a.priceAdult);

  return (
    <CustomerLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="text-xs text-[#475569]">
          <Link to="/" className="hover:text-[#0284C7]">Trang chủ</Link> /{' '}
          <span className="text-[#0F172A] font-semibold">Khám phá tour</span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[#0F172A]">Khám phá tour du lịch Việt Nam</h1>
            <p className="text-sm text-[#475569] mt-1">
              Hiển thị {filtered.length} trên 86 hành trình nội địa đang mở đặt chỗ.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center bg-white border border-[#CBD5E1] rounded-xl px-3 py-1.5 gap-2">
              <Search className="w-4 h-4 text-[#475569]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Tìm theo tên tour, điểm đến..."
                className="text-sm outline-none w-48 sm:w-56"
              />
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="vt-input !w-auto text-xs font-semibold"
            >
              <option value="popular">Phổ biến nhất</option>
              <option value="price-asc">Giá tăng dần</option>
              <option value="price-desc">Giá giảm dần</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-[#E0F2FE] text-[#0369A1] text-xs font-semibold">
            Đang áp dụng: {destFilter}
          </span>
          {catFilters.map((c) => (
            <span key={c} className="px-3 py-1 rounded-full bg-slate-200 text-[#0F172A] text-xs font-semibold">
              {c}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
          <aside className="vt-card p-5 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
              <h2 className="font-bold text-[#0F172A]">Bộ lọc tour</h2>
              <button type="button" onClick={resetAll} className="text-xs font-semibold text-[#0284C7] hover:underline cursor-pointer">
                Đặt lại
              </button>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#475569] mb-1.5">Điểm đến</label>
              <select
                value={destFilter}
                onChange={(e) => setDestFilter(e.target.value)}
                className="vt-input text-xs"
              >
                {['Tất cả điểm đến', 'Hạ Long', 'Đà Nẵng – Hội An', 'Phú Quốc', 'Đà Lạt', 'Sapa', 'Nha Trang'].map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            <div>
              <div className="text-xs font-semibold text-[#475569] mb-2">Loại hình tour</div>
              <div className="space-y-2 text-sm">
                {['Biển đảo', 'Núi & Cao nguyên', 'Văn hóa – Di sản', 'Ẩm thực – Miền Tây'].map((cat) => (
                  <label key={cat} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={catFilters.includes(cat)}
                      onChange={() => toggleCat(cat)}
                      className="accent-[#0284C7] w-4 h-4 rounded"
                    />
                    <span>{cat}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs font-semibold text-[#475569] mb-2">Khoảng giá</div>
              <div className="space-y-2 text-sm">
                {[
                  { k: 'all', l: 'Tất cả mức giá' },
                  { k: 'under4', l: 'Dưới 4.000.000₫' },
                  { k: '4to6', l: '4.000.000₫ – 6.000.000₫' },
                  { k: 'over6', l: 'Trên 6.000.000₫' },
                ].map((p) => (
                  <label key={p.k} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="priceF"
                      checked={priceRange === p.k}
                      onChange={() => setPriceRange(p.k)}
                      className="accent-[#0284C7]"
                    />
                    <span>{p.l}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#475569] mb-1.5">Thời lượng</label>
              <select
                value={durationFilter}
                onChange={(e) => setDurationFilter(e.target.value)}
                className="vt-input text-xs"
              >
                {['Tất cả', '2 ngày 1 đêm', '3 ngày 2 đêm', '4 ngày 3 đêm'].map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#475569] mb-1.5">Ngày khởi hành từ</label>
              <input type="text" defaultValue="18/12/2026" className="vt-input text-xs" />
            </div>
          </aside>

          <div className="lg:col-span-3 space-y-6">
            {filtered.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {filtered.map((tour) => (
                  <TourCard key={tour.id} tour={tour} showPolicy />
                ))}
              </div>
            ) : (
              <div className="vt-card p-10 text-center space-y-3">
                <div className="text-base font-bold text-[#0F172A]">Không tìm thấy tour phù hợp bộ lọc</div>
                <p className="text-sm text-[#475569]">Hãy thử xóa bớt bộ lọc để xem thêm nhiều hành trình đang mở.</p>
                <button type="button" onClick={resetAll} className="vt-btn-blue px-4 py-2 text-xs">
                  Đặt lại bộ lọc
                </button>
              </div>
            )}

            <div className="flex items-center justify-center gap-2 pt-2">
              {[1, 2, 3].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPage(p)}
                  className={`w-9 h-9 rounded-xl text-sm font-bold cursor-pointer ${
                    page === p ? 'bg-[#0369A1] text-white' : 'bg-white border border-[#E2E8F0] hover:bg-slate-50'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </CustomerLayout>
  );
}
