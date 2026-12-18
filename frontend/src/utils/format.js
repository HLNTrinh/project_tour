export function formatVnd(amount) {
  return Number(amount || 0).toLocaleString('vi-VN') + '₫';
}

export function calcTotals(tour, adults = 2, children = 0, paymentMode = 'deposit30') {
  if (!tour) {
    return { total: 0, payNow: 0, remaining: 0, depositPercent: 30 };
  }
  const safeAdults = Math.max(1, Number(adults) || 1);
  const safeChildren = Math.max(0, Number(children) || 0);
  const total = safeAdults * tour.priceAdult + safeChildren * tour.priceChild;

  if (paymentMode === 'full100' || tour.policy === 'full100') {
    return { total, payNow: total, remaining: 0, depositPercent: 100 };
  }

  const pct = paymentMode === 'deposit50' ? 50 : tour.depositPercent || 30;
  const payNow = Math.round((total * pct) / 100);
  return { total, payNow, remaining: total - payNow, depositPercent: pct };
}
