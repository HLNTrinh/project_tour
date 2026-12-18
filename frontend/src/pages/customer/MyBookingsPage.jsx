import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { QrCode, Search } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatVnd } from '../../utils/format';
import CustomerLayout from '../../components/layout/CustomerLayout';
import SceneArtwork from '../../components/common/SceneArtwork';
import StatusBadge from '../../components/common/StatusBadge';

export default function MyBookingsPage() {
  const { bookings, tours, userProfile } = useApp();
  const navigate = useNavigate();
  const [searchQ, setSearchQ] = useState('');
  const [statusFilter, setStatusFilter] = useState('Tất cả');

  const myBookings = userProfile?.email && userProfile?.role !== 'Quản trị viên'
    ? bookings.filter((b) => (b.email || '').toLowerCase() === userProfile.email.toLowerCase())
    : bookings;

  const filtered = myBookings.filter((b) => {
    const matchStatus = statusFilter === 'Tất cả' || b.status === statusFilter;
    const matchQ =
      !searchQ.trim() ||
      b.code.toLowerCase().includes(searchQ.toLowerCase()) ||
      b.tourName.toLowerCase().includes(searchQ.toLowerCase());
    return matchStatus && matchQ;
  });

  return (
    <CustomerLayout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-3xl font-bold text-[#0F172A]">Đơn đặt tour của tôi</h1>
          <Link to="/tours" className="vt-btn-orange px-4 py-2 text-xs">
            + Đặt thêm tour mới
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { l: 'Tổng đơn', v: myBookings.length, c: 'text-[#0F172A]' },
            { l: 'Chờ xác nhận', v: myBookings.filter((b) => b.status === 'Chờ xác nhận').length, c: 'text-[#B45309]' },
            { l: 'Đã xác nhận', v: myBookings.filter((b) => b.status === 'Đã xác nhận').length, c: 'text-[#0284C7]' },
            { l: 'Hoàn thành', v: myBookings.filter((b) => b.status === 'Hoàn thành').length, c: 'text-[#15803D]' },
          ].map((k) => (
            <div key={k.l} className="vt-card p-4">
              <div className="text-xs font-semibold text-[#475569]">{k.l}</div>
              <div className={`text-2xl font-bold ${k.c} mt-1 tabular-nums`}>{k.v}</div>
            </div>
          ))}
        </div>

        <div className="vt-card p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 border border-[#CBD5E1] rounded-xl px-3 py-1.5 w-full sm:w-72">
            <Search className="w-4 h-4 text-[#475569]" />
            <input
              type="text"
              value={searchQ}
              onChange={(e) => setSearchQ(e.target.value)}
              placeholder="Tìm mã đơn hoặc tên tour..."
              className="text-xs outline-none w-full"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="vt-input !w-auto text-xs font-semibold"
          >
            <option>Tất cả</option>
            <option>Chờ xác nhận</option>
            <option>Đã xác nhận</option>
            <option>Hoàn thành</option>
            <option>Đã hủy</option>
          </select>
        </div>

        <div className="space-y-4">
          {filtered.map((b) => {
            const t = tours.find((x) => x.id === b.tourId) || tours[0];
            return (
              <div
                key={b.code}
                className="vt-card p-5 flex flex-col md:flex-row gap-5 items-start md:items-center justify-between"
              >
                <div className="flex items-start gap-4 min-w-0">
                  <div className="w-28 h-20 rounded-xl overflow-hidden shrink-0">
                    <SceneArtwork scene={t.scene} />
                  </div>
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono-vt text-xs font-bold text-[#0284C7]">{b.code}</span>
                      <StatusBadge status={b.status} />
                      <StatusBadge status={b.paymentStatus} />
                    </div>
                    <h3 className="font-bold text-[#0F172A]">{b.tourName}</h3>
                    <div className="text-xs text-[#475569]">
                      Khởi hành: <strong>{b.departure}</strong> • {b.guestsLabel}
                    </div>
                    <div className="text-xs text-[#475569]">
                      Tổng: <strong className="text-[#0F172A] tabular-nums">{formatVnd(b.total)}</strong> • Đã trả:{' '}
                      <strong className="text-[#15803D] tabular-nums">{formatVnd(b.paid)}</strong> • Còn lại:{' '}
                      <strong className="text-[#F97316] tabular-nums">{formatVnd(b.remaining)}</strong>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => navigate(`/voucher/${b.code}`)}
                    className="vt-btn-outline px-3 py-2 text-xs inline-flex items-center gap-1.5"
                  >
                    <QrCode className="w-3.5 h-3.5" /> Mã QR
                  </button>
                  {b.remaining > 0 && (
                    <button
                      type="button"
                      onClick={() => navigate(`/payment/${b.code}`)}
                      className="vt-btn-orange px-3.5 py-2 text-xs"
                    >
                      Thanh toán còn lại
                    </button>
                  )}
                  {b.status === 'Hoàn thành' && (
                    <button
                      type="button"
                      onClick={() => navigate(`/reviews/new/${b.code}`)}
                      className="vt-btn-orange px-3.5 py-2 text-xs"
                    >
                      Đánh giá tour
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => navigate(`/voucher/${b.code}`)}
                    className="vt-btn-blue px-3.5 py-2 text-xs"
                  >
                    Xem chi tiết
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </CustomerLayout>
  );
}
