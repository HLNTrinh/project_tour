import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Cloud, Compass, CreditCard, Phone, RefreshCw, Search, ShieldCheck, Sun } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { WEATHER_CITIES } from '../../data/mockData';
import CustomerLayout from '../../components/layout/CustomerLayout';
import SceneArtwork from '../../components/common/SceneArtwork';
import TourCard from '../../components/common/TourCard';

export default function HomePage() {
  const { tours, categories, reviews, showToast } = useApp();
  const navigate = useNavigate();
  const [heroDest, setHeroDest] = useState('');
  const [heroDate, setHeroDate] = useState('18/12/2026');
  const [heroGuests, setHeroGuests] = useState('2 người lớn');
  const [weatherOffset, setWeatherOffset] = useState(0);

  const featuredTours = tours.filter((t) => t.featured);
  const popDests = [
    { name: 'Đà Lạt', count: '24 tour đang mở', scene: 'dalat' },
    { name: 'Hội An', count: '18 tour đang mở', scene: 'hoian' },
    { name: 'Phú Quốc', count: '21 tour đang mở', scene: 'phuquoc' },
    { name: 'Sapa', count: '15 tour đang mở', scene: 'sapa' },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/tours?q=${encodeURIComponent(heroDest.trim())}`);
  };

  return (
    <CustomerLayout>
      {/* Hero Banner */}
      <section className="relative bg-[#0F172A] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-60">
          <SceneArtwork scene="halong" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-900/65 to-slate-900/35" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-semibold backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-[#F97316]" />
              Nền tảng đặt tour du lịch nội địa Việt Nam
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold leading-tight tracking-tight">
              Khám phá Việt Nam – Hành trình của riêng bạn
            </h1>
            <p className="text-base text-slate-200 leading-relaxed max-w-2xl">
              Tìm kiếm hàng trăm tour chọn lọc từ Bắc vào Nam, gửi yêu cầu đặt chỗ nhanh chóng và được đội ngũ VietTrip xác nhận lịch trình trực tiếp với đơn vị tổ chức uy tín.
            </p>
          </div>

          <form
            onSubmit={handleSearch}
            className="mt-8 bg-white text-[#0F172A] p-3 sm:p-4 rounded-2xl shadow-xl border border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end"
          >
            <div>
              <label className="block text-xs font-semibold text-[#475569] mb-1">Điểm đến</label>
              <input
                type="text"
                value={heroDest}
                onChange={(e) => setHeroDest(e.target.value)}
                placeholder="Hạ Long, Đà Nẵng, Phú Quốc..."
                className="vt-input"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#475569] mb-1">Ngày khởi hành</label>
              <input
                type="text"
                value={heroDate}
                onChange={(e) => setHeroDate(e.target.value)}
                className="vt-input"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#475569] mb-1">Số lượng khách</label>
              <select
                value={heroGuests}
                onChange={(e) => setHeroGuests(e.target.value)}
                className="vt-input"
              >
                <option>2 người lớn</option>
                <option>2 người lớn, 1 trẻ em</option>
                <option>4 người lớn</option>
                <option>Nhóm trên 6 khách</option>
              </select>
            </div>
            <button type="submit" className="vt-btn-orange h-[40px] px-5 text-sm flex items-center justify-center gap-2">
              <Search className="w-4 h-4" />
              Tìm tour
            </button>
          </form>
        </div>
      </section>

      {/* Tour nổi bật */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-[#0F172A]">Tour nổi bật</h2>
            <p className="text-sm text-[#475569] mt-1">Những hành trình được yêu thích nhất với lịch khởi hành ổn định.</p>
          </div>
          <Link to="/tours" className="text-sm font-semibold text-[#0284C7] hover:text-[#0369A1]">
            Xem tất cả tour →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredTours.map((tour) => (
            <TourCard key={tour.id} tour={tour} />
          ))}
        </div>
      </section>

      {/* Điểm đến phổ biến */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 space-y-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-[#0F172A]">Điểm đến phổ biến</h2>
            <p className="text-sm text-[#475569] mt-1">Chọn vùng đất bạn muốn ghé thăm trong kỳ nghỉ sắp tới.</p>
          </div>
          <Link to="/destinations" className="text-sm font-semibold text-[#0284C7] hover:text-[#0369A1]">
            Tất cả điểm đến →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {popDests.map((d) => (
            <div
              key={d.name}
              onClick={() => navigate(`/tours?dest=${encodeURIComponent(d.name)}`)}
              className="group relative h-56 rounded-2xl overflow-hidden cursor-pointer border border-[#E2E8F0] shadow-sm"
            >
              <div className="w-full h-full group-hover:scale-105 transition duration-300">
                <SceneArtwork scene={d.scene} />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <div className="text-lg font-bold">{d.name}</div>
                <div className="text-xs text-slate-200 mt-0.5">{d.count}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Thời tiết hôm nay */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-[#0284C7]">Dự báo thời tiết điểm đến</div>
            <h2 className="text-2xl font-bold text-[#0F172A] mt-0.5">Thời tiết hôm nay tại các điểm đến</h2>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-full bg-[#E0F2FE] text-[#0369A1] text-xs font-semibold">
              Cập nhật hôm nay
            </span>
            <button
              type="button"
              onClick={() => {
                setWeatherOffset((n) => n + 1);
                showToast('Đã cập nhật dữ liệu thời tiết mới nhất!', 'info');
              }}
              className="vt-btn-outline px-3 py-1.5 text-xs inline-flex items-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Làm mới
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {WEATHER_CITIES.map((w, idx) => (
            <div key={w.city} className="vt-card p-4 space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <div className="font-bold text-[#0F172A]">{w.city}</div>
                  <div className="text-xs text-[#475569]">{w.region}</div>
                </div>
                <span className="w-9 h-9 rounded-xl bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center">
                  {w.kind === 'cloud' ? <Cloud className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                </span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-[#0F172A] tabular-nums">
                  {w.temp + ((weatherOffset + idx) % 2)}°C
                </span>
                <span className="text-xs font-medium text-[#475569]">{w.desc}</span>
              </div>
              <div className="pt-2 border-t border-[#E2E8F0] flex items-center justify-between text-xs text-[#475569]">
                <span>Độ ẩm: <strong className="text-[#0F172A]">{w.humidity}</strong></span>
                <span>Gió: <strong className="text-[#0F172A]">{w.wind}</strong></span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Loại hình tour đa dạng */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 space-y-6">
        <h2 className="text-2xl font-bold text-[#0F172A]">Loại hình tour đa dạng</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => navigate(`/tours?cat=${encodeURIComponent(c.shortLabel || c.short)}`)}
              className="vt-card vt-card-hover p-5 text-left flex items-center gap-4 cursor-pointer"
            >
              <span className="w-12 h-12 rounded-2xl bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center shrink-0">
                <Compass className="w-6 h-6" />
              </span>
              <div>
                <div className="font-bold text-[#0F172A]">{c.shortLabel || c.short}</div>
                <div className="text-xs text-[#475569] mt-0.5">{c.count} tour</div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Vì sao chọn VietTrip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 space-y-6">
        <h2 className="text-2xl font-bold text-[#0F172A]">Vì sao chọn VietTrip?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              Icon: ShieldCheck,
              title: 'Xác nhận lịch trình trực tiếp',
              desc: 'Quản trị viên VietTrip kiểm tra tình trạng chỗ trực tiếp với đối tác địa phương trước khi phát hành xác nhận cuối.',
            },
            {
              Icon: CreditCard,
              title: 'Chi phí rõ ràng, không phí ẩn',
              desc: 'Hiển thị minh bạch giá người lớn, trẻ em, tiền đặt cọc 30%/50% và phần còn lại trước khi thanh toán.',
            },
            {
              Icon: Phone,
              title: 'Đồng hành xuyên suốt chuyến đi',
              desc: 'Hỗ trợ 24/7 qua tổng đài 1900 6868 và phiếu xác nhận mã QR điện tử tiện lợi khi làm thủ tục.',
            },
          ].map(({ Icon, title, desc }) => (
            <div key={title} className="vt-card p-6 space-y-3">
              <span className="w-11 h-11 rounded-xl bg-[#E0F2FE] text-[#0369A1] flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </span>
              <h3 className="text-base font-bold text-[#0F172A]">{title}</h3>
              <p className="text-sm text-[#475569] leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Đánh giá từ khách hàng */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 space-y-6">
        <h2 className="text-2xl font-bold text-[#0F172A]">Đánh giá từ khách hàng</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.filter((r) => r.visible).slice(0, 2).map((r) => (
            <div key={r.id} className="vt-card p-6 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full bg-[#0284C7] text-white text-xs font-bold flex items-center justify-center">
                    {r.customer.split(' ').slice(-1)[0][0]}
                  </span>
                  <div>
                    <div className="font-bold text-[#0F172A]">{r.customer}</div>
                    <div className="text-xs text-[#475569]">{r.tour}</div>
                  </div>
                </div>
                <div className="text-sm font-bold text-[#F59E0B]">{'★'.repeat(r.stars)}</div>
              </div>
              <p className="text-sm text-[#475569] leading-relaxed">"{r.content}"</p>
            </div>
          ))}
        </div>
      </section>

      {/* Promo Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14">
        <div className="relative rounded-2xl overflow-hidden bg-[#0F172A] text-white p-8 sm:p-12">
          <div className="absolute inset-0 opacity-45">
            <SceneArtwork scene="haivan" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 to-slate-900/50" />
          <div className="relative max-w-2xl space-y-3">
            <span className="inline-block px-3 py-1 rounded-full bg-[#F97316] text-white text-xs font-bold uppercase tracking-wider">
              Ưu đãi mùa lễ hội
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold">Giảm đến 15% cho nhóm từ 4 khách đặt tour sớm</h2>
            <p className="text-sm text-slate-200">
              Áp dụng cho các hành trình khởi hành tháng 12/2026 & Tết 2027 với chính sách đặt cọc linh hoạt từ 30%.
            </p>
            <div className="pt-2">
              <Link to="/tours" className="vt-btn-orange inline-block px-5 py-2.5 text-sm">
                Khám phá ưu đãi
              </Link>
            </div>
          </div>
        </div>
      </section>
    </CustomerLayout>
  );
}
