export async function apiFetch(path, options = {}) {
  const token = localStorage.getItem('viettrip_token');
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(path, { ...options, headers });
  const text = await res.text();
  let data = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = text;
    }
  }

  if (!res.ok) {
    const msg = (data && data.error) || (data && data.message) || `Lỗi máy chủ (${res.status})`;
    throw new Error(msg);
  }
  return data;
}
