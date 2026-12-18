import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Compass, Eye, EyeOff, Info, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import SceneArtwork from '../../components/common/SceneArtwork';

export default function LoginPage() {
  const { login, showToast, rememberedAccounts, lastEmail, removeRememberedAccount } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const fromPath = location.state?.from;
  const isBookingGate = location.state?.reason === 'booking';

  const [email, setEmail] = useState(lastEmail || '');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [showPass, setShowPass] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await login(email, password, remember);
      if (fromPath) {
        navigate(fromPath, { replace: true });
      } else if (res?.user?.role === 'Quản trị viên') {
        navigate('/admin', { replace: true });
      } else {
        navigate('/', { replace: true });
      }
    } catch (err) {
      showToast(err.message || 'Đăng nhập thất bại', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-white">
      <div className="relative hidden lg:flex flex-col justify-between p-10 text-white bg-[#0F172A] overflow-hidden">
        <div className="absolute inset-0 opacity-60">
          <SceneArtwork scene="halong" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/50 to-slate-900/70" />
        <Link to="/" className="relative flex items-center gap-2.5">
          <span className="w-9 h-9 rounded-xl bg-[#0284C7] text-white flex items-center justify-center">
            <Compass className="w-5 h-5" />
          </span>
          <span className="text-xl font-bold">VietTrip</span>
        </Link>
        <div className="relative space-y-5 max-w-md">
          <span className="px-3 py-1 rounded-full bg-white/15 text-xs font-semibold">Du lịch nội địa Việt Nam</span>
          <h2 className="text-3xl font-bold leading-snug">Tiếp tục hành trình khám phá ba miền</h2>
          <div className="grid grid-cols-3 gap-4 pt-2">
            <div><div className="text-xl font-bold">140+</div><div className="text-xs text-slate-300">Tour chọn lọc</div></div>
            <div><div className="text-xl font-bold">24/7</div><div className="text-xs text-slate-300">Hỗ trợ 1900 6868</div></div>
            <div><div className="text-xl font-bold">4.9★</div><div className="text-xs text-slate-300">Đánh giá thực tế</div></div>
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between p-6 sm:p-12 max-w-xl w-full mx-auto">
        <div className="flex items-center justify-between text-xs">
          <Link to="/" className="font-semibold text-[#0284C7] hover:underline">← Về trang chủ</Link>
          <span className="text-[#475569]">
            Chưa có tài khoản?{' '}
            <Link to="/register" state={location.state} className="font-bold text-[#0284C7] hover:underline">
              Đăng ký ngay
            </Link>
          </span>
        </div>

        <form onSubmit={handleSubmit} className="my-auto py-8 space-y-5">
          {isBookingGate && (
            <div className="p-3.5 rounded-xl bg-[#E0F2FE] border border-[#BAE6FD] text-xs text-[#0369A1] flex items-start gap-2.5">
              <Info className="w-4 h-4 mt-0.5 shrink-0" />
              <span>
                Vui lòng <strong>đăng nhập</strong> hoặc <strong>đăng ký tài khoản</strong> để tiếp tục đặt lịch tour và nhận phiếu xác nhận QR.
              </span>
            </div>
          )}

          <div>
            <span className="px-2.5 py-1 rounded-full bg-[#E0F2FE] text-[#0369A1] text-xs font-semibold">
              Tài khoản thành viên
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#0F172A] mt-3">Chào mừng trở lại</h1>
          </div>

          {rememberedAccounts.length > 0 && (
            <div className="space-y-2">
              <div className="text-xs font-semibold text-[#475569]">Tài khoản đã đăng nhập / đăng ký trước đó:</div>
              <div className="flex flex-wrap gap-2">
                {rememberedAccounts.map((acc) => (
                  <div
                    key={acc.email}
                    className={`inline-flex items-center gap-2 pl-2 pr-1.5 py-1.5 rounded-xl border text-xs transition ${
                      email.toLowerCase() === acc.email.toLowerCase()
                        ? 'border-[#0284C7] bg-[#E0F2FE]/60 text-[#0369A1]'
                        : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setEmail(acc.email)}
                      className="inline-flex items-center gap-2 text-left cursor-pointer"
                    >
                      <span className="w-6 h-6 rounded-full bg-[#0284C7] text-white text-[10px] font-bold flex items-center justify-center">
                        {acc.initials}
                      </span>
                      <span>
                        <strong className="block leading-tight">{acc.name}</strong>
                        <span className="text-[11px] text-[#475569]">{acc.email}</span>
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => removeRememberedAccount(acc.email)}
                      title="Quên tài khoản này"
                      className="p-1 rounded-lg hover:bg-slate-200 text-slate-400 hover:text-slate-700 cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-[#475569] space-y-1.5">
            <div className="font-semibold text-[#0F172A]">Tài khoản dùng thử (bấm để điền nhanh):</div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setEmail('tandu@gmail.com');
                  setPassword('123456');
                }}
                className="px-2.5 py-1 rounded-lg bg-white border border-[#CBD5E1] hover:border-[#0284C7] text-[#0369A1] font-semibold cursor-pointer"
              >
                Khách: tandu@gmail.com / 123456
              </button>
              <button
                type="button"
                onClick={() => {
                  setEmail('tandu@viettrip.vn');
                  setPassword('admin123');
                }}
                className="px-2.5 py-1 rounded-lg bg-white border border-[#CBD5E1] hover:border-[#0284C7] text-[#0F172A] font-semibold cursor-pointer"
              >
                Admin: tandu@viettrip.vn / admin123
              </button>
            </div>
          </div>

          <div className="space-y-3.5">
            <div>
              <label className="block text-xs font-semibold text-[#475569] mb-1">Email</label>
              <input
                type="email"
                className="vt-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nhapemail@gmail.com"
                required
              />
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <label className="text-xs font-semibold text-[#475569]">Mật khẩu</label>
                <button
                  type="button"
                  onClick={() => showToast('Đã gửi hướng dẫn khôi phục mật khẩu tới email.', 'info')}
                  className="text-xs font-semibold text-[#0284C7] cursor-pointer"
                >
                  Quên mật khẩu?
                </button>
              </div>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  className="vt-input pr-10"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Nhập mật khẩu"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#475569]"
                  aria-label="Hiện mật khẩu"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <label className="flex items-center gap-2 text-xs text-[#475569] cursor-pointer">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="accent-[#0284C7]"
              />
              <span>Ghi nhớ tài khoản đã đăng nhập trên thiết bị này</span>
            </label>

            <button type="submit" disabled={submitting} className="vt-btn-blue w-full py-2.5 text-sm disabled:opacity-60">
              {submitting ? 'Đang đăng nhập...' : isBookingGate ? 'Đăng nhập & Tiếp tục đặt tour' : 'Đăng nhập'}
            </button>
          </div>
        </form>

        <div className="text-xs text-[#475569]">© 2026 VietTrip • Bảo mật thông tin khách hàng</div>
      </div>
    </div>
  );
}
