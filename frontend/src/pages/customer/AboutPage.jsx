import React from 'react';
import { Link } from 'react-router-dom';
import CustomerLayout from '../../components/layout/CustomerLayout';
import SceneArtwork from '../../components/common/SceneArtwork';

export default function AboutPage() {
  return (
    <CustomerLayout>
      <section className="relative bg-[#0F172A] text-white py-16 overflow-hidden">
        <div className="absolute inset-0 opacity-45">
          <SceneArtwork scene="hue" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 text-center space-y-3">
          <span className="px-3 py-1 rounded-full bg-white/15 text-xs font-semibold">Câu chuyện thương hiệu</span>
          <h1 className="text-3xl sm:text-4xl font-bold">Về VietTrip</h1>
          <p className="text-slate-200 text-sm sm:text-base">
            Nền tảng đặt tour du lịch nội địa minh bạch, kết nối du khách Việt với những hành trình bản địa đáng tin cậy trên khắp ba miền.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'Sứ mệnh',
              desc: 'Đơn giản hóa quy trình tìm kiếm, đặt cọc và xác nhận tour du lịch nội địa, giúp mọi gia đình và nhóm bạn an tâm trước mỗi chuyến đi.',
            },
            {
              title: 'Tầm nhìn',
              desc: 'Trở thành nền tảng đặt tour nội địa được tin chọn hàng đầu tại Việt Nam với mạng lưới đối tác địa phương chuẩn mực.',
            },
            {
              title: 'Giá trị cốt lõi',
              desc: 'Minh bạch chi phí đặt cọc • Xác nhận lịch trình thực tế • Đồng hành tận tâm 24/7 cùng chứng từ QR điện tử.',
            },
          ].map((c) => (
            <div key={c.title} className="vt-card p-6 space-y-2.5">
              <h2 className="text-lg font-bold text-[#0369A1]">{c.title}</h2>
              <p className="text-sm text-[#475569] leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>

        <div className="vt-card p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4 bg-[#E0F2FE]/35 border-[#BAE6FD]">
          <div>
            <h3 className="text-lg font-bold text-[#0F172A]">Quy trình đặt tour minh bạch tại VietTrip</h3>
            <p className="text-sm text-[#475569] mt-1">
              Chọn tour → Đặt cọc 30% hoặc thanh toán 100% → Nhận phiếu QR điện tử → Điều hành viên xác nhận trực tiếp với đối tác.
            </p>
          </div>
          <Link to="/tours" className="vt-btn-orange px-5 py-2.5 text-sm">
            Khám phá tour ngay
          </Link>
        </div>
      </div>
    </CustomerLayout>
  );
}
