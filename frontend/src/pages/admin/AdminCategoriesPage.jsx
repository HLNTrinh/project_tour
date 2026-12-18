import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import AdminLayout from '../../components/layout/AdminLayout';
import SceneArtwork from '../../components/common/SceneArtwork';
import StatusBadge from '../../components/common/StatusBadge';

export default function AdminCategoriesPage() {
  const { categories, saveCategory } = useApp();
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    saveCategory({
      id: 'cat-' + Date.now(),
      name: name.trim(),
      short: name.trim(),
      count: 6,
      scene: 'halong',
      status: 'Hoạt động',
      desc: desc.trim() || 'Loại hình trải nghiệm du lịch nội địa.',
    });
    setName('');
    setDesc('');
    setAdding(false);
  };

  return (
    <AdminLayout title="Quản lý loại hình tour" subtitle="Phân loại trải nghiệm giúp khách hàng lọc tour nhanh hơn">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setAdding(!adding)}
          className="vt-btn-orange px-4 py-2 text-xs inline-flex items-center gap-1.5"
        >
          <Plus className="w-3.5 h-3.5" /> Thêm loại hình
        </button>
      </div>

      {adding && (
        <form onSubmit={handleAdd} className="vt-panel p-4 flex flex-wrap items-end gap-3">
          <div className="flex-1 min-w-[200px]">
            <label className="block text-xs font-semibold text-[#475569] mb-1">Tên loại hình</label>
            <input className="vt-input text-xs" value={name} onChange={(e) => setName(e.target.value)} placeholder="VD: Du lịch cộng đồng" required />
          </div>
          <div className="flex-1 min-w-[220px]">
            <label className="block text-xs font-semibold text-[#475569] mb-1">Mô tả ngắn</label>
            <input className="vt-input text-xs" value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Trải nghiệm văn hóa bản địa..." />
          </div>
          <button type="submit" className="vt-btn-blue px-4 py-2.5 text-xs">Lưu loại hình</button>
        </form>
      )}

      <div className="vt-panel overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#F8FAFC] text-[#475569] border-b border-[#E2E8F0]">
            <tr>
              <th className="p-3.5">Loại hình tour</th>
              <th>Mô tả</th>
              <th>Số tour</th>
              <th>Trạng thái</th>
              <th className="p-3.5 text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0]">
            {categories.map((c) => (
              <tr key={c.id}>
                <td className="p-3.5">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-9 rounded-lg overflow-hidden shrink-0">
                      <SceneArtwork scene={c.scene} />
                    </div>
                    <strong className="text-[#0F172A]">{c.name}</strong>
                  </div>
                </td>
                <td className="text-[#475569] max-w-md">{c.desc}</td>
                <td className="font-bold">{c.count}</td>
                <td><StatusBadge status={c.status} /></td>
                <td className="p-3.5 text-right space-x-3 whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() =>
                      saveCategory({ ...c, status: c.status === 'Hoạt động' ? 'Đã khóa' : 'Hoạt động' })
                    }
                    className="text-[#0284C7] font-semibold hover:underline cursor-pointer"
                  >
                    {c.status === 'Hoạt động' ? 'Tạm ẩn' : 'Kích hoạt'}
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
