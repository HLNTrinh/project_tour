import React from 'react';

const BADGE_MAP = {
  'Hoàn thành': 'bg-[#DCFCE7] text-[#166534]',
  'Đã thanh toán đủ': 'bg-[#DCFCE7] text-[#166534]',
  'Thành công': 'bg-[#DCFCE7] text-[#166534]',
  'Đang hiển thị': 'bg-[#DCFCE7] text-[#166534]',
  'Hiển thị': 'bg-[#DCFCE7] text-[#166534]',
  'Hoạt động': 'bg-[#DCFCE7] text-[#166534]',
  'Đang hiện': 'bg-[#DCFCE7] text-[#166534]',
  'Đã xác nhận': 'bg-[#E0F2FE] text-[#0369A1]',
  'Đặt cọc 50%': 'bg-[#E0F2FE] text-[#0369A1]',
  'Thanh toán 100%': 'bg-[#E0F2FE] text-[#0369A1]',
  'Quản trị viên': 'bg-[#E0F2FE] text-[#0369A1]',
  'Chờ xác nhận': 'bg-[#FEF3C7] text-[#92400E]',
  'Đã cọc 30%': 'bg-[#FEF3C7] text-[#92400E]',
  'Đã cọc 50%': 'bg-[#FEF3C7] text-[#92400E]',
  'Đặt cọc 30%': 'bg-[#FEF3C7] text-[#92400E]',
  'Đang xử lý': 'bg-[#FEF3C7] text-[#92400E]',
  'Đã cọc – Còn dư nợ': 'bg-[#FEF3C7] text-[#92400E]',
  'Đã cọc – Chờ xác nhận lịch trình': 'bg-[#FEF3C7] text-[#92400E]',
  'Đã hủy': 'bg-[#FEE2E2] text-[#991B1B]',
  'Đã khóa': 'bg-[#FEE2E2] text-[#991B1B]',
  'Thất bại': 'bg-[#FEE2E2] text-[#991B1B]',
  'Đang ẩn': 'bg-slate-100 text-slate-600',
  'Khách hàng': 'bg-slate-100 text-slate-700',
  'Đã hoàn tiền': 'bg-purple-100 text-purple-800',
};

export default function StatusBadge({ status }) {
  const cls = BADGE_MAP[status] || 'bg-slate-100 text-slate-700';
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold whitespace-nowrap ${cls}`}>
      {status}
    </span>
  );
}
