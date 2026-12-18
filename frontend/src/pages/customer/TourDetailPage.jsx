import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { CheckCircle2, Heart, MapPin, ShieldCheck, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { calcTotals, formatVnd } from '../../utils/format';
import CustomerLayout from '../../components/layout/CustomerLayout';
import SceneArtwork from '../../components/common/SceneArtwork';
import TourCard from '../../components/common/TourCard';

export default function TourDetailPage() {
  const { tourId } = useParams();
  const navigate = useNavigate();
  const { tours, reviews, favorites, toggleFavorite, setDraftBooking, loggedIn, showToast } = useApp();

  const tour = tours.find((t) => t.id === tourId) || tours[0];
  const [departure, setDeparture] = useState(tour.departure);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);

  const isFav = favorites.includes(tour.id);
  const calc = calcTotals(tour, adults, children, tour.policy);
  const related = tours.filter((t) => t.id !== tour.id).slice(0, 3);
  const tourReviews = reviews.filter((r) => r.visible);

  const handleBookNow = () => {
    setDraftBooking((prev) => ({
      ...prev,
      tourId: tour.id,
      departure,
      adults,
      children,
      paymentMode: tour.policy === 'full100' ? 'full100' : 'deposit30',
    }));
    if (!loggedIn) {
      showToast('Vui lòng đăng nhập hoặc đăng ký để đặt tour', 'info');
      navigate('/login', { state: { from: `/booking/${tour.id}`, reason: 'booking' } });
      return;
    }
    navigate(`/booking/${tour.id}`);
  };

  return (
    <CustomerLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="text-xs text-[#475569]">
          <Link to="/" className="hover:text-[#0284C7]">Trang chủ</Link> /{' '}
          <Link to="/tours" className="hover:text-[#0284C7]">Khám phá tour</Link> /{' '}
          <span className="text-[#0F172A] font-semibold">{tour.shortTitle}</span>
        </div>

        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2 max-w-4xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E0F2FE] text-[#0369A1] text-xs font-semibold">
              <MapPin className="w-3.5 h-3.5" /> {tour.location}
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#0F172A]">{tour.title}</h1>
          </div>
          <button
            type="button"
            onClick={() => toggleFavorite(tour.id)}
            className="vt-btn-outline px-4 py-2 text-xs inline-flex items-center gap-2"
          >
            <Heart className={`w-4 h-4 ${isFav ? 'text-[#EF4444]' : 'text-slate-500'}`} fill={isFav ? 'currentColor' : 'none'} />
            {isFav ? 'Đã lưu yêu thích' : 'Lưu yêu thích'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2 h-64 sm:h-80 rounded-2xl overflow-hidden border border-[#E2E8F0]">
            <SceneArtwork scene={tour.scene} />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-1 gap-4">
            <div className="h-32 sm:h-[152px] rounded-2xl overflow-hidden border border-[#E2E8F0]">
              <SceneArtwork scene="hoian" />
            </div>
            <div className="h-32 sm:h-[152px] rounded-2xl overflow-hidden border border-[#E2E8F0]">
              <SceneArtwork scene="phuquoc" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 space-y-6">
            <div className="vt-card p-4 grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <div className="text-xs text-[#475569]">Thời lượng</div>
                <div className="font-bold text-[#0F172A] mt-0.5">{tour.duration}</div>
              </div>
              <div>
                <div className="text-xs text-[#475569]">Phương tiện</div>
                <div className="font-bold text-[#0F172A] mt-0.5">{tour.transport}</div>
              </div>
              <div>
                <div className="text-xs text-[#475569]">Điểm đến</div>
                <div className="font-bold text-[#0F172A] mt-0.5">{tour.destKey}</div>
              </div>
              <div>
                <div className="text-xs text-[#475569]">Mã tour</div>
                <div className="font-mono-vt font-bold text-[#0284C7] mt-0.5">{tour.id}</div>
              </div>
            </div>

            <div className="vt-card p-6 space-y-3">
              <h2 className="text-xl font-bold text-[#0F172A]">Giới thiệu hành trình</h2>
              <p className="text-sm text-[#475569] leading-relaxed">{tour.intro}</p>
            </div>

            <div className="vt-card p-6 space-y-4">
              <h2 className="text-xl font-bold text-[#0F172A]">Lịch trình chi tiết</h2>
              <div className="space-y-3">
                {tour.itinerary.map((item) => (
                  <div key={item.day} className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#E0F2FE] text-[#0369A1] text-xs font-bold">
                        {item.day}
                      </span>
                      <h3 className="font-bold text-[#0F172A]">{item.title}</h3>
                    </div>
                    <p className="text-sm text-[#475569]">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="vt-card p-5 space-y-3">
                <h3 className="font-bold text-[#15803D] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" /> Dịch vụ bao gồm
                </h3>
                <ul className="space-y-2 text-sm text-[#475569]">
                  {tour.included.map((i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-[#15803D] font-bold">✓</span> {i}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="vt-card p-5 space-y-3">
                <h3 className="font-bold text-[#B91C1C] flex items-center gap-2">
                  <X className="w-4 h-4" /> Không bao gồm
                </h3>
                <ul className="space-y-2 text-sm text-[#475569]">
                  {tour.excluded.map((i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-[#B91C1C] font-bold">✕</span> {i}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="vt-card p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-[#0F172A]">Đánh giá của khách hàng</h2>
                <span className="text-sm font-bold text-[#0F172A]">
                  <span className="text-[#F59E0B]">★</span> {tour.rating} / 5 ({tour.reviews} đánh giá)
                </span>
              </div>
              {tourReviews.slice(0, 2).map((r) => (
                <div key={r.id} className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="font-bold text-sm text-[#0F172A]">
                      {r.customer} <span className="font-normal text-xs text-[#475569]">• {r.date}</span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-[#FEF3C7] text-[#B45309] text-xs font-bold">
                      {r.stars}.0 ★
                    </span>
                  </div>
                  <p className="text-sm text-[#475569]">{r.content}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Sticky Booking Card */}
          <aside className="vt-card p-6 space-y-4 lg:sticky lg:top-20 border-[#BAE6FD]">
            <div>
              <div className="text-xs text-[#475569]">Giá trọn gói từ</div>
              <div className="flex items-baseline gap-1.5 mt-1">
                <span className="text-3xl font-bold text-[#0369A1] tabular-nums">{formatVnd(tour.priceAdult)}</span>
                <span className="text-xs text-[#475569]">/ người lớn</span>
              </div>
              <div className="text-xs text-[#475569] mt-1">
                Trẻ em (5–11 tuổi): <strong className="text-[#0F172A]">{formatVnd(tour.priceChild)} / bé</strong>
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-[#E2E8F0]">
              <div>
                <label className="block text-xs font-semibold text-[#475569] mb-1">Ngày khởi hành</label>
                <input
                  type="text"
                  className="vt-input"
                  value={departure}
                  onChange={(e) => setDeparture(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#475569] mb-1">Người lớn</label>
                  <input
                    type="number"
                    min="1"
                    max="20"
                    className="vt-input"
                    value={adults}
                    onChange={(e) => setAdults(Math.max(1, Number(e.target.value) || 1))}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#475569] mb-1">Trẻ em</label>
                  <input
                    type="number"
                    min="0"
                    max="15"
                    className="vt-input"
                    value={children}
                    onChange={(e) => setChildren(Math.max(0, Number(e.target.value) || 0))}
                  />
                </div>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#475569]">Tổng dự kiến:</span>
                <span className="text-lg font-bold text-[#0F172A] tabular-nums">{formatVnd(calc.total)}</span>
              </div>
              <div className="p-2.5 rounded-lg bg-[#E0F2FE]/70 text-xs text-[#0369A1] space-y-1">
                <div className="font-bold">Hỗ trợ đặt cọc {calc.depositPercent}% hoặc thanh toán 100%</div>
                <div>
                  Đặt cọc trước: <strong className="tabular-nums">{formatVnd(calc.payNow)}</strong> • Còn lại:{' '}
                  <strong className="tabular-nums">{formatVnd(calc.remaining)}</strong>
                </div>
              </div>
            </div>

            <button type="button" onClick={handleBookNow} className="vt-btn-orange w-full py-3 text-sm">
              Đặt tour ngay
            </button>

            <p className="text-xs text-[#475569] leading-relaxed flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-[#0284C7] mt-0.5 shrink-0" />
              <span>
                Yêu cầu đặt tour sẽ ở trạng thái <strong>Chờ xác nhận</strong> để quản trị viên kiểm tra chỗ với đối tác.
              </span>
            </p>
          </aside>
        </div>

        <div className="pt-4 space-y-4">
          <h2 className="text-xl font-bold text-[#0F172A]">Tour liên quan</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((t) => (
              <TourCard key={t.id} tour={t} />
            ))}
          </div>
        </div>
      </div>
    </CustomerLayout>
  );
}
