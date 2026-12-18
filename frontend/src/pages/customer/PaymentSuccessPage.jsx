import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatVnd } from '../../utils/format';
import CustomerLayout from '../../components/layout/CustomerLayout';
import StatusBadge from '../../components/common/StatusBadge';

export default function PaymentSuccessPage() {
  const { bookingCode } = useParams();
  const navigate = useNavigate();
  const { bookings } = useApp();

  const b = bookings.find((x) => x.code === bookingCode) || bookings[0];

  return (
    <CustomerLayout>
      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="vt-card p-6 sm:p-8 space-y-6 text-center">
          <div className="w-16 h-16 rounded-full bg-[#DCFCE7] text-[#15803D] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#0F172A]">Thanh toán thành công</h1>
            <p className="text-sm text-[#475569] mt-1">
              Giao dịch của bạn đã được ghi nhận và đang chuyển cho bộ phận điều hành VietTrip.
            </p>
          </div>

          <div className="text-left bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-5 space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-[#475569]">Mã giao dịch:</span>
              <span className="font-mono-vt font-bold">{b.txnId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#475569]">Mã đơn đặt tour:</span>
              <span className="font-mono-vt font-bold text-[#0284C7]">{b.code}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-[#475569]">Tên tour:</span>
              <span className="font-semibold text-right">{b.shortTour}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#475569]">Phương thức:</span>
              <span className="font-semibold">{b.method}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#475569]">Hình thức:</span>
              <span className="font-semibold">{b.paymentPolicy}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#475569]">Số tiền đã trả:</span>
              <span className="font-bold text-[#15803D] tabular-nums">{formatVnd(b.paid)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#475569]">Còn lại (hạn {b.dueDate}):</span>
              <span className="font-semibold tabular-nums">{formatVnd(b.remaining)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#475569]">Thời gian:</span>
              <span>{b.createdAt}</span>
            </div>
            <div className="flex justify-between items-center pt-2 border-t border-[#E2E8F0]">
              <span className="text-[#475569]">Trạng thái:</span>
              <StatusBadge status={b.remaining > 0 ? 'Đã cọc – Chờ xác nhận lịch trình' : 'Đã thanh toán đủ'} />
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#E0F2FE]/60 text-xs text-[#0369A1] text-left">
            Quản trị viên VietTrip sẽ liên hệ đối tác tổ chức tour để xác nhận tình trạng chỗ và thông báo tới bạn qua email/điện thoại.
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button type="button" onClick={() => navigate(`/voucher/${b.code}`)} className="vt-btn-orange px-5 py-2.5 text-sm">
              Xem hóa đơn
            </button>
            <button type="button" onClick={() => navigate('/my-bookings')} className="vt-btn-blue px-5 py-2.5 text-sm">
              Xem đơn đặt tour
            </button>
          </div>
        </div>
      </div>
    </CustomerLayout>
  );
}
