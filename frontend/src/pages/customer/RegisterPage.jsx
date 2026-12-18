import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Compass, Info } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import SceneArtwork from '../../components/common/SceneArtwork';

export default function RegisterPage() {
  const { register, showToast } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const fromPath = location.state?.from;
  const isBookingGate = location.state?.reason === 'booking';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirm) {
      showToast('Mật khẩu xác nhận chưa khớp', 'error');
      return;
    }
    setSubmitting(true);
    try {
      await register({ name, email, phone, password });
      navigate(fromPath || '/', { replace: true });
    } catch (err) {
      showToast(err.message || 'Đăng ký thất bại', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-white">
      <div className="relative hidden lg:flex flex-col justify-between p-10 text-white bg-[#0F172A] overflow-hidden">
        <div className="absolute inset-0 opacity-60">
          <SceneArtwork scene="phuquoc" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/50 to-slate-900/70" />
        <Link to="/" className="relative flex items-center gap-2.5">
          <span className="w-9 h-9 rounded-xl bg-[#0284C7] text-white flex items-center justify-center">
            <Compass className="w-5 h-5" />
          </span>
          <span className="text-xl font-bold">VietTrip</span>
        </Link>
        <div className="relative space-y-5 max-w-md">
          <span className="px-3 py-1 rounded-full bg-white/15 text-xs font-semibold">Ưu đãi thành viên mới</span>
          <h2 className="text-3xl font-bold leading-snug">Khởi đầu chuyến đi mới cùng VietTrip</h2>
          <ul className="space-y-2 text-sm text-slate-200">
            <li>✓ Tự động ghi nhớ tài khoản cho những lần đặt sau</li>
            <li>✓ Nhận phiếu xác nhận mã QR điện tử tức thì</li>
            <li>✓ Tư vấn lịch trình miễn phí 24/7</li>
          </ul>
        </div>
      </div>

      <div className="flex flex-col justify-between p-6 sm:p-12 max-w-xl w-full mx-auto">
        <div className="flex items-center justify-between text-xs">
          <Link to="/" className="font-semibold text-[#0284C7] hover:underline">← Về trang chủ</Link>
          <span className="text-[#475569]">
            Đã có tài khoản?{' '}
            <Link to="/login" state={location.state} className="font-bold text-[#0284C7] hover:underline">
              Đăng nhập
            </Link>
          </span>
        </div>

        <form onSubmit={handleSubmit} className="my-auto py-8 space-y-5">
          {isBookingGate && (
            <div className="p-3.5 rounded-xl bg-[#E0F2FE] border border-[#BAE6FD] text-xs text-[#0369A1] flex items-start gap-2.5">
              <Info className="w-4 h-4 mt-0.5 shrink-0" />
              <span>
                Tạo tài khoản nhanh để lưu thông tin hành khách và tiếp tục đặt tour vừa chọn.
              </span>
            </div>
          )}

          <div>
            <span className="px-2.5 py-1 rounded-full bg-[#E0F2FE] text-[#0369A1] text-xs font-semibold">
              Thành viên VietTrip
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#0F172A] mt-3">Tạo tài khoản VietTrip</h1>
          </div>

          <div className="space-y-3.5">
            <div>
              <label className="block text-xs font-semibold text-[#475569] mb-1">Họ và tên</label>
              <input className="vt-input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Nguyễn Minh Anh" required />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#475569] mb-1">Email</label>
                <input type="email" className="vt-input" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="minhanh@gmail.com" required />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#475569] mb-1">Số điện thoại</label>
                <input className="vt-input" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="0912 345 678" required />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#475569] mb-1">Mật khẩu</label>
              <input type="password" className="vt-input" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Tối thiểu 6 ký tự" required />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#475569] mb-1">Xác nhận mật khẩu</label>
              <input type="password" className="vt-input" value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="Nhập lại mật khẩu" required />
            </div>

            <label className="flex items-center gap-2 text-xs text-[#475569] cursor-pointer">
              <input type="checkbox" defaultChecked className="accent-[#0284C7]" />
              <span>Ghi nhớ tài khoản & đồng ý Điều khoản sử dụng VietTrip</span>
            </label>

            <button type="submit" disabled={submitting} className="vt-btn-blue w-full py-2.5 text-sm disabled:opacity-60">
              {submitting ? 'Đang tạo tài khoản...' : isBookingGate ? 'Đăng ký & Tiếp tục đặt tour' : 'Đăng ký tài khoản'}
            </button>
          </div>
        </form>

        <div className="text-xs text-[#475569]">© 2026 VietTrip • Bảo mật thông tin khách hàng</div>
      </div>
    </div>
  );
}
