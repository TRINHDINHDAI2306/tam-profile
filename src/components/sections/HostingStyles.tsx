import { profile } from '@/data/profile';
import { Section } from '@/components/common/Section';
import { Reveal } from '@/components/common/Reveal';
import styles from './HostingStyles.module.css';

/** Trang 6 – Phong cách dẫn chương trình: chỉ tên phong cách, dạng nhãn – mỗi nhãn một sắc hồng / vàng. */
export function HostingStyles() {
  const { heading, intro, items } = profile.styles;

  return (
    <Section id="style" alt eyebrow="Phong cách dẫn chương trình" title={heading} subtitle={intro}>
      <Reveal>
        <ul className={styles.list}>
          {items.map((s, i) => (
            <li key={s.title} className={`${styles.tag} ${styles[`tone${(i % 5) + 1}`]}`}>
              <svg className={styles.spark} viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2c.6 4.6 2.4 7.4 10 10-7.6 2.6-9.4 5.4-10 10-.6-4.6-2.4-7.4-10-10 7.6-2.6 9.4-5.4 10-10Z" />
              </svg>
              {s.title}
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
