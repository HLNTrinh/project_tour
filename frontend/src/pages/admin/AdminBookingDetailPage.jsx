import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { formatVnd } from '../../utils/format';
import AdminLayout from '../../components/layout/AdminLayout';
import StatusBadge from '../../components/common/StatusBadge';

export default function AdminBookingDetailPage() {
  const { bookingCode } = useParams();
  const { bookings, updateBookingStatus } = useApp();
  const b = bookings.find((x) => x.code === bookingCode) || bookings[0];

  const [partnerContact, setPartnerContact] = useState(b.partnerContact);
  const [partnerResult, setPartnerResult] = useState(b.partnerResult);
  const [partnerNote, setPartnerNote] = useState(b.partnerNote);

  return (
    <AdminLayout
      title={`Xử lý đơn ${b.code}`}
      subtitle="Kiểm tra thanh toán và điều phối xác nhận chỗ với đối tác tổ chức tour"
    >
      <div className="flex flex-wrap items-center gap-2.5">
        <Link to="/admin/bookings" className="vt-btn-outline px-3 py-1.5 text-xs">
          ← Danh sách đơn
        </Link>
        <span className="font-mono-vt font-bold text-lg text-[#0F172A]">{b.code}</span>
        <StatusBadge status={b.status} />
        <StatusBadge status={b.paymentStatus} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <div className="lg:col-span-2 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="vt-panel p-5 space-y-2 text-sm">
              <h3 className="font-bold text-[#0F172A]">Phần A – Thông tin đơn tour</h3>
              <div><span className="text-[#475569]">Tour:</span> <strong>{b.tourName}</strong></div>
              <div><span className="text-[#475569]">Khởi hành:</span> <strong>{b.departure}</strong> → {b.endDate}</div>
              <div><span className="text-[#475569]">Số khách:</span> {b.guestsLabel}</div>
            </div>
            <div className="vt-panel p-5 space-y-2 text-sm">
              <h3 className="font-bold text-[#0F172A]">Phần B – Khách hàng</h3>
              <div><span className="text-[#475569]">Họ tên:</span> <strong>{b.customer}</strong></div>
              <div><span className="text-[#475569]">SĐT:</span> {b.phone}</div>
              <div><span className="text-[#475569]">Email:</span> {b.email}</div>
            </div>
          </div>

          <div className="vt-panel p-5 space-y-4">
            <h3 className="font-bold text-[#0F172A]">Phần C & D – Tổng hợp & Lịch sử thanh toán</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                <div>Tổng giá trị</div>
                <div className="text-sm font-bold tabular-nums mt-1">{formatVnd(b.total)}</div>
              </div>
              <div className="p-3 rounded-xl bg-[#DCFCE7]/50 border border-[#BBF7D0]">
                <div>Đã thanh toán</div>
                <div className="text-sm font-bold text-[#15803D] tabular-nums mt-1">{formatVnd(b.paid)}</div>
              </div>
              <div className="p-3 rounded-xl bg-[#FEF3C7]/60 border border-[#FDE68A]">
                <div>Còn lại</div>
                <div className="text-sm font-bold text-[#B45309] tabular-nums mt-1">{formatVnd(b.remaining)}</div>
              </div>
              <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                <div>Hạn thanh toán</div>
                <div className="text-sm font-bold mt-1">{b.dueDate}</div>
              </div>
            </div>
            <div className="text-xs p-3 rounded-xl border border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2">
              <span>
                <strong className="font-mono-vt text-[#0284C7]">{b.txnId}</strong> • {b.method} • {b.createdAt}
              </span>
              <span className="font-bold text-[#15803D] tabular-nums">{formatVnd(b.paid)}</span>
            </div>
          </div>

          <div className="vt-panel p-5 space-y-4 border-[#BAE6FD]">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-bold text-[#0F172A]">Phần E – Điều phối đối tác tổ chức tour</h3>
              <span className="px-2.5 py-0.5 rounded-full bg-[#0F172A] text-white text-[11px] font-semibold">
                Chỉ nội bộ Admin
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#475569] mb-1">Đối tác / Điều hành liên hệ</label>
                <input
                  className="vt-input text-xs"
                  value={partnerContact}
                  onChange={(e) => setPartnerContact(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#475569] mb-1">Kết quả xác nhận chỗ</label>
                <select
                  className="vt-input text-xs"
                  value={partnerResult}
                  onChange={(e) => setPartnerResult(e.target.value)}
                >
                  <option>Đã giữ chỗ – Chờ xác nhận cuối</option>
                  <option>Đối tác đã xác nhận đủ chỗ</option>
                  <option>Hết chỗ – Cần đề xuất ngày khác</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#475569] mb-1">Ghi chú làm việc với đối tác</label>
              <textarea
                rows="2"
                className="vt-input text-xs"
                value={partnerNote}
                onChange={(e) => setPartnerNote(e.target.value)}
              />
            </div>
            <button
              type="button"
              onClick={() => updateBookingStatus(b.code, { partnerContact, partnerResult, partnerNote })}
              className="vt-btn-outline px-4 py-2 text-xs"
            >
              Lưu ghi chú đối tác
            </button>
          </div>
        </div>

        <aside className="vt-panel p-5 space-y-4 lg:sticky lg:top-20">
          <h3 className="font-bold text-[#0F172A] pb-2 border-b border-[#E2E8F0]">Phần F – Xử lý đơn</h3>
          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">Trạng thái đơn</label>
            <select
              className="vt-input text-xs"
              value={b.status}
              onChange={(e) => updateBookingStatus(b.code, { status: e.target.value })}
            >
              <option>Chờ xác nhận</option>
              <option>Đã xác nhận</option>
              <option>Hoàn thành</option>
              <option>Đã hủy</option>
            </select>
          </div>

          <button
            type="button"
            onClick={() =>
              updateBookingStatus(b.code, {
                status: 'Đã xác nhận',
                partnerResult: 'Đối tác đã xác nhận đủ chỗ',
                partnerContact,
                partnerNote,
              })
            }
            className="w-full py-2.5 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-xs font-bold cursor-pointer"
          >
            Xác nhận lịch trình tour
          </button>

          <button
            type="button"
            onClick={() => updateBookingStatus(b.code, { status: 'Đã hủy' })}
            className="w-full py-2.5 rounded-xl border border-[#FECACA] text-[#B91C1C] hover:bg-[#FEE2E2]/50 text-xs font-bold cursor-pointer"
          >
            Hủy đơn & Ghi nhận hoàn tiền
          </button>

          <div className="pt-3 border-t border-[#E2E8F0] space-y-2.5 text-xs">
            <div className="font-bold text-[#0F172A]">Tiến trình đơn hàng</div>
            <div className="flex items-start gap-2">
              <span className="w-2 h-2 rounded-full bg-[#15803D] mt-1.5" />
              <div>
                <strong>Khách đặt tour & thanh toán</strong>
                <div className="text-[#475569]">{b.createdAt}</div>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="w-2 h-2 rounded-full bg-[#F97316] mt-1.5" />
              <div>
                <strong>Admin kiểm tra chỗ đối tác</strong>
                <div className="text-[#475569]">{partnerResult}</div>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span
                className={`w-2 h-2 rounded-full mt-1.5 ${
                  b.status === 'Đã xác nhận' || b.status === 'Hoàn thành' ? 'bg-[#15803D]' : 'bg-slate-300'
                }`}
              />
              <div>
                <strong>Phát hành xác nhận cuối</strong>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </AdminLayout>
  );
}
