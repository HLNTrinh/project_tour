import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_TOURS,
  INITIAL_DESTINATIONS,
  INITIAL_CATEGORIES,
  INITIAL_BOOKINGS,
  INITIAL_TRANSACTIONS,
  INITIAL_USERS,
  INITIAL_REVIEWS,
  INITIAL_AUDIT_LOGS,
} from '../data/mockData';
import { calcTotals } from '../utils/format';
import { apiFetch } from '../services/api';

const AppContext = createContext(null);

const KEY_TOKEN = 'viettrip_token';
const KEY_USER = 'viettrip_user';
const KEY_REMEMBERED = 'viettrip_remembered_accounts';
const KEY_LAST_EMAIL = 'viettrip_last_email';
const KEY_DRAFT = 'viettrip_draft_booking';
const KEY_GUEST_FAVS = 'viettrip_guest_favorites';

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function makeInitials(name = '') {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return (parts[parts.length - 2][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  return (name || 'VT').slice(0, 2).toUpperCase();
}

const DEFAULT_DRAFT = {
  tourId: 'VT-HL05',
  departure: '18/12/2026',
  adults: 2,
  children: 0,
  fullName: '',
  phone: '',
  email: '',
  address: '',
  note: '',
  paymentMode: 'deposit30',
  method: 'Chuyển khoản VietQR',
};

export function AppProvider({ children }) {
  const initialToken = localStorage.getItem(KEY_TOKEN);
  const initialUser = readJson(KEY_USER, null);

  const [loggedIn, setLoggedIn] = useState(Boolean(initialToken && initialUser));
  const [userProfile, setUserProfile] = useState(initialUser);
  const [rememberedAccounts, setRememberedAccounts] = useState(() => readJson(KEY_REMEMBERED, []));
  const [lastEmail, setLastEmail] = useState(() => localStorage.getItem(KEY_LAST_EMAIL) || '');

  const [adminProfile, setAdminProfile] = useState({
    name: 'Tấn Dư',
    email: 'tandu@viettrip.vn',
    phone: '0909 118 899',
    role: 'Quản trị viên hệ thống',
  });

  const [tours, setTours] = useState(INITIAL_TOURS);
  const [destinations, setDestinations] = useState(INITIAL_DESTINATIONS);
  const [categories, setCategories] = useState(INITIAL_CATEGORIES);
  const [bookings, setBookings] = useState(INITIAL_BOOKINGS);
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);
  const [users, setUsers] = useState(INITIAL_USERS);
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);
  const [auditLogs, setAuditLogs] = useState(INITIAL_AUDIT_LOGS);
  const [favorites, setFavorites] = useState(() => {
    if (initialUser && Array.isArray(initialUser.favorites)) return initialUser.favorites;
    return readJson(KEY_GUEST_FAVS, ['VT-HL05', 'VT-DN04', 'VT-PQ08']);
  });
  const [toasts, setToasts] = useState([]);

  const [draftBooking, setDraftBookingState] = useState(() => {
    const saved = readJson(KEY_DRAFT, DEFAULT_DRAFT);
    return {
      ...DEFAULT_DRAFT,
      ...saved,
      fullName: saved.fullName || initialUser?.name || '',
      phone: saved.phone || initialUser?.phone || '',
      email: saved.email || initialUser?.email || '',
      address: saved.address || initialUser?.address || '',
    };
  });

  const setDraftBooking = (updater) => {
    setDraftBookingState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      try {
        localStorage.setItem(KEY_DRAFT, JSON.stringify(next));
      } catch {
        // Ignore storage error
      }
      return next;
    });
  };

  const showToast = (message, tone = 'info') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  };

  const rememberAccount = (user) => {
    if (!user?.email) return;
    const entry = {
      email: user.email,
      name: user.name || user.email,
      initials: user.initials || makeInitials(user.name || user.email),
      role: user.role || 'Khách hàng',
    };
    localStorage.setItem(KEY_LAST_EMAIL, user.email);
    setLastEmail(user.email);
    setRememberedAccounts((prev) => {
      const next = [entry, ...prev.filter((a) => a.email.toLowerCase() !== entry.email.toLowerCase())].slice(0, 5);
      localStorage.setItem(KEY_REMEMBERED, JSON.stringify(next));
      return next;
    });
  };

  const removeRememberedAccount = (email) => {
    setRememberedAccounts((prev) => {
      const next = prev.filter((a) => a.email.toLowerCase() !== email.toLowerCase());
      localStorage.setItem(KEY_REMEMBERED, JSON.stringify(next));
      return next;
    });
    if (lastEmail.toLowerCase() === email.toLowerCase()) {
      localStorage.removeItem(KEY_LAST_EMAIL);
      setLastEmail('');
    }
  };

  const applyAuthenticatedUser = (user, token, remember = true) => {
    if (token) localStorage.setItem(KEY_TOKEN, token);
    if (user) {
      localStorage.setItem(KEY_USER, JSON.stringify(user));
      setUserProfile(user);
      setLoggedIn(true);
      if (Array.isArray(user.favorites)) setFavorites(user.favorites);
      setDraftBooking((prev) => ({
        ...prev,
        fullName: user.name || prev.fullName,
        phone: user.phone || prev.phone,
        email: user.email || prev.email,
        address: user.address || prev.address,
      }));
      if (remember) rememberAccount(user);
    }
  };

  useEffect(() => {
    let active = true;
    async function loadInitial() {
      try {
        const [tList, dList, cList, bList, pList, uList, rList] = await Promise.all([
          apiFetch('/api/tours'),
          apiFetch('/api/destinations'),
          apiFetch('/api/categories'),
          apiFetch('/api/bookings'),
          apiFetch('/api/payments'),
          apiFetch('/api/users'),
          apiFetch('/api/reviews'),
        ]);
        if (!active) return;
        if (Array.isArray(tList) && tList.length) setTours(tList);
        if (Array.isArray(dList) && dList.length) setDestinations(dList);
        if (Array.isArray(cList) && cList.length) setCategories(cList);
        if (Array.isArray(bList)) setBookings(bList);
        if (Array.isArray(pList)) setTransactions(pList);
        if (Array.isArray(uList) && uList.length) setUsers(uList);
        if (Array.isArray(rList)) setReviews(rList);
      } catch {
        // Fallback silently to initial mock data when backend is offline
      }

      const token = localStorage.getItem(KEY_TOKEN);
      if (token) {
        try {
          const me = await apiFetch('/api/auth/me');
          if (!active) return;
          if (me?.email) {
            applyAuthenticatedUser(me, null, true);
          }
        } catch {
          if (!active) return;
          localStorage.removeItem(KEY_TOKEN);
          localStorage.removeItem(KEY_USER);
          setUserProfile(null);
          setLoggedIn(false);
        }
      }
    }
    loadInitial();
    return () => {
      active = false;
    };
  }, []);

  const login = async (email, password, remember = true) => {
    const res = await apiFetch('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    if (res?.user) {
      applyAuthenticatedUser(res.user, res.token, remember);
    }
    showToast(`Đăng nhập thành công (${res?.user?.name || email})!`, 'success');
    return res;
  };

  const register = async ({ name, email, phone, password }) => {
    const res = await apiFetch('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, phone, password }),
    });
    if (res?.user) {
      applyAuthenticatedUser(res.user, res.token, true);
      setUsers((prev) => [res.user, ...prev.filter((u) => u.email !== res.user.email)]);
    }
    showToast('Tạo tài khoản VietTrip thành công!', 'success');
    return res;
  };

  const logout = () => {
    localStorage.removeItem(KEY_TOKEN);
    localStorage.removeItem(KEY_USER);
    setLoggedIn(false);
    setUserProfile(null);
    setDraftBooking((prev) => ({
      ...prev,
      fullName: '',
      phone: '',
      email: '',
      address: '',
    }));
    showToast('Đã đăng xuất tài khoản', 'info');
  };

  const saveProfile = async (nextProfile) => {
    setUserProfile(nextProfile);
    localStorage.setItem(KEY_USER, JSON.stringify(nextProfile));
    rememberAccount(nextProfile);
    try {
      if (nextProfile?.id) {
        const updated = await apiFetch(`/api/users/${nextProfile.id}`, {
          method: 'PUT',
          body: JSON.stringify(nextProfile),
        });
        if (updated) {
          setUserProfile(updated);
          localStorage.setItem(KEY_USER, JSON.stringify(updated));
        }
      }
    } catch {
      // Keep local update if offline
    }
    showToast('Đã cập nhật thông tin hồ sơ!', 'success');
  };

  const toggleFavorite = async (tourId) => {
    const exists = favorites.includes(tourId);
    const nextFavs = exists ? favorites.filter((id) => id !== tourId) : [...favorites, tourId];
    setFavorites(nextFavs);
    if (!loggedIn) {
      localStorage.setItem(KEY_GUEST_FAVS, JSON.stringify(nextFavs));
    }
    showToast(exists ? 'Đã bỏ khỏi danh sách yêu thích' : 'Đã lưu vào Tour yêu thích!', exists ? 'info' : 'success');
    try {
      if (loggedIn && userProfile?.id) {
        const updated = await apiFetch(`/api/users/${userProfile.id}`, {
          method: 'PUT',
          body: JSON.stringify({ favorites: nextFavs }),
        });
        if (updated) localStorage.setItem(KEY_USER, JSON.stringify(updated));
      }
    } catch {
      // Ignore offline error
    }
  };

  const createOrConfirmBooking = async ({ bookingCode, methodLabel }) => {
    if (bookingCode) {
      try {
        const updated = await apiFetch(`/api/bookings/${bookingCode}/pay-remaining`, {
          method: 'POST',
          body: JSON.stringify({ method: methodLabel || 'Chuyển khoản VietQR' }),
        });
        if (updated) {
          setBookings((prev) => prev.map((b) => (b.code === bookingCode ? updated : b)));
          const pList = await apiFetch('/api/payments');
          if (Array.isArray(pList)) setTransactions(pList);
          showToast(`Thanh toán thành công cho đơn ${bookingCode}!`, 'success');
          return updated.code;
        }
      } catch {
        // Fallback local update below
      }
    }

    const tour = tours.find((t) => t.id === draftBooking.tourId) || tours[0];
    const calc = calcTotals(tour, draftBooking.adults, draftBooking.children, draftBooking.paymentMode);
    const isFull = calc.remaining === 0;
    const guestsLabel =
      draftBooking.children > 0
        ? `${draftBooking.adults} người lớn, ${draftBooking.children} trẻ em`
        : `${draftBooking.adults} người lớn`;

    const payload = {
      tourId: tour.id,
      tourName: tour.title,
      shortTour: tour.shortTitle,
      customer: draftBooking.fullName || userProfile?.name || 'Khách hàng VietTrip',
      phone: draftBooking.phone || userProfile?.phone || '',
      email: draftBooking.email || userProfile?.email || '',
      departure: draftBooking.departure || tour.departure,
      endDate: tour.endDate,
      guestsLabel,
      adults: draftBooking.adults,
      children: draftBooking.children,
      total: calc.total,
      paid: calc.payNow,
      remaining: calc.remaining,
      dueDate: isFull ? '—' : '13/12/2026',
      paymentPolicy: isFull ? 'Thanh toán 100%' : `Đặt cọc ${calc.depositPercent}%`,
      paymentStatus: isFull ? 'Đã thanh toán đủ' : `Đã cọc ${calc.depositPercent}%`,
      status: 'Chờ xác nhận',
      method: methodLabel || draftBooking.method,
      partnerContact: 'Đang liên hệ đối tác điều hành tour',
      partnerResult: 'Chờ kiểm tra tình trạng chỗ',
      partnerNote: draftBooking.note || 'Khách mới tạo yêu cầu đặt tour.',
      checkedIn: false,
    };

    try {
      const saved = await apiFetch('/api/bookings', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      setBookings((prev) => [saved, ...prev]);
      const pList = await apiFetch('/api/payments');
      if (Array.isArray(pList)) setTransactions(pList);
      showToast(`Thanh toán thành công! Đã lưu đơn ${saved.code}`, 'success');
      return saved.code;
    } catch {
      const fallbackCode = 'BK-2026-' + Math.floor(850 + Math.random() * 140);
      const txnId = 'TXN-' + Math.floor(10000000 + Math.random() * 89999999);
      const localBooking = { ...payload, code: fallbackCode, id: fallbackCode, txnId, createdAt: '18/12/2026 – 14:25' };
      setBookings((prev) => [localBooking, ...prev]);
      showToast(`Thanh toán thành công! Mã đơn ${fallbackCode}`, 'success');
      return fallbackCode;
    }
  };

  const updateBookingStatus = async (code, updates) => {
    setBookings((prev) => prev.map((b) => (b.code === code ? { ...b, ...updates } : b)));
    try {
      const saved = await apiFetch(`/api/bookings/${code}`, {
        method: 'PATCH',
        body: JSON.stringify(updates),
      });
      if (saved) setBookings((prev) => prev.map((b) => (b.code === code ? saved : b)));
    } catch {
      // Keep optimistic state
    }
    if (updates.status) {
      setAuditLogs((prev) => [
        { id: 'L-' + Date.now(), action: `Cập nhật đơn ${code} sang trạng thái "${updates.status}"`, time: 'Vừa xong' },
        ...prev,
      ]);
      showToast(`Đơn ${code} đã chuyển sang: ${updates.status}`, updates.status === 'Đã hủy' ? 'warning' : 'success');
    } else {
      showToast(`Đã lưu thông tin điều phối đơn ${code}`, 'success');
    }
  };

  const saveTour = async (tourObj, isEdit) => {
    try {
      const saved = await apiFetch(isEdit ? `/api/tours/${tourObj.id}` : '/api/tours', {
        method: isEdit ? 'PUT' : 'POST',
        body: JSON.stringify(tourObj),
      });
      setTours((prev) => (isEdit ? prev.map((t) => (t.id === saved.id ? saved : t)) : [saved, ...prev]));
    } catch {
      setTours((prev) => (isEdit ? prev.map((t) => (t.id === tourObj.id ? { ...t, ...tourObj } : t)) : [tourObj, ...prev]));
    }
    showToast(isEdit ? `Đã cập nhật tour ${tourObj.id}` : `Đã thêm tour mới ${tourObj.id}`, 'success');
  };

  const deleteTour = async (tourId) => {
    setTours((prev) => prev.filter((t) => t.id !== tourId));
    try {
      await apiFetch(`/api/tours/${tourId}`, { method: 'DELETE' });
    } catch {
      // Ignore offline error
    }
    showToast(`Đã xóa tour ${tourId}`, 'warning');
  };

  const toggleUserStatus = async (userId) => {
    try {
      const updated = await apiFetch(`/api/users/${userId}/status`, { method: 'PATCH' });
      if (updated) {
        setUsers((prev) => prev.map((u) => (u.id === userId ? updated : u)));
        showToast(`${updated.name}: ${updated.status}`, updated.status === 'Đã khóa' ? 'warning' : 'success');
        return;
      }
    } catch {
      // Fallback
    }
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id !== userId) return u;
        const nextStatus = u.status === 'Hoạt động' ? 'Đã khóa' : 'Hoạt động';
        showToast(`${u.name}: ${nextStatus}`, nextStatus === 'Đã khóa' ? 'warning' : 'success');
        return { ...u, status: nextStatus };
      })
    );
  };

  const toggleReviewVisibility = async (reviewId) => {
    try {
      const updated = await apiFetch(`/api/reviews/${reviewId}/visibility`, { method: 'PATCH' });
      if (updated) {
        setReviews((prev) => prev.map((r) => (r.id === reviewId ? updated : r)));
        showToast(updated.visible ? 'Đã hiển thị đánh giá trên trang tour' : 'Đã ẩn đánh giá', 'info');
        return;
      }
    } catch {
      // Fallback
    }
    setReviews((prev) => prev.map((r) => (r.id === reviewId ? { ...r, visible: !r.visible } : r)));
  };

  const addReview = async ({ tourId, tourTitle, stars, content }) => {
    const payload = {
      customer: userProfile?.name || 'Khách hàng VietTrip',
      tourId,
      tour: tourTitle,
      stars,
      content,
    };
    try {
      const saved = await apiFetch('/api/reviews', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      setReviews((prev) => [saved, ...prev]);
    } catch {
      setReviews((prev) => [{ id: 'R-' + Date.now(), ...payload, date: '18/12/2026', visible: true }, ...prev]);
    }
    showToast('Cảm ơn bạn! Đánh giá đã được gửi thành công.', 'success');
  };

  const saveDestination = async (dest) => {
    const exists = destinations.some((d) => d.id === dest.id);
    try {
      const saved = await apiFetch(exists ? `/api/destinations/${dest.id}` : '/api/destinations', {
        method: exists ? 'PUT' : 'POST',
        body: JSON.stringify(dest),
      });
      setDestinations((prev) => (exists ? prev.map((d) => (d.id === saved.id ? saved : d)) : [saved, ...prev]));
    } catch {
      setDestinations((prev) => (exists ? prev.map((d) => (d.id === dest.id ? dest : d)) : [dest, ...prev]));
    }
    showToast(`Đã lưu điểm đến ${dest.name}`, 'success');
  };

  const deleteDestination = async (id) => {
    setDestinations((prev) => prev.filter((d) => d.id !== id));
    try {
      await apiFetch(`/api/destinations/${id}`, { method: 'DELETE' });
    } catch {
      // Ignore
    }
    showToast('Đã xóa điểm đến', 'warning');
  };

  const saveCategory = async (cat) => {
    const exists = categories.some((c) => c.id === cat.id);
    const payload = { ...cat, shortLabel: cat.shortLabel || cat.short };
    try {
      const saved = await apiFetch(exists ? `/api/categories/${cat.id}` : '/api/categories', {
        method: exists ? 'PUT' : 'POST',
        body: JSON.stringify(payload),
      });
      setCategories((prev) => (exists ? prev.map((c) => (c.id === saved.id ? saved : c)) : [saved, ...prev]));
    } catch {
      setCategories((prev) => (exists ? prev.map((c) => (c.id === cat.id ? payload : c)) : [payload, ...prev]));
    }
    showToast(`Đã lưu loại hình ${cat.name}`, 'success');
  };

  return (
    <AppContext.Provider
      value={{
        loggedIn,
        setLoggedIn,
        userProfile,
        setUserProfile,
        rememberedAccounts,
        lastEmail,
        removeRememberedAccount,
        adminProfile,
        setAdminProfile,
        tours,
        destinations,
        categories,
        bookings,
        transactions,
        users,
        reviews,
        auditLogs,
        favorites,
        draftBooking,
        setDraftBooking,
        toasts,
        showToast,
        login,
        register,
        logout,
        saveProfile,
        toggleFavorite,
        createOrConfirmBooking,
        updateBookingStatus,
        saveTour,
        deleteTour,
        toggleUserStatus,
        toggleReviewVisibility,
        addReview,
        saveDestination,
        deleteDestination,
        saveCategory,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
