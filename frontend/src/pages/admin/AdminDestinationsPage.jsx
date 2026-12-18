import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import AdminLayout from '../../components/layout/AdminLayout';
import SceneArtwork from '../../components/common/SceneArtwork';
import StatusBadge from '../../components/common/StatusBadge';

export default function AdminDestinationsPage() {
  const { destinations, saveDestination, deleteDestination } = useApp();
  const [page, setPage] = useState(1);
  const [adding, setAdding] = useState(false);
  const [newName, setNewName] = useState('');
  const [newProvince, setNewProvince] = useState('');

  const start = (page - 1) * 4;
  const items = destinations.slice(start, start + 4);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newName.trim()) return;
    saveDestination({
      id: 'dest-' + Date.now(),
      name: newName.trim(),
      province: newProvince.trim() || 'Việt Nam',
      region: 'Miền Trung',
      tours: 8,
      fromPrice: 2990000,
      scene: 'danang',
      status: 'Hiển thị',
      desc: 'Điểm đến du lịch mới được thêm từ cổng quản trị VietTrip.',
    });
    setNewName('');
    setNewProvince('');
    setAdding(false);
  };

  return (
    <AdminLayout title="Quản lý điểm đến" subtitle="Quản lý danh mục điểm đến du lịch hiển thị trên cổng khách hàng">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs text-[#475569]">
          Hiển thị {start + 1}–{start + items.length} trên tổng số {destinations.length} điểm đến
        </div>
        <button
          type="button"
          onClick={() => setAdding(!adding)}
          className="vt-btn-orange px-4 py-2 text-xs inline-flex items-center gap-1.5"
        >
          <Plus className="w-3.5 h-3.5" /> Thêm điểm đến
        </button>
      </div>

      {adding && (
        <form onSubmit={handleAdd} className="vt-panel p-4 flex flex-wrap items-end gap-3">
          <div className="flex-1 min-w-[180px]">
            <label className="block text-xs font-semibold text-[#475569] mb-1">Tên điểm đến</label>
            <input className="vt-input text-xs" value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="VD: Quy Nhơn" required />
          </div>
          <div className="flex-1 min-w-[180px]">
            <label className="block text-xs font-semibold text-[#475569] mb-1">Tỉnh / Thành phố</label>
            <input className="vt-input text-xs" value={newProvince} onChange={(e) => setNewProvince(e.target.value)} placeholder="VD: Bình Định" />
          </div>
          <button type="submit" className="vt-btn-blue px-4 py-2.5 text-xs">Lưu điểm đến</button>
        </form>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {items.map((d) => (
          <div key={d.id} className="vt-panel overflow-hidden flex flex-col">
            <div className="relative h-36">
              <SceneArtwork scene={d.scene} />
              <span className="absolute top-2.5 right-2.5">
                <StatusBadge status={d.status} />
              </span>
            </div>
            <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-[#0F172A]">{d.name}</h3>
                <div className="text-xs text-[#475569]">
                  {d.province} • <strong>{d.tours} tour</strong>
                </div>
              </div>
              <div className="pt-2 border-t border-[#E2E8F0] flex items-center justify-end gap-3 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => saveDestination({ ...d, status: d.status === 'Hiển thị' ? 'Đang ẩn' : 'Hiển thị' })}
                  className="text-[#0284C7] hover:underline cursor-pointer"
                >
                  Đổi trạng thái
                </button>
                <button
                  type="button"
                  onClick={() => deleteDestination(d.id)}
                  className="text-[#B91C1C] hover:underline cursor-pointer"
                >
                  Xóa
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-center gap-2">
        {[1, 2].map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setPage(p)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
              page === p ? 'bg-[#0369A1] text-white' : 'bg-white border border-[#E2E8F0]'
            }`}
          >
            {p}
          </button>
        ))}
      </div>
    </AdminLayout>
  );
}
