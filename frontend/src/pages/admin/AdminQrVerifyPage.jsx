import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, ScanLine } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatVnd } from '../../utils/format';
import AdminLayout from '../../components/layout/AdminLayout';
import StatusBadge from '../../components/common/StatusBadge';

export default function AdminQrVerifyPage() {
  const { bookings, updateBookingStatus, showToast } = useApp();
  const [inputCode, setInputCode] = useState('BK-2026-0845');
  const [lookupCode, setLookupCode] = useState('BK-2026-0845');

  const booking =
    bookings.find((b) => b.code.toUpperCase() === lookupCode.trim().toUpperCase()) || bookings[0];

  const handleLookup = (e) => {
    e.preventDefault();
    setLookupCode(inputCode.trim() || 'BK-2026-0845');
    showToast(`Đã tra cứu phiếu xác nhận ${inputCode.trim()}`, 'info');
  };

  return (
    <AdminLayout
      title="Xác thực mã QR"
      subtitle="Quét mã QR phiếu xác nhận đặt tour khi làm thủ tục check-in khách tham gia"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        <div className="vt-panel p-6 space-y-5">
          <h2 className="font-bold text-base text-[#0F172A]">Quét mã QR phiếu xác nhận</h2>
          <div className="h-56 rounded-2xl border-2 border-dashed border-[#0284C7]/50 bg-[#E0F2FE]/25 flex flex-col items-center justify-center gap-3 text-center p-4">
            <span className="w-12 h-12 rounded-2xl bg-[#E0F2FE] text-[#0369A1] flex items-center justify-center">
              <ScanLine className="w-6 h-6" />
            </span>
            <div className="text-sm font-semibold text-[#0F172A]">Khung quét mã QR check-in khách</div>
            <button
              type="button"
              onClick={() => {
                setInputCode('BK-2026-0845');
                setLookupCode('BK-2026-0845');
                showToast('Đã quét thành công mã đơn BK-2026-0845', 'success');
              }}
              className="vt-btn-blue px-4 py-2 text-xs"
            >
              Bật camera quét QR (Mô phỏng)
            </button>
          </div>

          <form onSubmit={handleLookup} className="space-y-2">
            <label className="block text-xs font-semibold text-[#475569]">
              Hoặc nhập mã đơn đặt tour thủ công (thử BK-2026-0845 / BK-2026-0812)
            </label>
            <div className="flex gap-2">
              <input
                className="vt-input font-mono-vt"
                value={inputCode}
                onChange={(e) => setInputCode(e.target.value)}
              />
              <button type="submit" className="vt-btn-blue px-4 py-2 text-xs whitespace-nowrap">
                Tra cứu
              </button>
            </div>
          </form>

          <p className="text-xs text-[#475569]">
            Lưu ý: Đây là mã QR của <strong>Phiếu xác nhận đặt tour</strong> để xác thực khách tham gia, không phải mã QR thanh toán.
          </p>
        </div>

        <div className="vt-panel p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-bold text-base text-[#0F172A]">Kết quả xác thực đơn hợp lệ</h2>
            <StatusBadge status={booking.remaining > 0 ? 'Đã cọc – Còn dư nợ' : 'Đã thanh toán đủ'} />
          </div>

          {booking.remaining > 0 ? (
            <div className="p-3.5 rounded-xl bg-[#FEF3C7] border border-[#FDE68A] text-xs text-[#92400E] flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
              <span>
                Khách hàng mới đặt cọc 30% (<strong>{formatVnd(booking.paid)}</strong>). Số tiền còn lại cần thu trước khi khởi hành là{' '}
                <strong>{formatVnd(booking.remaining)}</strong>.
              </span>
            </div>
          ) : (
            <div className="p-3.5 rounded-xl bg-[#DCFCE7] border border-[#BBF7D0] text-xs text-[#166534] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              Khách đã thanh toán đủ 100%, đủ điều kiện check-in lên tour ngay.
            </div>
          )}

          <div className="grid grid-cols-2 gap-3 text-sm bg-[#F8FAFC] p-4 rounded-xl border border-[#E2E8F0]">
            <div>
              <div className="text-xs text-[#475569]">Mã đơn</div>
              <div className="font-mono-vt font-bold text-[#0284C7]">{booking.code}</div>
            </div>
            <div>
              <div className="text-xs text-[#475569]">Khách hàng</div>
              <div className="font-bold">{booking.customer}</div>
            </div>
            <div className="col-span-2">
              <div className="text-xs text-[#475569]">Tour</div>
              <div className="font-bold">{booking.tourName}</div>
            </div>
            <div>
              <div className="text-xs text-[#475569]">Khởi hành</div>
              <div className="font-semibold">{booking.departure}</div>
            </div>
            <div>
              <div className="text-xs text-[#475569]">Số lượng khách</div>
              <div className="font-semibold">{booking.guestsLabel}</div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => updateBookingStatus(booking.code, { checkedIn: true, status: 'Hoàn thành' })}
            className="vt-btn-orange w-full py-2.5 text-sm"
          >
            {booking.checkedIn ? 'Đã xác nhận tham gia tour ✓' : 'Xác nhận khách tham gia tour'}
          </button>
        </div>
      </div>
    </AdminLayout>
  );
}
