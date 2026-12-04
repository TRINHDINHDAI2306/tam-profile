import styles from './FilterChips.module.css';

type Props = {
  options: string[];
  value: string;
  onChange: (value: string) => void;
  /** Mô tả cho trình đọc màn hình, ví dụ 'Lọc video theo mục'. */
  label: string;
  /** Số mục trong từng nhóm (tuỳ chọn) – hiện nhỏ cạnh tên nhóm. */
  counts?: Record<string, number>;
  /** Căn hàng nút trên màn hình rộng: giữa (mặc định) hoặc trái – theo tiêu đề phía trên. */
  align?: 'center' | 'start';
  className?: string;
};

/** Hàng nút lọc theo mục – điện thoại vuốt ngang, máy tính căn giữa và xuống dòng. */
export function FilterChips({ options, value, onChange, label, counts, align = 'center', className = '' }: Props) {
  return (
    <div
      className={`${styles.chips} ${align === 'start' ? styles.start : ''} ${className}`}
      role="tablist"
      aria-label={label}
    >
      {options.map((o) => (
        <button
          key={o}
          type="button"
          role="tab"
          aria-selected={value === o}
          className={`${styles.chip} ${value === o ? styles.active : ''}`}
          onClick={(e) => {
            // Điện thoại: kéo nút vừa chọn vào giữa hàng nếu đang khuất mép
            e.currentTarget.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
            onChange(o);
          }}
        >
          {o}
          {counts?.[o] !== undefined && <span className={styles.count}>{counts[o]}</span>}
        </button>
      ))}
    </div>
  );
}
