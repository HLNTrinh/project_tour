import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { formatVnd } from '../../utils/format';
import AdminLayout from '../../components/layout/AdminLayout';
import StatusBadge from '../../components/common/StatusBadge';

export default function AdminBookingsPage() {
  const { bookings } = useApp();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [q, setQ] = useState(searchParams.get('q') || '');
  const [statusF, setStatusF] = useState('Tất cả trạng thái đơn');
  const [payF, setPayF] = useState('Tất cả thanh toán');

  const filtered = bookings.filter((b) => {
    const okQ =
      !q.trim() ||
      b.code.toLowerCase().includes(q.toLowerCase()) ||
      b.customer.toLowerCase().includes(q.toLowerCase()) ||
      b.tourName.toLowerCase().includes(q.toLowerCase());
    const okS = statusF === 'Tất cả trạng thái đơn' || b.status === statusF;
    const okP = payF === 'Tất cả thanh toán' || b.paymentStatus.includes(payF);
    return okQ && okS && okP;
  });

  return (
    <AdminLayout title="Đơn đặt tour" subtitle="Theo dõi đặt chỗ, tiền cọc và xác nhận lịch trình với đối tác">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {[
          { l: 'Tổng đơn', v: '1.248' },
          { l: 'Đã trả – Chờ XN', v: String(bookings.filter((b) => b.status === 'Chờ xác nhận').length), c: 'text-[#B45309]' },
          { l: 'Đã xác nhận', v: '310', c: 'text-[#0284C7]' },
          { l: 'Đặt cọc', v: '428' },
          { l: 'Trả đủ 100%', v: '795', c: 'text-[#15803D]' },
          { l: 'Đã hủy', v: '25', c: 'text-[#B91C1C]' },
        ].map((s) => (
          <div key={s.l} className="vt-panel p-3.5">
            <div className="text-[11px] font-semibold text-[#475569]">{s.l}</div>
            <div className={`text-xl font-bold ${s.c || 'text-[#0F172A]'} mt-1 tabular-nums`}>{s.v}</div>
          </div>
        ))}
      </div>

      <div className="vt-panel p-4 flex flex-wrap items-center gap-3">
        <input
          className="vt-input !w-60 text-xs"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Tìm mã đơn, tên khách..."
        />
        <select value={statusF} onChange={(e) => setStatusF(e.target.value)} className="vt-input !w-auto text-xs">
          <option>Tất cả trạng thái đơn</option>
          <option>Chờ xác nhận</option>
          <option>Đã xác nhận</option>
          <option>Hoàn thành</option>
          <option>Đã hủy</option>
        </select>
        <select value={payF} onChange={(e) => setPayF(e.target.value)} className="vt-input !w-auto text-xs">
          <option>Tất cả thanh toán</option>
          <option value="cọc">Đã cọc</option>
          <option value="đủ">Đã thanh toán đủ</option>
        </select>
      </div>

      <div className="vt-panel overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#F8FAFC] text-[#475569] border-b border-[#E2E8F0]">
            <tr>
              <th className="p-3.5">Mã đơn</th>
              <th>Khách hàng</th>
              <th>Tour</th>
              <th>Khởi hành</th>
              <th>Đã trả / Còn lại</th>
              <th>Thanh toán</th>
              <th>Trạng thái</th>
              <th className="p-3.5 text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0]">
            {filtered.map((b) => (
              <tr key={b.code} className="hover:bg-slate-50/70">
                <td className="p-3.5 font-mono-vt font-bold text-[#0284C7]">{b.code}</td>
                <td>
                  <div className="font-bold text-[#0F172A]">{b.customer}</div>
                  <div className="text-[11px] text-[#475569]">{b.phone}</div>
                </td>
                <td>{b.shortTour}</td>
                <td>{b.departure}</td>
                <td className="tabular-nums">
                  <strong className="text-[#15803D]">{formatVnd(b.paid)}</strong> /{' '}
                  <span className="text-[#F97316]">{formatVnd(b.remaining)}</span>
                </td>
                <td><StatusBadge status={b.paymentPolicy} /></td>
                <td><StatusBadge status={b.status} /></td>
                <td className="p-3.5 text-right">
                  <button
                    type="button"
                    onClick={() => navigate(`/admin/bookings/${b.code}`)}
                    className={`${b.status === 'Chờ xác nhận' ? 'vt-btn-orange' : 'vt-btn-blue'} px-3 py-1.5 text-xs`}
                  >
                    {b.status === 'Chờ xác nhận' ? 'Xử lý' : 'Chi tiết'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}
