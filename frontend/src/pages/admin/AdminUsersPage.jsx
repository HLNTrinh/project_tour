import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import AdminLayout from '../../components/layout/AdminLayout';
import StatusBadge from '../../components/common/StatusBadge';

export default function AdminUsersPage() {
  const { users, toggleUserStatus, showToast } = useApp();
  const [q, setQ] = useState('');
  const [roleF, setRoleF] = useState('Tất cả');
  const [statusF, setStatusF] = useState('Tất cả');

  const filtered = users.filter((u) => {
    const okQ =
      !q.trim() ||
      u.name.toLowerCase().includes(q.toLowerCase()) ||
      u.email.toLowerCase().includes(q.toLowerCase()) ||
      u.phone.includes(q);
    const okR = roleF === 'Tất cả' || u.role === roleF;
    const okS = statusF === 'Tất cả' || u.status === statusF;
    return okQ && okR && okS;
  });

  return (
    <AdminLayout title="Quản lý tài khoản" subtitle="Quản lý khách hàng thành viên và quản trị viên hệ thống">
      <div className="vt-panel p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <input
            className="vt-input !w-56 text-xs"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Tìm họ tên, email, SĐT..."
          />
          <select value={roleF} onChange={(e) => setRoleF(e.target.value)} className="vt-input !w-auto text-xs">
            <option value="Tất cả">Lọc vai trò: Tất cả</option>
            <option value="Khách hàng">Khách hàng</option>
            <option value="Quản trị viên">Quản trị viên</option>
          </select>
          <select value={statusF} onChange={(e) => setStatusF(e.target.value)} className="vt-input !w-auto text-xs">
            <option value="Tất cả">Lọc trạng thái: Tất cả</option>
            <option value="Hoạt động">Hoạt động</option>
            <option value="Đã khóa">Đã khóa</option>
          </select>
        </div>
        <button
          type="button"
          onClick={() => showToast('Đã mở biểu mẫu tạo tài khoản mới', 'info')}
          className="vt-btn-orange px-4 py-2 text-xs"
        >
          + Thêm tài khoản
        </button>
      </div>

      <div className="vt-panel overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#F8FAFC] text-[#475569] border-b border-[#E2E8F0]">
            <tr>
              <th className="p-3.5">Người dùng</th>
              <th>Số điện thoại</th>
              <th>Vai trò</th>
              <th>Số đơn</th>
              <th>Ngày tạo</th>
              <th>Trạng thái</th>
              <th className="p-3.5 text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0]">
            {filtered.map((u) => (
              <tr key={u.id} className="hover:bg-slate-50/70">
                <td className="p-3.5">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-[#E0F2FE] text-[#0369A1] font-bold flex items-center justify-center">
                      {u.initials}
                    </span>
                    <div>
                      <div className="font-bold text-[#0F172A]">{u.name}</div>
                      <div className="text-[11px] text-[#475569]">{u.email}</div>
                    </div>
                  </div>
                </td>
                <td>{u.phone}</td>
                <td><StatusBadge status={u.role} /></td>
                <td className="font-bold">{u.orders}</td>
                <td>{u.joined}</td>
                <td><StatusBadge status={u.status} /></td>
                <td className="p-3.5 text-right">
                  <button
                    type="button"
                    onClick={() => toggleUserStatus(u.id)}
                    className="font-semibold text-[#0284C7] hover:underline cursor-pointer"
                  >
                    {u.status === 'Hoạt động' ? 'Khóa' : 'Mở khóa'}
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
