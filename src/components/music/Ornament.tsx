import styles from './Ornament.module.css';

/** Nhành hoa nét mảnh (vàng champagne) – trang trí phía trên tiêu đề. */
export function Ornament({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 40" className={`${styles.ornament} ${className}`} aria-hidden="true" focusable="false">
      <path className={styles.line} d="M4 24h38M78 24h38" />
      <path
        className={styles.stroke}
        d="M60 36c0-8 0-14-1-20M59 16c-5-2-8-7-7-13 5 1 8 6 7 13Zm0 0c4-3 9-3 12 0-3 4-8 4-12 0ZM59.5 26c-4-3-9-3-12 0 3 3 8 3 12 0Z"
      />
      <circle className={styles.dot} cx="46" cy="24" r="1.6" />
      <circle className={styles.dot} cx="74" cy="24" r="1.6" />
    </svg>
  );
}
