import React from 'react';
import { useApp } from '../../context/AppContext';
import AdminLayout from '../../components/layout/AdminLayout';
import StatusBadge from '../../components/common/StatusBadge';

export default function AdminReviewsPage() {
  const { reviews, toggleReviewVisibility } = useApp();

  return (
    <AdminLayout title="Quản lý đánh giá" subtitle="Kiểm duyệt nhận xét thực tế từ khách hàng sau khi hoàn thành tour">
      <div className="vt-panel overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#F8FAFC] text-[#475569] border-b border-[#E2E8F0]">
            <tr>
              <th className="p-3.5">Khách hàng</th>
              <th>Tour du lịch</th>
              <th>Số sao</th>
              <th>Nội dung đánh giá</th>
              <th>Ngày gửi</th>
              <th>Hiển thị</th>
              <th className="p-3.5 text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0]">
            {reviews.map((r) => (
              <tr key={r.id}>
                <td className="p-3.5 font-bold text-[#0F172A] whitespace-nowrap">{r.customer}</td>
                <td className="max-w-[220px]">{r.tour}</td>
                <td className="font-bold text-[#F59E0B] whitespace-nowrap">{'★'.repeat(r.stars)}</td>
                <td className="max-w-md text-[#475569]">{r.content}</td>
                <td className="whitespace-nowrap">{r.date}</td>
                <td><StatusBadge status={r.visible ? 'Đang hiện' : 'Đang ẩn'} /></td>
                <td className="p-3.5 text-right whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() => toggleReviewVisibility(r.id)}
                    className="vt-btn-outline px-3 py-1.5 text-xs"
                  >
                    {r.visible ? 'Ẩn đánh giá' : 'Hiện đánh giá'}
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
