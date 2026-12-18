import React from 'react';
import { useApp } from '../../context/AppContext';
import AdminLayout from '../../components/layout/AdminLayout';

const MONTHLY_STATS = [
  { m: 'T6', orders: 142, rev: '1,12 tỷ', rem: '185 tr', ref: '24 tr', rate: '90,1%' },
  { m: 'T7', orders: 178, rev: '1,34 tỷ', rem: '210 tr', ref: '18 tr', rate: '91,0%' },
  { m: 'T8', orders: 196, rev: '1,48 tỷ', rem: '240 tr', ref: '30 tr', rate: '91,5%' },
  { m: 'T9', orders: 184, rev: '1,39 tỷ', rem: '195 tr', ref: '12 tr', rate: '92,4%' },
  { m: 'T10', orders: 224, rev: '1,55 tỷ', rem: '280 tr', ref: '22 tr', rate: '92,0%' },
  { m: 'T11', orders: 258, rev: '1,84 tỷ', rem: '320 tr', ref: '15 tr', rate: '93,1%' },
];

export default function AdminReportsPage() {
  const { showToast } = useApp();

  return (
    <AdminLayout title="Thống kê và báo cáo" subtitle="Phân tích doanh thu thực nhận, tỷ lệ hoàn thành và điểm đến nổi bật">
      <div className="vt-panel p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs">
          <span className="font-semibold text-[#475569]">Khoảng thời gian:</span>
          <input className="vt-input !w-28 text-xs" defaultValue="01/06/2026" />
          <span>đến</span>
          <input className="vt-input !w-28 text-xs" defaultValue="30/11/2026" />
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => showToast('Đang xuất báo cáo Excel...', 'success')} className="vt-btn-outline px-3.5 py-2 text-xs">
            Xuất Excel
          </button>
          <button type="button" onClick={() => showToast('Đang xuất báo cáo PDF...', 'success')} className="vt-btn-blue px-3.5 py-2 text-xs">
            Xuất PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="vt-panel p-5">
          <div className="text-xs text-[#475569]">Tổng doanh thu thực nhận (6 tháng)</div>
          <div className="text-2xl font-bold text-[#0369A1] mt-1 tabular-nums">6,84 tỷ ₫</div>
        </div>
        <div className="vt-panel p-5">
          <div className="text-xs text-[#475569]">Tỷ lệ hoàn thành đơn</div>
          <div className="text-2xl font-bold text-[#15803D] mt-1 tabular-nums">91,8%</div>
        </div>
        <div className="vt-panel p-5">
          <div className="text-xs text-[#475569]">Tỷ lệ hủy đơn</div>
          <div className="text-2xl font-bold text-[#B91C1C] mt-1 tabular-nums">7,2%</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="vt-panel p-5 space-y-4">
          <h2 className="font-bold text-[#0F172A]">Số đơn đặt theo tháng (T6 – T11)</h2>
          <div className="h-44 flex items-end justify-around gap-3 pt-4 border-b border-[#E2E8F0]">
            {MONTHLY_STATS.map((b) => (
              <div key={b.m} className="flex flex-col items-center gap-1.5 flex-1">
                <span className="text-[11px] font-bold text-[#0F172A] tabular-nums">{b.orders}</span>
                <div
                  className="w-full max-w-[40px] rounded-t-lg bg-[#0284C7] hover:bg-[#F97316] transition"
                  style={{ height: `${Math.round(b.orders * 0.48)}px` }}
                />
                <span className="text-xs font-semibold text-[#475569]">{b.m}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="vt-panel p-5 space-y-4">
          <h2 className="font-bold text-[#0F172A]">Top điểm đến nhiều đơn nhất</h2>
          <div className="space-y-3 text-xs">
            {[
              { n: 'Vịnh Hạ Long', v: 312, p: 92 },
              { n: 'Phú Quốc', v: 268, p: 80 },
              { n: 'Đà Lạt', v: 245, p: 72 },
              { n: 'Đà Nẵng – Hội An', v: 198, p: 58 },
            ].map((d) => (
              <div key={d.n}>
                <div className="flex justify-between font-semibold mb-1">
                  <span>{d.n}</span>
                  <span>{d.v} đơn</span>
                </div>
                <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                  <div className="h-full bg-[#F97316] rounded-full" style={{ width: `${d.p}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="vt-panel overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#F8FAFC] text-[#475569] border-b border-[#E2E8F0]">
            <tr>
              <th className="p-3.5">Tháng</th>
              <th>Số đơn đặt</th>
              <th>Doanh thu thực nhận</th>
              <th>Còn phải thu</th>
              <th>Hoàn tiền</th>
              <th className="p-3.5">Tỷ lệ hoàn thành</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0]">
            {MONTHLY_STATS.map((b) => (
              <tr key={b.m}>
                <td className="p-3.5 font-bold">{b.m}/2026</td>
                <td className="tabular-nums">{b.orders}</td>
                <td className="font-bold text-[#15803D] tabular-nums">{b.rev}</td>
                <td className="tabular-nums">{b.rem}</td>
                <td className="tabular-nums">{b.ref}</td>
                <td className="p-3.5 font-bold">{b.rate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}
