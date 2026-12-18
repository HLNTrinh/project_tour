import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import AdminLayout from '../../components/layout/AdminLayout';

export default function AdminProfilePage() {
  const { adminProfile, setAdminProfile, auditLogs, showToast } = useApp();
  const [form, setForm] = useState(adminProfile);

  const handleSave = (e) => {
    e.preventDefault();
    setAdminProfile(form);
    showToast('Đã lưu hồ sơ Admin!', 'success');
  };

  return (
    <AdminLayout title="Tài khoản cá nhân" subtitle="Hồ sơ quản trị viên và nhật ký thao tác hệ thống">
      <div className="max-w-5xl space-y-6">
        <div className="vt-panel p-6 flex flex-wrap items-center gap-4">
          <span className="w-16 h-16 rounded-full bg-[#0284C7] text-white text-xl font-bold flex items-center justify-center">
            TD
          </span>
          <div>
            <h2 className="text-xl font-bold text-[#0F172A]">{adminProfile.name}</h2>
            <div className="text-xs text-[#475569]">
              {adminProfile.role} • {adminProfile.email}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <form onSubmit={handleSave} className="vt-panel p-5 space-y-3">
            <h3 className="font-bold text-[#0F172A]">Thông tin quản trị viên</h3>
            <div>
              <label className="block text-xs text-[#475569] mb-1">Họ tên</label>
              <input className="vt-input text-xs" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div>
              <label className="block text-xs text-[#475569] mb-1">Số điện thoại</label>
              <input className="vt-input text-xs" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </div>
            <button type="submit" className="vt-btn-blue px-4 py-2 text-xs">
              Lưu thay đổi
            </button>
          </form>

          <div className="vt-panel p-5 space-y-3">
            <h3 className="font-bold text-[#0F172A]">Nhật ký hoạt động gần đây</h3>
            <ul className="space-y-2 text-xs text-[#475569]">
              {auditLogs.map((l) => (
                <li key={l.id} className="p-2.5 rounded bg-[#F8FAFC] border border-[#E2E8F0]">
                  <div className="font-medium text-[#0F172A]">{l.action}</div>
                  <div className="text-[11px] mt-0.5">{l.time}</div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
