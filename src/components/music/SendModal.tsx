import { useEffect, useRef } from 'react';
import { useScrollLock } from '@/hooks/useScrollLock';
import { vn } from '@/lib/typography';
import styles from './SendModal.module.css';

interface Props {
  text: string | null;
  copied: boolean;
  zaloUrl: string;
  onClose: () => void;
  onCopy: () => void;
}

/** Xác nhận đã sao chép phiếu nhạc + nút mở Zalo để khách dán và gửi. */
export function SendModal({ text, copied, zaloUrl, onClose, onCopy }: Props) {
  const open = text !== null;
  const cardRef = useRef<HTMLDivElement>(null);
  useScrollLock(open);

  useEffect(() => {
    if (!open) return;
    cardRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div
        ref={cardRef}
        tabIndex={-1}
        className={styles.card}
        role="dialog"
        aria-modal="true"
        aria-labelledby="send-title"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 id="send-title" className={styles.title}>
          {copied ? vn('Đã sao chép phiếu nhạc') : vn('Phiếu nhạc của bạn')}
        </h3>
        <p className={styles.text}>
          {copied
            ? vn('Bấm Mở Zalo, rồi giữ ô nhập tin › Dán vào khung chat với MC Anh Tâm và gửi nhé!')
            : vn('Trình duyệt chưa cho sao chép tự động. Bấm Sao chép lại, hoặc giữ vào khung bên dưới để chọn và sao chép.')}
        </p>
        <pre className={styles.preview}>{text}</pre>
        <div className={styles.actions}>
          <button type="button" className={styles.ghost} onClick={onClose}>
            Đóng
          </button>
          {!copied && (
            <button type="button" className={styles.ghost} onClick={onCopy}>
              {vn('Sao chép lại')}
            </button>
          )}
          <a className={styles.primary} href={zaloUrl} target="_blank" rel="noopener noreferrer">
            {vn('Mở Zalo')} →
          </a>
        </div>
      </div>
    </div>
  );
}
