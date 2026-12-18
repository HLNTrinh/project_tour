import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatVnd } from '../../utils/format';
import AdminLayout from '../../components/layout/AdminLayout';
import SceneArtwork from '../../components/common/SceneArtwork';
import StatusBadge from '../../components/common/StatusBadge';

export default function AdminToursPage() {
  const { tours, deleteTour } = useApp();
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const [destF, setDestF] = useState('Tất cả điểm đến');
  const [policyF, setPolicyF] = useState('Chính sách thanh toán');

  const filtered = tours.filter((t) => {
    const okQ = !q.trim() || t.id.toLowerCase().includes(q.toLowerCase()) || t.title.toLowerCase().includes(q.toLowerCase());
    const okD = destF === 'Tất cả điểm đến' || t.destKey.includes(destF);
    const okP = policyF === 'Chính sách thanh toán' || t.policyLabel === policyF;
    return okQ && okD && okP;
  });

  return (
    <AdminLayout title="Quản lý tour" subtitle="Danh sách tour đang kinh doanh và chính sách thanh toán">
      <div className="vt-panel p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Tìm mã tour, tên tour..."
            className="vt-input !w-56 text-xs"
          />
          <select value={destF} onChange={(e) => setDestF(e.target.value)} className="vt-input !w-auto text-xs">
            <option>Tất cả điểm đến</option>
            <option>Hạ Long</option>
            <option>Đà Nẵng</option>
            <option>Phú Quốc</option>
            <option>Đà Lạt</option>
            <option>Sapa</option>
          </select>
          <select value={policyF} onChange={(e) => setPolicyF(e.target.value)} className="vt-input !w-auto text-xs">
            <option>Chính sách thanh toán</option>
            <option>Thanh toán 100%</option>
            <option>Đặt cọc 30%</option>
            <option>Đặt cọc 50%</option>
          </select>
        </div>

        <Link to="/admin/tours/new" className="vt-btn-orange px-4 py-2 text-xs inline-flex items-center gap-1.5">
          <Plus className="w-3.5 h-3.5" /> Thêm tour mới
        </Link>
      </div>

      <div className="vt-panel overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#F8FAFC] text-[#475569] border-b border-[#E2E8F0]">
            <tr>
              <th className="p-3.5">Tour du lịch</th>
              <th>Mã tour</th>
              <th>Điểm đến</th>
              <th>Thời lượng</th>
              <th>Giá tour</th>
              <th>Chính sách TT</th>
              <th>Trạng thái</th>
              <th className="p-3.5 text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0]">
            {filtered.map((t) => (
              <tr key={t.id} className="hover:bg-slate-50/70">
                <td className="p-3.5">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-9 rounded-lg overflow-hidden shrink-0">
                      <SceneArtwork scene={t.scene} />
                    </div>
                    <div>
                      <div className="font-bold text-[#0F172A]">{t.shortTitle}</div>
                      <div className="text-[11px] text-[#475569]">{t.category}</div>
                    </div>
                  </div>
                </td>
                <td className="font-mono-vt font-bold text-[#0284C7]">{t.id}</td>
                <td>{t.destKey}</td>
                <td>{t.duration}</td>
                <td className="font-bold tabular-nums">{formatVnd(t.priceAdult)}</td>
                <td><StatusBadge status={t.policyLabel} /></td>
                <td><StatusBadge status={t.status} /></td>
                <td className="p-3.5 text-right space-x-3 whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() => navigate(`/admin/tours/${t.id}/edit`)}
                    className="text-[#0284C7] font-semibold hover:underline cursor-pointer"
                  >
                    Chỉnh sửa
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteTour(t.id)}
                    className="text-[#B91C1C] font-semibold hover:underline cursor-pointer"
                  >
                    Xóa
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
