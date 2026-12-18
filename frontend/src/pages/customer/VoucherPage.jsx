import React from 'react';
import { useParams } from 'react-router-dom';
import { Compass, Download, Printer, Share2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatVnd } from '../../utils/format';
import CustomerLayout from '../../components/layout/CustomerLayout';
import QrCodeSvg from '../../components/common/QrCodeSvg';
import StatusBadge from '../../components/common/StatusBadge';

export default function VoucherPage() {
  const { bookingCode } = useParams();
  const { bookings, tours, showToast } = useApp();

  const b = bookings.find((x) => x.code === bookingCode) || bookings[0];
  const tour = tours.find((t) => t.id === b.tourId) || tours[0];

  return (
    <CustomerLayout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 no-print">
          <div className="text-xs text-[#475569]">Chứng từ xác nhận đặt chỗ điện tử</div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => showToast(`Đang tải file PDF phiếu xác nhận ${b.code}`, 'success')}
              className="vt-btn-blue px-4 py-2 text-xs inline-flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" /> Tải phiếu xác nhận PDF
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="vt-btn-outline px-4 py-2 text-xs inline-flex items-center gap-1.5"
            >
              <Printer className="w-3.5 h-3.5" /> In phiếu xác nhận
            </button>
            <button
              type="button"
              onClick={() => showToast('Đã sao chép liên kết chia sẻ phiếu xác nhận!', 'info')}
              className="vt-btn-outline px-4 py-2 text-xs inline-flex items-center gap-1.5"
            >
              <Share2 className="w-3.5 h-3.5" /> Chia sẻ phiếu xác nhận
            </button>
          </div>
        </div>

        <div className="vt-card p-6 sm:p-10 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-[#E2E8F0]">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg bg-[#0284C7] text-white flex items-center justify-center">
                  <Compass className="w-4 h-4" />
                </span>
                <span className="text-lg font-bold text-[#0F172A]">VietTrip</span>
              </div>
              <h1 className="text-2xl font-bold text-[#0369A1] tracking-tight">PHIẾU XÁC NHẬN ĐẶT TOUR</h1>
              <div className="text-xs text-[#475569]">
                Mã đặt tour: <strong className="font-mono-vt text-[#0F172A]">{b.code}</strong> • Ngày tạo: {b.createdAt.split(' ')[0]}
              </div>
            </div>
            <div className="flex flex-col items-center gap-1">
              <QrCodeSvg value={b.code} size={112} />
              <span className="text-[11px] font-semibold text-[#0F172A]">Mã QR xác thực đơn</span>
              <span className="text-[11px] text-[#475569]">Xuất trình khi tham gia tour</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2 text-sm">
              <h3 className="font-bold text-[#0F172A]">Thông tin khách hàng</h3>
              <div><span className="text-[#475569]">Họ tên:</span> <strong>{b.customer}</strong></div>
              <div><span className="text-[#475569]">Điện thoại:</span> {b.phone}</div>
              <div><span className="text-[#475569]">Email:</span> {b.email}</div>
            </div>
            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2 text-sm">
              <h3 className="font-bold text-[#0F172A]">Trạng thái xử lý</h3>
              <div className="flex flex-wrap items-center gap-2">
                <StatusBadge status={b.status} />
                <StatusBadge status={b.paymentStatus} />
              </div>
              <div className="text-xs text-[#475569]">
                Mã giao dịch: <span className="font-mono-vt font-semibold text-[#0F172A]">{b.txnId}</span>
              </div>
            </div>
          </div>

          <div className="p-5 rounded-xl border border-[#E2E8F0] space-y-3 text-sm">
            <h3 className="font-bold text-[#0F172A] text-base">Thông tin hành trình</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div><span className="text-[#475569]">Tour:</span> <strong>{b.tourName}</strong></div>
              <div><span className="text-[#475569]">Điểm đến:</span> {tour.location}</div>
              <div><span className="text-[#475569]">Ngày khởi hành:</span> <strong>{b.departure}</strong></div>
              <div><span className="text-[#475569]">Ngày kết thúc:</span> <strong>{b.endDate}</strong></div>
              <div><span className="text-[#475569]">Số lượng khách:</span> {b.guestsLabel}</div>
              <div><span className="text-[#475569]">Mã tour:</span> <span className="font-mono-vt font-bold">{tour.id}</span></div>
            </div>
            <div className="pt-2 border-t border-[#E2E8F0] text-xs text-[#475569]">
              <strong>Tóm tắt lịch trình:</strong> {tour.itinerary.map((i) => `${i.day}: ${i.title}`).join(' • ')}
            </div>
          </div>

          <div className="p-5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2 text-sm">
            <h3 className="font-bold text-[#0F172A] text-base">Chi tiết thanh toán</h3>
            <div className="flex justify-between">
              <span className="text-[#475569]">Tổng giá trị đơn tour:</span>
              <strong className="tabular-nums">{formatVnd(b.total)}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-[#475569]">Số tiền đã thanh toán:</span>
              <strong className="text-[#15803D] tabular-nums">{formatVnd(b.paid)}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-[#475569]">Số tiền còn lại (thanh toán trước {b.dueDate}):</span>
              <strong className="text-[#F97316] tabular-nums">{formatVnd(b.remaining)}</strong>
            </div>
          </div>

          <div className="pt-4 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569]">
            <span>* Đây là phiếu xác nhận đặt chỗ điện tử từ VietTrip (không thay thế hóa đơn giá trị gia tăng VAT).</span>
            <span className="font-semibold text-[#0F172A]">Hỗ trợ: 1900 6868 • hotro@viettrip.vn</span>
          </div>
        </div>
      </div>
    </CustomerLayout>
  );
}
