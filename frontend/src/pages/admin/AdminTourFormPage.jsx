import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { formatVnd } from '../../utils/format';
import AdminLayout from '../../components/layout/AdminLayout';

export default function AdminTourFormPage() {
  const { tourId } = useParams();
  const navigate = useNavigate();
  const { tours, saveTour } = useApp();

  const existing = tourId ? tours.find((t) => t.id === tourId) : null;
  const [form, setForm] = useState({
    id: existing?.id || 'VT-NEW01',
    title: existing?.title || 'Du thuyền Hạ Long 5 sao – Hang Sửng Sốt & Đảo Ti Tốp',
    shortTitle: existing?.shortTitle || 'Du thuyền Hạ Long 5 sao 3N2Đ',
    location: existing?.location || 'Hạ Long, Quảng Ninh',
    destKey: existing?.destKey || 'Hạ Long',
    category: existing?.category || 'Biển đảo',
    duration: existing?.duration || '3 ngày 2 đêm',
    transport: existing?.transport || 'Limousine & Du thuyền',
    priceAdult: existing?.priceAdult || 5000000,
    priceChild: existing?.priceChild || 3500000,
    policy: existing?.policy || 'deposit30',
    depositPercent: existing?.depositPercent || 30,
    dueDays: existing?.dueDays ?? 5,
    status: existing?.status || 'Đang hiển thị',
    intro: existing?.intro || 'Hành trình khám phá di sản thiên nhiên với dịch vụ cao cấp và lịch trình linh hoạt.',
  });

  const isFull = form.policy === 'full100';
  const pct = isFull ? 100 : Number(form.depositPercent) || 30;
  const depAmount = Math.round((Number(form.priceAdult || 0) * pct) / 100);
  const remain = Math.max(0, Number(form.priceAdult || 0) - depAmount);

  const handleSubmit = (e) => {
    e.preventDefault();
    const policyLabel = isFull ? 'Thanh toán 100%' : `Đặt cọc ${pct}%`;
    saveTour(
      {
        ...(existing || {
          scene: 'halong',
          departure: '25/12/2026',
          endDate: '27/12/2026',
          rating: 4.9,
          reviews: 0,
          featured: true,
          itinerary: [{ day: 'Ngày 1', title: 'Khởi hành theo lịch trình', desc: form.intro }],
          included: ['Xe đưa đón & khách sạn tiêu chuẩn', 'Hướng dẫn viên suốt tuyến'],
          excluded: ['Chi phí cá nhân & VAT'],
        }),
        ...form,
        shortTitle: form.title.slice(0, 42),
        depositPercent: pct,
        policyLabel,
      },
      Boolean(existing)
    );
    navigate('/admin/tours');
  };

  return (
    <AdminLayout title={existing ? `Chỉnh sửa tour ${existing.id}` : 'Thêm tour mới'} subtitle="Cấu hình thông tin hành trình, giá vé và tỷ lệ đặt cọc">
      <form onSubmit={handleSubmit} className="space-y-6 max-w-5xl">
        <div className="vt-panel p-6 space-y-4">
          <h2 className="font-bold text-base text-[#0F172A] pb-2 border-b border-[#E2E8F0]">Phần A – Thông tin cơ bản</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-[#475569] mb-1">Tên tour</label>
              <input className="vt-input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#475569] mb-1">Mã tour</label>
              <input className="vt-input font-mono-vt" value={form.id} onChange={(e) => setForm({ ...form, id: e.target.value })} required />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#475569] mb-1">Điểm đến</label>
              <input className="vt-input" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value, destKey: e.target.value.split(',')[0] })} required />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#475569] mb-1">Loại hình tour</label>
              <select className="vt-input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                <option>Biển đảo</option>
                <option>Núi & Cao nguyên</option>
                <option>Văn hóa – Di sản</option>
                <option>Ẩm thực – Miền Tây</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#475569] mb-1">Trạng thái xuất bản</label>
              <select className="vt-input" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                <option value="Đang hiển thị">Đang hiển thị (Published)</option>
                <option value="Đang ẩn">Đang ẩn (Hidden)</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-[#475569] mb-1">Mô tả chi tiết</label>
              <textarea rows="3" className="vt-input" value={form.intro} onChange={(e) => setForm({ ...form, intro: e.target.value })} />
            </div>
          </div>
        </div>

        <div className="vt-panel p-6 space-y-4">
          <h2 className="font-bold text-base text-[#0F172A] pb-2 border-b border-[#E2E8F0]">Phần B – Chi tiết hành trình & Giá vé</h2>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#475569] mb-1">Thời lượng</label>
              <input className="vt-input" value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#475569] mb-1">Phương tiện</label>
              <input className="vt-input" value={form.transport} onChange={(e) => setForm({ ...form, transport: e.target.value })} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#475569] mb-1">Giá người lớn (₫)</label>
              <input
                type="number"
                className="vt-input"
                value={form.priceAdult}
                onChange={(e) => setForm({ ...form, priceAdult: Math.max(0, Number(e.target.value) || 0) })}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#475569] mb-1">Giá trẻ em (₫)</label>
              <input
                type="number"
                className="vt-input"
                value={form.priceChild}
                onChange={(e) => setForm({ ...form, priceChild: Math.max(0, Number(e.target.value) || 0) })}
              />
            </div>
          </div>
        </div>

        <div className="vt-panel p-6 space-y-4">
          <h2 className="font-bold text-base text-[#0F172A] pb-2 border-b border-[#E2E8F0]">Phần C – Cấu hình chính sách thanh toán</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            <div className="space-y-4">
              <div className="flex flex-wrap gap-3">
                <label
                  onClick={() => setForm({ ...form, policy: 'full100' })}
                  className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl border cursor-pointer text-xs font-semibold ${
                    isFull ? 'border-[#0284C7] bg-[#E0F2FE]/40' : 'border-[#E2E8F0]'
                  }`}
                >
                  <input type="radio" name="adPolicy" checked={isFull} readOnly className="accent-[#0284C7]" /> Thanh toán 100%
                </label>
                <label
                  onClick={() => setForm({ ...form, policy: 'deposit30' })}
                  className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl border cursor-pointer text-xs font-semibold ${
                    !isFull ? 'border-[#0284C7] bg-[#E0F2FE]/40' : 'border-[#E2E8F0]'
                  }`}
                >
                  <input type="radio" name="adPolicy" checked={!isFull} readOnly className="accent-[#0284C7]" /> Đặt cọc theo %
                </label>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#475569] mb-1">Tỷ lệ đặt cọc (%)</label>
                  <input
                    type="number"
                    min="10"
                    max="90"
                    disabled={isFull}
                    className="vt-input disabled:bg-slate-100"
                    value={form.depositPercent}
                    onChange={(e) => setForm({ ...form, depositPercent: Math.min(90, Math.max(10, Number(e.target.value) || 30)) })}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#475569] mb-1">Hạn thanh toán phần còn lại</label>
                  <input
                    className="vt-input"
                    value={`Trước ngày khởi hành ${form.dueDays} ngày`}
                    onChange={(e) => setForm({ ...form, dueDays: Number(e.target.value.replace(/\D/g, '')) || 5 })}
                  />
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#E0F2FE]/50 border border-[#BAE6FD] space-y-2 text-sm">
              <div className="text-xs font-bold uppercase tracking-wider text-[#0369A1]">
                Xem trước tính toán đặt cọc tự động
              </div>
              <div className="flex justify-between"><span>Giá tour người lớn:</span><strong className="tabular-nums">{formatVnd(form.priceAdult)}</strong></div>
              <div className="flex justify-between"><span>Tỷ lệ áp dụng:</span><strong>{pct}%</strong></div>
              <div className="flex justify-between"><span>Tiền cọc phải trả:</span><strong className="text-[#F97316] tabular-nums">{formatVnd(depAmount)}</strong></div>
              <div className="flex justify-between"><span>Số tiền còn lại:</span><strong className="tabular-nums">{formatVnd(remain)}</strong></div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3">
          <button type="button" onClick={() => navigate('/admin/tours')} className="vt-btn-outline px-5 py-2.5 text-sm">
            Hủy bỏ
          </button>
          <button type="submit" className="vt-btn-blue px-5 py-2.5 text-sm">
            Lưu thông tin tour
          </button>
        </div>
      </form>
    </AdminLayout>
  );
}
