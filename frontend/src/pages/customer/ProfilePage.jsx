import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Camera, LogOut } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import CustomerLayout from '../../components/layout/CustomerLayout';

export default function ProfilePage() {
  const { userProfile, saveProfile, logout, favorites, bookings, reviews, showToast } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState(userProfile || { name: '', email: '', phone: '', birthday: '', address: '' });

  useEffect(() => {
    if (userProfile) setForm(userProfile);
  }, [userProfile]);

  const myBookingsCount = bookings.filter((b) => !userProfile?.email || b.email === userProfile.email).length;
  const initials = userProfile?.initials || (userProfile?.name ? userProfile.name.slice(0, 2).toUpperCase() : 'VT');

  const handleSaveProfile = (e) => {
    e.preventDefault();
    saveProfile(form);
  };

  return (
    <CustomerLayout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          <aside className="vt-card overflow-hidden">
            <div className="h-24 bg-gradient-to-r from-[#0284C7] to-[#0369A1]" />
            <div className="px-6 pb-6 -mt-10 space-y-4">
              <div className="relative w-20 h-20">
                <div className="w-20 h-20 rounded-full bg-[#0F172A] text-white border-4 border-white flex items-center justify-center text-2xl font-bold shadow">
                  {initials}
                </div>
                <button
                  type="button"
                  onClick={() => showToast('Tính năng đổi ảnh đại diện đã sẵn sàng', 'info')}
                  className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-[#0284C7] text-white flex items-center justify-center border-2 border-white"
                  aria-label="Đổi ảnh"
                >
                  <Camera className="w-3.5 h-3.5" />
                </button>
              </div>
              <div>
                <h2 className="text-xl font-bold text-[#0F172A]">{userProfile?.name}</h2>
                <div className="text-xs text-[#0284C7] font-semibold">Thành viên • Tham gia từ {userProfile?.joined || '2026'}</div>
                <div className="text-xs text-[#475569] mt-0.5">{userProfile?.email}</div>
              </div>
              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[#E2E8F0] text-center">
                <div>
                  <div className="font-bold text-[#0F172A]">{myBookingsCount}</div>
                  <div className="text-[11px] text-[#475569]">Đơn tour</div>
                </div>
                <div>
                  <div className="font-bold text-[#0F172A]">{favorites.length}</div>
                  <div className="text-[11px] text-[#475569]">Yêu thích</div>
                </div>
                <div>
                  <div className="font-bold text-[#0F172A]">{reviews.length}</div>
                  <div className="text-[11px] text-[#475569]">Đánh giá</div>
                </div>
              </div>
              <div className="space-y-1 pt-2 border-t border-[#E2E8F0]">
                <div className="w-full text-left px-3 py-2 rounded-xl bg-[#E0F2FE] text-[#0369A1] text-xs font-bold">
                  Thông tin cá nhân
                </div>
                <Link to="/my-bookings" className="block px-3 py-2 rounded-xl text-xs font-semibold text-[#475569] hover:bg-slate-50">
                  Đơn đặt tour của tôi ({myBookingsCount})
                </Link>
                <Link to="/favorites" className="block px-3 py-2 rounded-xl text-xs font-semibold text-[#475569] hover:bg-slate-50">
                  Tour yêu thích ({favorites.length})
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    navigate('/');
                  }}
                  className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-[#B91C1C] hover:bg-[#FEE2E2]/50 inline-flex items-center gap-2 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" /> Đăng xuất
                </button>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-2 space-y-6">
            <form onSubmit={handleSaveProfile} className="vt-card p-6 space-y-4">
              <h2 className="text-lg font-bold text-[#0F172A] pb-3 border-b border-[#E2E8F0]">Thông tin cá nhân</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#475569] mb-1">Họ và tên</label>
                  <input className="vt-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#475569] mb-1">Email</label>
                  <input className="vt-input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#475569] mb-1">Số điện thoại</label>
                  <input className="vt-input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#475569] mb-1">Ngày sinh</label>
                  <input className="vt-input" value={form.birthday} onChange={(e) => setForm({ ...form, birthday: e.target.value })} />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#475569] mb-1">Địa chỉ</label>
                <input className="vt-input" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
              </div>
              <button type="submit" className="vt-btn-blue px-5 py-2.5 text-sm">
                Cập nhật hồ sơ
              </button>
            </form>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                showToast('Đã đổi mật khẩu thành công!', 'success');
              }}
              className="vt-card p-6 space-y-4"
            >
              <h2 className="text-lg font-bold text-[#0F172A] pb-3 border-b border-[#E2E8F0]">Đổi mật khẩu & bảo mật</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#475569] mb-1">Mật khẩu hiện tại</label>
                  <input type="password" className="vt-input" defaultValue="••••••••" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#475569] mb-1">Mật khẩu mới</label>
                  <input type="password" className="vt-input" placeholder="Tối thiểu 8 ký tự" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#475569] mb-1">Xác nhận mật khẩu mới</label>
                  <input type="password" className="vt-input" placeholder="Nhập lại mật khẩu" />
                </div>
              </div>
              <button type="submit" className="vt-btn-outline px-5 py-2.5 text-sm">
                Cập nhật mật khẩu
              </button>
            </form>
          </div>
        </div>
      </div>
    </CustomerLayout>
  );
}
