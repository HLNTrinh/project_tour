import React, { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  BarChart3,
  Bell,
  ClipboardList,
  Compass,
  LayoutDashboard,
  LogOut,
  Map,
  MapPin,
  Menu,
  MessageSquare,
  QrCode,
  Receipt,
  Search,
  Tag,
  User,
  Users,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function AdminLayout({ title, subtitle, children }) {
  const { bookings, adminProfile, showToast } = useApp();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchQ, setSearchQ] = useState('');
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const pendingCount = bookings.filter((b) => b.status === 'Chờ xác nhận').length;

  const navItems = [
    { to: '/admin', end: true, label: 'Dashboard', Icon: LayoutDashboard },
    { to: '/admin/tours', label: 'Quản lý tour', Icon: Map },
    { to: '/admin/destinations', label: 'Điểm đến', Icon: MapPin },
    { to: '/admin/categories', label: 'Loại hình tour', Icon: Tag },
    { to: '/admin/bookings', label: 'Đơn đặt tour', Icon: ClipboardList, badge: pendingCount || 12 },
    { to: '/admin/payments', label: 'Giao dịch thanh toán', Icon: Receipt },
    { to: '/admin/qr-verify', label: 'Xác thực mã QR', Icon: QrCode },
    { to: '/admin/users', label: 'Quản lý tài khoản', Icon: Users },
    { to: '/admin/reviews', label: 'Đánh giá', Icon: MessageSquare },
    { to: '/admin/reports', label: 'Thống kê và báo cáo', Icon: BarChart3 },
  ];

  const renderSidebarContent = () => (
    <>
      <div className="h-16 px-5 border-b border-[#E2E8F0] flex items-center justify-between">
        <Link to="/admin" className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-xl bg-[#0284C7] text-white flex items-center justify-center">
            <Compass className="w-4 h-4" />
          </span>
          <div>
            <div className="text-sm font-bold text-[#0F172A] leading-tight">VietTrip Admin</div>
            <div className="text-[11px] text-[#475569]">Cổng điều hành nội bộ</div>
          </div>
        </Link>
        <button type="button" onClick={() => setDrawerOpen(false)} className="lg:hidden p-1 text-[#475569]">
          <X className="w-4 h-4" />
        </button>
      </div>

      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {navItems.map(({ to, end, label, Icon, badge }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={() => setDrawerOpen(false)}
            className={({ isActive }) =>
              `w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-[13px] font-semibold transition ${
                isActive ? 'bg-[#E0F2FE] text-[#0369A1]' : 'text-[#475569] hover:bg-slate-50 hover:text-[#0F172A]'
              }`
            }
          >
            <span className="flex items-center gap-2.5 truncate">
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate">{label}</span>
            </span>
            {badge !== undefined && (
              <span
                className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                  pathname.startsWith('/admin/bookings')
                    ? 'bg-[#0369A1] text-white'
                    : 'bg-[#FEF3C7] text-[#B45309]'
                }`}
              >
                {badge}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-3 border-t border-[#E2E8F0] space-y-1">
        <NavLink
          to="/admin/profile"
          onClick={() => setDrawerOpen(false)}
          className={({ isActive }) =>
            `w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] font-semibold ${
              isActive ? 'bg-[#E0F2FE] text-[#0369A1]' : 'text-[#475569] hover:bg-slate-50'
            }`
          }
        >
          <User className="w-4 h-4" />
          Tài khoản cá nhân
        </NavLink>
        <Link
          to="/"
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] font-semibold text-[#B91C1C] hover:bg-[#FEE2E2]/50"
        >
          <LogOut className="w-4 h-4" />
          Về cổng Khách hàng
        </Link>
      </div>
    </>
  );

  return (
    <div className="min-h-screen flex bg-[#F8FAFC]">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:flex w-64 shrink-0 flex-col bg-white border-r border-[#E2E8F0]">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-40 lg:hidden flex">
          <div className="fixed inset-0 bg-slate-900/40" onClick={() => setDrawerOpen(false)} />
          <aside className="relative z-10 w-64 bg-white h-full flex flex-col border-r border-[#E2E8F0] shadow-xl">
            {renderSidebarContent()}
          </aside>
        </div>
      )}

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-20 h-16 bg-white border-b border-[#E2E8F0] px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="lg:hidden p-2 rounded-xl border border-[#E2E8F0] text-[#475569]"
              aria-label="Mở menu quản trị"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="min-w-0">
              <h1 className="text-lg sm:text-xl font-bold text-[#0F172A] truncate">{title}</h1>
              {subtitle && <p className="text-xs text-[#475569] truncate hidden sm:block">{subtitle}</p>}
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                navigate(`/admin/bookings?q=${encodeURIComponent(searchQ)}`);
              }}
              className="hidden md:flex items-center gap-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-3 py-1.5 w-64"
            >
              <Search className="w-4 h-4 text-[#475569]" />
              <input
                type="text"
                value={searchQ}
                onChange={(e) => setSearchQ(e.target.value)}
                placeholder="Tìm mã đơn, khách hàng, tour..."
                className="bg-transparent text-xs w-full outline-none"
              />
            </form>

            <button
              type="button"
              onClick={() => showToast(`Hiện có ${pendingCount} đơn đặt tour đang chờ xác nhận đối tác.`, 'warning')}
              className="relative p-2 rounded-xl border border-[#E2E8F0] hover:bg-slate-50 text-[#475569] cursor-pointer"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#F97316]" />
            </button>

            <Link
              to="/admin/profile"
              className="flex items-center gap-2.5 pl-2 pr-3 py-1 rounded-xl hover:bg-slate-50 border border-transparent hover:border-[#E2E8F0]"
            >
              <span className="w-8 h-8 rounded-full bg-[#0284C7] text-white text-xs font-bold flex items-center justify-center">
                TD
              </span>
              <div className="text-left hidden sm:block">
                <div className="text-xs font-bold text-[#0F172A]">{adminProfile.name}</div>
                <div className="text-[11px] text-[#475569]">Quản trị viên</div>
              </div>
            </Link>
          </div>
        </header>

        <main className="p-4 sm:p-6 space-y-6">{children}</main>
      </div>
    </div>
  );
}
