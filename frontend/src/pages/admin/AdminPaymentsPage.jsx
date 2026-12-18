import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { formatVnd } from '../../utils/format';
import AdminLayout from '../../components/layout/AdminLayout';
import StatusBadge from '../../components/common/StatusBadge';

export default function AdminPaymentsPage() {
  const { transactions } = useApp();
  const navigate = useNavigate();
  const [statusF, setStatusF] = useState('Tất cả');

  const filtered = transactions.filter((t) => statusF === 'Tất cả' || t.status === statusF);

  return (
    <AdminLayout title="Giao dịch thanh toán" subtitle="Đối soát các khoản đặt cọc, thanh toán đủ và hoàn tiền">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {[
          { l: 'Tổng giao dịch', v: '1.520' },
          { l: 'Thành công', v: '1.462', c: 'text-[#15803D]' },
          { l: 'Đang xử lý', v: '18', c: 'text-[#B45309]' },
          { l: 'Thất bại', v: '24', c: 'text-[#B91C1C]' },
          { l: 'Đã hoàn tiền', v: '16' },
          { l: 'Thực thu', v: '6,42 tỷ', c: 'text-[#0284C7]' },
        ].map((k) => (
          <div key={k.l} className="vt-panel p-3.5">
            <div className="text-[11px] font-semibold text-[#475569]">{k.l}</div>
            <div className={`text-xl font-bold ${k.c || 'text-[#0F172A]'} mt-1 tabular-nums`}>{k.v}</div>
          </div>
        ))}
      </div>

      <div className="vt-panel p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs font-semibold text-[#475569]">Lọc theo trạng thái giao dịch</div>
        <select value={statusF} onChange={(e) => setStatusF(e.target.value)} className="vt-input !w-auto text-xs">
          <option>Tất cả</option>
          <option>Thành công</option>
          <option>Đang xử lý</option>
          <option>Đã hoàn tiền</option>
        </select>
      </div>

      <div className="vt-panel overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#F8FAFC] text-[#475569] border-b border-[#E2E8F0]">
            <tr>
              <th className="p-3.5">Mã giao dịch</th>
              <th>Mã đơn</th>
              <th>Khách hàng</th>
              <th>Phương thức</th>
              <th>Loại thanh toán</th>
              <th>Thời gian</th>
              <th>Số tiền</th>
              <th className="p-3.5">Trạng thái</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0]">
            {filtered.map((tx) => (
              <tr key={tx.txn} className="hover:bg-slate-50/70">
                <td className="p-3.5 font-mono-vt font-bold text-[#0F172A]">{tx.txn}</td>
                <td>
                  <button
                    type="button"
                    onClick={() => navigate(`/admin/bookings/${tx.booking}`)}
                    className="font-mono-vt font-bold text-[#0284C7] hover:underline cursor-pointer"
                  >
                    {tx.booking}
                  </button>
                </td>
                <td className="font-semibold">{tx.customer}</td>
                <td>{tx.method}</td>
                <td>{tx.type}</td>
                <td className="text-[#475569]">{tx.time}</td>
                <td className="font-bold tabular-nums">{formatVnd(tx.amount)}</td>
                <td className="p-3.5"><StatusBadge status={tx.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}
