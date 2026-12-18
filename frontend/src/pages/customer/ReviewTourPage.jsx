import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import CustomerLayout from '../../components/layout/CustomerLayout';
import SceneArtwork from '../../components/common/SceneArtwork';

const LABELS = {
  5: '5 / 5 sao – Rất hài lòng',
  4: '4 / 5 sao – Hài lòng',
  3: '3 / 5 sao – Bình thường',
  2: '2 / 5 sao – Chưa tốt',
  1: '1 / 5 sao – Không hài lòng',
};

export default function ReviewTourPage() {
  const { bookingCode } = useParams();
  const navigate = useNavigate();
  const { bookings, tours, addReview } = useApp();

  const b = bookings.find((x) => x.code === (bookingCode || 'VT261005')) || bookings[bookings.length - 1];
  const tour = tours.find((t) => t.id === b.tourId) || tours[3];

  const [rating, setRating] = useState(5);
  const [content, setContent] = useState(
    'Hành trình du lịch rất chỉnh chu, nhân viên VietTrip xác nhận lịch nhanh và hướng dẫn viên nhiệt tình suốt chuyến đi.'
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    addReview({ tourId: tour.id, tourTitle: tour.title, stars: rating, content });
    navigate('/my-bookings');
  };

  return (
    <CustomerLayout>
      <div className="max-w-2xl mx-auto px-4 py-10 space-y-5">
        <div className="text-xs text-[#475569]">
          <Link to="/my-bookings" className="hover:text-[#0284C7]">Đơn đặt tour của tôi</Link> /{' '}
          <span className="font-semibold text-[#0F172A]">Viết đánh giá</span>
        </div>

        <form onSubmit={handleSubmit} className="vt-card p-6 sm:p-8 space-y-5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DCFCE7] text-[#166534] text-xs font-bold">
            <CheckCircle2 className="w-3.5 h-3.5" /> Đơn đã hoàn thành #{b.code}
          </span>

          <div>
            <h1 className="text-2xl font-bold text-[#0F172A]">Đánh giá trải nghiệm chuyến đi</h1>
            <p className="text-xs text-[#475569] mt-1">
              Chỉ những đơn đặt tour đã hoàn thành mới có thể gửi đánh giá.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center gap-3">
            <div className="w-16 h-12 rounded-lg overflow-hidden shrink-0">
              <SceneArtwork scene={tour.scene} />
            </div>
            <div>
              <div className="font-bold text-sm text-[#0F172A]">{tour.shortTitle}</div>
              <div className="text-xs text-[#475569]">{b.departure} • {tour.duration}</div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-[#0F172A]">Đánh giá tổng quan</label>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setRating(s)}
                  className={`text-2xl transition cursor-pointer ${s <= rating ? 'text-[#F59E0B]' : 'text-slate-300'}`}
                >
                  ★
                </button>
              ))}
              <span className="text-xs font-semibold text-[#0284C7] ml-2">{LABELS[rating]}</span>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-[#0F172A]">Nhận xét chi tiết</label>
            <textarea
              rows="4"
              className="vt-input"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="vt-btn-orange w-full py-3 text-sm">
            Gửi đánh giá
          </button>
        </form>
      </div>
    </CustomerLayout>
  );
}
