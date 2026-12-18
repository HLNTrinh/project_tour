import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Clock } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { calcTotals, formatVnd } from '../../utils/format';
import CustomerLayout from '../../components/layout/CustomerLayout';
import QrCodeSvg from '../../components/common/QrCodeSvg';
import StatusBadge from '../../components/common/StatusBadge';

const METHODS = [
  { id: 'vietqr', label: 'Chuyển khoản VietQR', sub: 'Quét mã nhanh, tự động điền số tiền' },
  { id: 'bank', label: 'QR Banking App', sub: 'Ứng dụng ngân hàng nội địa 24/7' },
  { id: 'ewallet', label: 'Ví điện tử (MoMo / ZaloPay)', sub: 'Xác nhận thanh toán tức thì' },
  { id: 'card', label: 'Cổng thanh toán thẻ', sub: 'Visa, Mastercard, Napas' },
];

export default function PaymentPage() {
  const { bookingCode } = useParams();
  const navigate = useNavigate();
  const { tours, bookings, draftBooking, createOrConfirmBooking } = useApp();

  const existingBooking = bookingCode ? bookings.find((b) => b.code === bookingCode) : null;
  const tour = tours.find((t) => t.id === (existingBooking?.tourId || draftBooking.tourId)) || tours[0];
  const calc = existingBooking
    ? {
        total: existingBooking.total,
        payNow: existingBooking.remaining > 0 ? existingBooking.remaining : existingBooking.paid,
        remaining: 0,
      }
    : calcTotals(tour, draftBooking.adults, draftBooking.children, draftBooking.paymentMode);

  const [selectedMethod, setSelectedMethod] = useState(METHODS[0]);
  const [secondsLeft, setSecondsLeft] = useState(14 * 60 + 45);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');
  const displayCode = existingBooking?.code || 'BK-2026-0845';

  const handleConfirm = async () => {
    const finalCode = await createOrConfirmBooking({
      bookingCode: existingBooking?.code,
      methodLabel: selectedMethod.label,
    });
    navigate(`/payment/success/${finalCode}`);
  };

  return (
    <CustomerLayout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="p-4 rounded-2xl bg-[#FEF3C7] border border-[#FDE68A] flex flex-wrap items-center justify-between gap-2 text-sm text-[#92400E]">
          <span className="flex items-center gap-2 font-semibold">
            <Clock className="w-4 h-4" />
            Vui lòng hoàn tất thanh toán trong <strong>{mm}:{ss} phút</strong> để giữ yêu cầu đặt tour
          </span>
          <span className="font-mono-vt font-bold">Mã đơn: {displayCode}</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-[#0F172A]">Thanh toán trực tuyến</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 vt-card p-6 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {METHODS.map((m) => (
                <label
                  key={m.id}
                  onClick={() => setSelectedMethod(m)}
                  className={`p-3.5 rounded-xl border cursor-pointer flex items-start gap-3 ${
                    selectedMethod.id === m.id ? 'border-[#0284C7] bg-[#E0F2FE]/40' : 'border-[#E2E8F0]'
                  }`}
                >
                  <input type="radio" name="pmethod" checked={selectedMethod.id === m.id} readOnly className="accent-[#0284C7] mt-1" />
                  <div>
                    <div className="text-sm font-bold text-[#0F172A]">{m.label}</div>
                    <div className="text-xs text-[#475569]">{m.sub}</div>
                  </div>
                </label>
              ))}
            </div>

            <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-3 gap-5 items-center">
              <div className="flex flex-col items-center gap-2">
                <QrCodeSvg value={`VIETTRIP-${displayCode}-${calc.payNow}`} size={150} />
                <span className="text-xs font-semibold text-[#0284C7]">Mã thanh toán VietQR</span>
              </div>
              <div className="sm:col-span-2 space-y-2 text-sm">
                <h3 className="font-bold text-[#0F172A]">Thông tin chuyển khoản ngân hàng</h3>
                <div className="grid grid-cols-2 gap-y-2 text-xs sm:text-sm">
                  <span className="text-[#475569]">Ngân hàng:</span>
                  <span className="font-semibold text-[#0F172A]">Vietcombank – CN TP.HCM</span>
                  <span className="text-[#475569]">Số tài khoản:</span>
                  <span className="font-mono-vt font-bold text-[#0F172A]">1028 6688 9999</span>
                  <span className="text-[#475569]">Chủ tài khoản:</span>
                  <span className="font-semibold text-[#0F172A]">CONG TY DU LICH VIETTRIP</span>
                  <span className="text-[#475569]">Số tiền:</span>
                  <span className="font-bold text-[#F97316] tabular-nums">{formatVnd(calc.payNow)}</span>
                  <span className="text-[#475569]">Nội dung CK:</span>
                  <span className="font-mono-vt font-bold text-[#0369A1]">VIETTRIP {displayCode.replace(/-/g, '')}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button type="button" onClick={handleConfirm} className="vt-btn-orange px-6 py-3 text-sm">
                Xác nhận thanh toán
              </button>
              <button type="button" onClick={() => navigate(-1)} className="vt-btn-outline px-5 py-3 text-sm">
                Hủy thanh toán
              </button>
            </div>
          </div>

          <aside className="vt-card p-6 space-y-4">
            <h2 className="font-bold text-lg text-[#0F172A] pb-3 border-b border-[#E2E8F0]">Chi tiết giao dịch</h2>
            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-[#475569]">Mã đơn:</span>
                <span className="font-mono-vt font-bold">{displayCode}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#475569]">Khách hàng:</span>
                <span className="font-semibold">{existingBooking?.customer || draftBooking.fullName}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#475569]">Tour:</span>
                <span className="font-semibold text-right">{tour.shortTitle}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#475569]">Hình thức:</span>
                <StatusBadge status={calc.remaining > 0 ? 'Đặt cọc 30%' : 'Thanh toán 100%'} />
              </div>
              <div className="pt-2 border-t border-[#E2E8F0] flex justify-between">
                <span className="text-[#475569]">Tổng giá trị tour:</span>
                <span className="font-semibold tabular-nums">{formatVnd(calc.total)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#475569]">Thanh toán đợt này:</span>
                <span className="text-lg font-bold text-[#F97316] tabular-nums">{formatVnd(calc.payNow)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#475569]">Số tiền còn lại:</span>
                <span className="font-semibold tabular-nums">{formatVnd(calc.remaining)}</span>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-[#E0F2FE]/60 text-xs text-[#0369A1]">
              Sau khi thanh toán, hệ thống tự động tạo <strong>Phiếu xác nhận đặt tour</strong> kèm mã QR xác thực điện tử.
            </div>
          </aside>
        </div>
      </div>
    </CustomerLayout>
  );
}
