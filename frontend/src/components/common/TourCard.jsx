import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Heart, MapPin } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatVnd } from '../../utils/format';
import SceneArtwork from './SceneArtwork';
import StatusBadge from './StatusBadge';

export default function TourCard({ tour, showPolicy = false, showBookNow = false }) {
  const navigate = useNavigate();
  const { favorites, toggleFavorite } = useApp();
  const isFav = favorites.includes(tour.id);

  return (
    <div className="vt-card vt-card-hover overflow-hidden flex flex-col">
      <div
        className="relative h-44 bg-slate-200 overflow-hidden cursor-pointer"
        onClick={() => navigate(`/tours/${tour.id}`)}
      >
        <SceneArtwork scene={tour.scene} />
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-900/75 text-white text-xs font-semibold backdrop-blur-sm">
          {tour.duration}
        </span>
        <button
          type="button"
          aria-label="Lưu yêu thích"
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(tour.id);
          }}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 flex items-center justify-center shadow-sm hover:scale-105 transition cursor-pointer ${
            isFav ? 'text-[#EF4444]' : 'text-slate-500'
          }`}
        >
          <Heart className="w-4 h-4" fill={isFav ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2 text-xs text-[#475569]">
            <span className="inline-flex items-center gap-1 font-medium text-[#0284C7]">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              {tour.location}
            </span>
            {showPolicy ? (
              <StatusBadge status={tour.policyLabel} />
            ) : (
              <span className="font-mono-vt text-slate-400">{tour.id}</span>
            )}
          </div>

          <h3
            onClick={() => navigate(`/tours/${tour.id}`)}
            className="text-[16px] leading-[23px] font-semibold text-[#0F172A] hover:text-[#0284C7] cursor-pointer line-clamp-2"
          >
            {tour.title}
          </h3>

          <div className="flex items-center justify-between text-xs text-[#475569]">
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 shrink-0" />
              Khởi hành: <strong className="text-[#0F172A]">{tour.departure}</strong>
            </span>
            <span className="inline-flex items-center gap-1 font-semibold text-[#0F172A]">
              <span className="text-[#F59E0B]">★</span> {tour.rating}{' '}
              <span className="font-normal text-[#475569]">({tour.reviews})</span>
            </span>
          </div>
        </div>

        <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between gap-2">
          <div>
            <div className="text-xs text-[#475569]">Giá / khách</div>
            <div className="text-[17px] font-bold text-[#0F172A] tabular-nums">{formatVnd(tour.priceAdult)}</div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => navigate(`/tours/${tour.id}`)}
              className="vt-btn-blue px-3.5 py-2 text-xs whitespace-nowrap"
            >
              Xem chi tiết
            </button>
            {showBookNow && (
              <button
                type="button"
                onClick={() => navigate(`/booking/${tour.id}`)}
                className="vt-btn-orange px-3 py-2 text-xs whitespace-nowrap"
              >
                Đặt tour ngay
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
