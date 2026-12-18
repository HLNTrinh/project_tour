import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import CustomerLayout from '../../components/layout/CustomerLayout';
import TourCard from '../../components/common/TourCard';

export default function FavoritesPage() {
  const { tours, favorites } = useApp();
  const favTours = tours.filter((t) => favorites.includes(t.id));

  return (
    <CustomerLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="text-xs text-[#475569]">
          <Link to="/" className="hover:text-[#0284C7]">Trang chủ</Link> /{' '}
          <span className="font-semibold text-[#0F172A]">Tour yêu thích</span>
        </div>

        <div className="flex items-center gap-3">
          <h1 className="text-3xl font-bold text-[#0F172A]">Tour yêu thích của tôi</h1>
          <span className="px-3 py-1 rounded-full bg-[#E0F2FE] text-[#0369A1] text-xs font-bold">
            {favTours.length} tour đã lưu
          </span>
        </div>

        {favTours.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favTours.map((tour) => (
              <TourCard key={tour.id} tour={tour} showPolicy showBookNow />
            ))}
          </div>
        ) : (
          <div className="vt-card p-10 text-center space-y-3">
            <p className="text-base font-bold text-[#0F172A]">Bạn chưa lưu tour yêu thích nào</p>
            <Link to="/tours" className="vt-btn-blue inline-block px-4 py-2 text-xs">
              Khám phá tour ngay
            </Link>
          </div>
        )}
      </div>
    </CustomerLayout>
  );
}
