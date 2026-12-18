import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ClipboardList, Compass, Heart, LogOut, Mail, MapPin, Menu, Phone, ShieldCheck, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function CustomerLayout({ children }) {
  const { loggedIn, favorites, userProfile, logout, showToast } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const displayInitials = userProfile?.initials || (userProfile?.name ? userProfile.name.slice(0, 2).toUpperCase() : 'VT');
  const displayName = userProfile?.name ? userProfile.name.split(' ').slice(-2).join(' ') : 'Tài khoản';

  const navClass = ({ isActive }) =>
    `px-3 py-1.5 rounded-lg text-sm font-semibold transition ${
      isActive ? 'text-[#0284C7] bg-[#E0F2FE]' : 'text-[#475569] hover:text-[#0F172A] hover:bg-slate-100'
    }`;

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-[#E2E8F0] no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <Link to="/" className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-[#0284C7] text-white flex items-center justify-center shadow-sm">
                <Compass className="w-5 h-5" />
              </span>
              <span className="text-xl font-bold tracking-tight text-[#0F172A]">VietTrip</span>
            </Link>
            <nav className="hidden md:flex items-center gap-1">
              <NavLink to="/" end className={navClass}>
                Trang chủ
              </NavLink>
              <NavLink to="/tours" className={navClass}>
                Khám phá tour
              </NavLink>
              <NavLink to="/destinations" className={navClass}>
                Điểm đến
              </NavLink>
              <NavLink to="/about" className={navClass}>
                Giới thiệu
              </NavLink>
            </nav>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to="/admin"
              className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-[#0F172A]"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#0284C7]" />
              Cổng Admin
            </Link>

            <button
              type="button"
              onClick={() => navigate('/favorites')}
              title="Tour yêu thích"
              className="relative p-2 rounded-xl border border-[#E2E8F0] hover:bg-slate-50 text-[#475569] cursor-pointer"
            >
              <Heart className="w-4 h-4" />
              <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#F97316] text-white text-[11px] font-bold flex items-center justify-center">
                {favorites.length}
              </span>
            </button>

            {loggedIn ? (
              <>
                <Link
                  to="/my-bookings"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#E2E8F0] text-xs font-semibold text-[#0F172A] hover:bg-slate-50"
                >
                  <ClipboardList className="w-3.5 h-3.5 text-[#0284C7]" />
                  Đơn của tôi
                </Link>
                <Link
                  to="/profile"
                  className="flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full bg-[#E0F2FE]/70 border border-[#BAE6FD] hover:bg-[#E0F2FE] transition"
                >
                  <span className="w-7 h-7 rounded-full bg-[#0369A1] text-white text-xs font-bold flex items-center justify-center">
                    {displayInitials}
                  </span>
                  <span className="text-xs font-semibold text-[#0369A1]">
                    {displayName}
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    navigate('/');
                  }}
                  title="Đăng xuất"
                  className="p-2 rounded-xl border border-[#E2E8F0] hover:bg-[#FEE2E2]/50 text-[#475569] hover:text-[#B91C1C] cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="px-3.5 py-2 rounded-xl text-xs font-semibold text-[#0F172A] hover:bg-slate-100">
                  Đăng nhập
                </Link>
                <Link to="/register" className="vt-btn-blue px-4 py-2 text-xs">
                  Đăng ký
                </Link>
              </>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-xl border border-[#E2E8F0] text-[#475569]"
              aria-label="Mở menu"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-[#E2E8F0] bg-white px-4 py-3 space-y-1">
            {[
              { to: '/', label: 'Trang chủ' },
              { to: '/tours', label: 'Khám phá tour' },
              { to: '/destinations', label: 'Điểm đến' },
              { to: '/my-bookings', label: 'Đơn đặt tour của tôi' },
              { to: '/about', label: 'Giới thiệu' },
              { to: '/admin', label: 'Cổng Quản trị Admin' },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2 rounded-lg text-sm font-semibold text-[#0F172A] hover:bg-[#E0F2FE]/50"
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="bg-[#0F172A] text-slate-300 mt-16 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-[#0284C7] text-white flex items-center justify-center">
                <Compass className="w-5 h-5" />
              </span>
              <span className="text-xl font-bold text-white">VietTrip</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Nền tảng đặt tour du lịch nội địa Việt Nam, kết nối du khách với hành trình chọn lọc và dịch vụ xác nhận tận tâm.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Khám phá</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-white">Trang chủ</Link></li>
              <li><Link to="/tours" className="hover:text-white">Tour du lịch</Link></li>
              <li><Link to="/destinations" className="hover:text-white">Điểm đến</Link></li>
              <li><Link to="/about" className="hover:text-white">Giới thiệu</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Hỗ trợ</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button type="button" onClick={() => showToast('Hotline hỗ trợ 24/7: 1900 6868', 'info')} className="hover:text-white cursor-pointer">
                  Liên hệ
                </button>
              </li>
              <li><Link to="/about" className="hover:text-white">Câu hỏi thường gặp</Link></li>
              <li><Link to="/booking" className="hover:text-white">Chính sách đặt tour</Link></li>
              <li><Link to="/my-bookings" className="hover:text-white">Chính sách hủy tour</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Liên hệ</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 text-[#38BDF8] shrink-0" />
                128 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#38BDF8] shrink-0" />
                hotro@viettrip.vn
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#38BDF8] shrink-0" />
                1900 6868
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
            <span>© 2026 VietTrip. Bảo lưu mọi quyền.</span>
            <div className="flex items-center gap-4">
              <span>Điều khoản sử dụng</span>
              <span>•</span>
              <span>Chính sách bảo mật</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
