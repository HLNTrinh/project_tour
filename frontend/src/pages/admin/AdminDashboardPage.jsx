import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { formatVnd } from '../../utils/format';
import AdminLayout from '../../components/layout/AdminLayout';
import StatusBadge from '../../components/common/StatusBadge';

export default function AdminDashboardPage() {
  const { tours, bookings, users, auditLogs } = useApp();
  const navigate = useNavigate();

  const pendingCount = bookings.filter((b) => b.status === 'Chờ xác nhận').length;
  const kpis = [
    { l: 'Tổng số tour', v: String(80 + tours.length), sub: '+6 tour mới', tone: 'text-[#0F172A]' },
    { l: 'Khách hàng', v: String(3416 + users.length), sub: '+12,4% tháng này', tone: 'text-[#0F172A]' },
    { l: 'Tổng đơn đặt', v: String(1244 + bookings.length), sub: '+14,2% so với T10', tone: 'text-[#0284C7]' },
    { l: 'Chờ xác nhận', v: String(pendingCount || 12), sub: 'Cần liên hệ đối tác', tone: 'text-[#B45309]', warn: true },
    { l: 'Doanh thu tháng', v: '1,84 tỷ', sub: '+18,6% so với T10', tone: 'text-[#15803D]' },
  ];

  const chartPoints = [
    [65, 125, 'T5'],
    [150, 112, 'T6'],
    [235, 96, 'T7'],
    [320, 88, 'T8'],
    [405, 62, 'T9'],
    [490, 42, 'T10'],
    [560, 28, 'T11'],
  ];

  return (
    <AdminLayout title="Dashboard" subtitle="Tổng quan vận hành hệ thống đặt tour VietTrip">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
        {kpis.map((k) => (
          <div key={k.l} className={`vt-panel p-4 ${k.warn ? 'bg-[#FEF3C7]/45 border-[#FDE68A]' : ''}`}>
            <div className="text-xs font-semibold text-[#475569]">{k.l}</div>
            <div className={`text-2xl font-bold ${k.tone} mt-1 tabular-nums`}>{k.v}</div>
            <div className={`text-[11px] font-semibold mt-1 ${k.warn ? 'text-[#B45309]' : 'text-[#475569]'}`}>{k.sub}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 vt-panel p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-[#0F172A]">Doanh thu theo tháng (Năm 2026)</h2>
            <span className="text-xs font-semibold text-[#0284C7]">Đơn vị: triệu đồng</span>
          </div>
          <svg viewBox="0 0 600 180" className="w-full h-44">
            <line x1="40" y1="20" x2="580" y2="20" stroke="#E2E8F0" strokeDasharray="4" />
            <line x1="40" y1="70" x2="580" y2="70" stroke="#E2E8F0" strokeDasharray="4" />
            <line x1="40" y1="120" x2="580" y2="120" stroke="#E2E8F0" strokeDasharray="4" />
            <line x1="40" y1="155" x2="580" y2="155" stroke="#CBD5E1" />
            <polyline
              fill="none"
              stroke="#0284C7"
              strokeWidth="3"
              points="65,125 150,112 235,96 320,88 405,62 490,42 560,28"
            />
            {chartPoints.map(([x, y, m]) => (
              <g key={m}>
                <circle cx={x} cy={y} r="4.5" fill="#F97316" stroke="#FFFFFF" strokeWidth="2" />
                <text x={x} y="172" textAnchor="middle" fontSize="11" fill="#475569">
                  {m}
                </text>
              </g>
            ))}
          </svg>
        </div>

        <div className="vt-panel p-5 space-y-4">
          <h2 className="font-bold text-[#0F172A]">Phân bổ trạng thái đơn</h2>
          <div className="space-y-3 text-xs">
            {[
              { l: 'Hoàn thành', p: 58, c: 'bg-[#15803D]' },
              { l: 'Đã xác nhận', p: 29, c: 'bg-[#0284C7]' },
              { l: 'Chờ xác nhận', p: 8, c: 'bg-[#F97316]' },
              { l: 'Đã hủy', p: 5, c: 'bg-[#B91C1C]' },
            ].map((s) => (
              <div key={s.l}>
                <div className="flex justify-between font-semibold mb-1">
                  <span>{s.l}</span>
                  <span>{s.p}%</span>
                </div>
                <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div className={`h-full ${s.c}`} style={{ width: `${s.p}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="pt-3 border-t border-[#E2E8F0] space-y-2">
            <div className="text-xs font-bold text-[#0F172A]">Tour được đặt nhiều nhất</div>
            <div className="text-xs text-[#475569] flex justify-between"><span>1. Du thuyền Hạ Long 5 sao</span><strong>312</strong></div>
            <div className="text-xs text-[#475569] flex justify-between"><span>2. Phú Quốc – Hòn Thơm</span><strong>268</strong></div>
            <div className="text-xs text-[#475569] flex justify-between"><span>3. Đà Lạt – Săn mây</span><strong>245</strong></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 vt-panel p-5 space-y-3 overflow-x-auto">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-[#0F172A]">Đơn đặt tour gần đây</h2>
            <Link to="/admin/bookings" className="text-xs font-semibold text-[#0284C7]">
              Xem tất cả →
            </Link>
          </div>
          <table className="w-full text-left text-xs">
            <thead className="text-[#475569] border-b border-[#E2E8F0]">
              <tr>
                <th className="py-2">Mã đơn</th>
                <th>Khách hàng</th>
                <th>Tour</th>
                <th>Số tiền</th>
                <th>Trạng thái</th>
                <th />
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {bookings.map((b) => (
                <tr key={b.code}>
                  <td className="py-2.5 font-mono-vt font-bold text-[#0284C7]">{b.code}</td>
                  <td className="font-semibold">{b.customer}</td>
                  <td className="text-[#475569]">{b.shortTour}</td>
                  <td className="font-bold tabular-nums">{formatVnd(b.paid)}</td>
                  <td><StatusBadge status={b.status} /></td>
                  <td className="text-right">
                    <button
                      type="button"
                      onClick={() => navigate(`/admin/bookings/${b.code}`)}
                      className="text-[#0284C7] font-semibold hover:underline cursor-pointer"
                    >
                      Xử lý
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="vt-panel p-5 space-y-3">
          <h2 className="font-bold text-[#0F172A]">Hoạt động gần đây</h2>
          <div className="space-y-3 text-xs">
            {auditLogs.map((l) => (
              <div key={l.id} className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
                <div className="font-medium text-[#0F172A]">{l.action}</div>
                <div className="text-[#475569] mt-0.5">{l.time}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
