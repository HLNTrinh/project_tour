import React, { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { calcTotals, formatVnd } from '../../utils/format';
import CustomerLayout from '../../components/layout/CustomerLayout';
import SceneArtwork from '../../components/common/SceneArtwork';

export default function BookingInfoPage() {
  const { tourId } = useParams();
  const navigate = useNavigate();
  const { tours, draftBooking, setDraftBooking } = useApp();

  useEffect(() => {
    if (tourId) {
      setDraftBooking((prev) => ({ ...prev, tourId }));
    }
  }, [tourId, setDraftBooking]);

  const tour = tours.find((t) => t.id === (tourId || draftBooking.tourId)) || tours[0];
  const calc = calcTotals(tour, draftBooking.adults, draftBooking.children, draftBooking.paymentMode);
  const dep30 = calcTotals(tour, draftBooking.adults, draftBooking.children, 'deposit30');
  const isDeposit = draftBooking.paymentMode !== 'full100';

  const updateField = (key, value) => setDraftBooking((prev) => ({ ...prev, [key]: value }));

  return (
    <CustomerLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="text-xs text-[#475569]">
          <Link to="/" className="hover:text-[#0284C7]">Trang chủ</Link> /{' '}
          <Link to={`/tours/${tour.id}`} className="hover:text-[#0284C7]">{tour.shortTitle}</Link> /{' '}
          <span className="text-[#0F172A] font-semibold">Thông tin đặt tour</span>
        </div>

        <h1 className="text-3xl font-bold text-[#0F172A]">Thông tin đặt tour</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 vt-card p-6 space-y-5">
            <h2 className="text-lg font-bold text-[#0F172A] pb-3 border-b border-[#E2E8F0]">
              Thông tin khách hàng & lịch trình
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#475569] mb-1">Ngày khởi hành</label>
                <input
                  type="text"
                  className="vt-input"
                  value={draftBooking.departure}
                  onChange={(e) => updateField('departure', e.target.value)}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#475569] mb-1">Người lớn</label>
                <input
                  type="number"
                  min="1"
                  className="vt-input"
                  value={draftBooking.adults}
                  onChange={(e) => updateField('adults', Math.max(1, Number(e.target.value) || 1))}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#475569] mb-1">Trẻ em</label>
                <input
                  type="number"
                  min="0"
                  className="vt-input"
                  value={draftBooking.children}
                  onChange={(e) => updateField('children', Math.max(0, Number(e.target.value) || 0))}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#475569] mb-1">Họ và tên *</label>
                <input
                  type="text"
                  className="vt-input"
                  value={draftBooking.fullName}
                  onChange={(e) => updateField('fullName', e.target.value)}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#475569] mb-1">Số điện thoại *</label>
                <input
                  type="text"
                  className="vt-input"
                  value={draftBooking.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#475569] mb-1">Email nhận phiếu xác nhận *</label>
                <input
                  type="email"
                  className="vt-input"
                  value={draftBooking.email}
                  onChange={(e) => updateField('email', e.target.value)}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#475569] mb-1">Địa chỉ liên hệ</label>
                <input
                  type="text"
                  className="vt-input"
                  value={draftBooking.address}
                  onChange={(e) => updateField('address', e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#475569] mb-1">Yêu cầu đặc biệt</label>
              <textarea
                rows="3"
                className="vt-input"
                value={draftBooking.note}
                onChange={(e) => updateField('note', e.target.value)}
              />
            </div>

            <label className="flex items-start gap-2.5 text-xs text-[#475569] cursor-pointer">
              <input type="checkbox" defaultChecked className="accent-[#0284C7] mt-0.5 w-4 h-4" />
              <span>
                Tôi xác nhận thông tin hành khách chính xác và đồng ý với{' '}
                <strong className="text-[#0F172A]">Chính sách đặt tour & hoàn hủy</strong> của VietTrip.
              </span>
            </label>
          </div>

          <aside className="vt-card p-6 space-y-4">
            <div className="flex gap-3 pb-4 border-b border-[#E2E8F0]">
              <div className="w-20 h-16 rounded-xl overflow-hidden shrink-0">
                <SceneArtwork scene={tour.scene} />
              </div>
              <div className="min-w-0">
                <div className="font-mono-vt text-xs font-bold text-[#0284C7]">{tour.id}</div>
                <div className="font-bold text-sm text-[#0F172A] line-clamp-2">{tour.title}</div>
                <div className="text-xs text-[#475569] mt-0.5">
                  {draftBooking.departure} • {draftBooking.adults} người lớn
                  {draftBooking.children > 0 ? `, ${draftBooking.children} trẻ em` : ''}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-[#475569]">Tổng giá trị đơn tour:</span>
              <span className="font-bold text-[#0F172A] tabular-nums">{formatVnd(calc.total)}</span>
            </div>

            <div className="space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-wider text-[#475569]">Chọn hình thức thanh toán</div>

              <label
                onClick={() => updateField('paymentMode', 'full100')}
                className={`block p-3.5 rounded-xl border cursor-pointer ${
                  !isDeposit ? 'border-[#0284C7] bg-[#E0F2FE]/40' : 'border-[#E2E8F0]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 font-semibold text-sm">
                    <input type="radio" name="payMode" checked={!isDeposit} readOnly className="accent-[#0284C7]" />
                    Thanh toán toàn bộ (100%)
                  </span>
                  <span className="font-bold text-sm tabular-nums">{formatVnd(calc.total)}</span>
                </div>
              </label>

              <label
                onClick={() => updateField('paymentMode', 'deposit30')}
                className={`block p-3.5 rounded-xl border cursor-pointer ${
                  isDeposit ? 'border-[#0284C7] bg-[#E0F2FE]/40' : 'border-[#E2E8F0]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 font-semibold text-sm">
                    <input type="radio" name="payMode" checked={isDeposit} readOnly className="accent-[#0284C7]" />
                    Đặt cọc giữ chỗ ({dep30.depositPercent}%)
                  </span>
                  <span className="font-bold text-sm text-[#0369A1] tabular-nums">{formatVnd(dep30.payNow)}</span>
                </div>
                <div className="text-xs text-[#475569] mt-1 pl-6">
                  Còn lại: {formatVnd(dep30.remaining)} thanh toán trước 13/12/2026
                </div>
              </label>
            </div>

            <div className="p-3.5 rounded-xl bg-[#FFF7ED] border border-[#FED7AA] space-y-1.5">
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold text-[#0F172A]">Số tiền thanh toán ngay:</span>
                <span className="text-xl font-bold text-[#F97316] tabular-nums">{formatVnd(calc.payNow)}</span>
              </div>
              <div className="flex items-center justify-between text-xs text-[#475569]">
                <span>Số tiền còn lại sau đặt cọc:</span>
                <span className="font-semibold tabular-nums">{formatVnd(calc.remaining)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigate('/payment')}
              className="vt-btn-orange w-full py-3 text-sm"
            >
              Tiếp tục thanh toán
            </button>
          </aside>
        </div>
      </div>
    </CustomerLayout>
  );
}
