import { useEffect, useState } from 'react';

/** useState có lưu vào localStorage (giữ bài đã thả tim, bản nháp phiếu khi khách tải lại trang). */
export function useStoredState<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? { ...initial, ...JSON.parse(raw) } : initial;
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // chế độ ẩn danh / hết dung lượng – bỏ qua
    }
  }, [key, value]);

  return [value, setValue] as const;
}
