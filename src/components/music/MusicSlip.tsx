import { forwardRef, useRef, useState, type FormEvent } from 'react';
import type { MusicForm, SongRequest, TrackEntry } from '@/types/music';
import { emptyRequest } from '@/types/music';
import { vn } from '@/lib/typography';
import { MusicIcon } from './MusicIcon';
import { Ornament } from './Ornament';
import styles from './MusicSlip.module.css';

interface Group {
  id: string;
  title: string;
}

interface Props {
  /** Thứ tự nhóm trên phiếu: nhạc đón khách rồi các nghi thức. */
  groups: Group[];
  chosen: TrackEntry[];
  form: MusicForm;
  onFormChange: (form: MusicForm) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
  onSend: () => void;
  onCopy: () => void;
}

type Errors = Partial<Record<'names' | 'date', string>>;

/** Phiếu gửi danh sách nhạc: bài đã thả tim (theo thứ tự nghi thức) + thông tin tiệc + bài riêng từ YouTube. */
export const MusicSlip = forwardRef<HTMLElement, Props>(function MusicSlip(
  { groups, chosen, form, onFormChange, onRemove, onClear, onSend, onCopy },
  ref,
) {
  const [errors, setErrors] = useState<Errors>({});
  const namesRef = useRef<HTMLInputElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);

  const set = <K extends keyof MusicForm>(key: K, value: MusicForm[K]) => {
    onFormChange({ ...form, [key]: value });
    if (key in errors) setErrors((e) => ({ ...e, [key]: undefined }));
  };
  const setRequest = (i: number, patch: Partial<SongRequest>) =>
    set('requests', form.requests.map((r, j) => (j === i ? { ...r, ...patch } : r)));
  const removeRequest = (i: number) =>
    set('requests', form.requests.length > 1 ? form.requests.filter((_, j) => j !== i) : [emptyRequest()]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next: Errors = {};
    if (!form.names.trim()) next.names = vn('Vui lòng nhập tên cô dâu & chú rể');
    if (!form.date) next.date = vn('Vui lòng chọn ngày tổ chức');
    setErrors(next);
    if (next.names) return namesRef.current?.focus();
    if (next.date) return dateRef.current?.focus();
    onSend();
  };

  const grouped = groups
    .map((g) => ({ ...g, items: chosen.filter((c) => c.groupId === g.id) }))
    .filter((g) => g.items.length);
  const stages = groups.map((g) => g.title);

  return (
    <section ref={ref} className={styles.section} aria-labelledby="slip-heading">
      <div className={styles.head}>
        <Ornament />
        <h2 id="slip-heading" className={styles.heading}>
          {vn('Phiếu gửi danh sách nhạc')}
        </h2>
        <p className={styles.desc}>
          {vn(
            'Những bài bạn đã thả tim được tự xếp theo đúng thứ tự nghi thức. Điền thông tin bên dưới rồi gửi nhanh qua Zalo cho MC Anh Tâm.',
          )}
        </p>
      </div>

      <div className={styles.grid}>
        <div className={styles.chosen}>
          <div className={styles.chosenHead}>
            <h3 className={styles.chosenTitle}>
              {vn('Bài đã chọn')} ({chosen.length})
            </h3>
            {chosen.length > 0 && (
              <button type="button" className={styles.clear} onClick={onClear}>
                {vn('Xoá tất cả')}
              </button>
            )}
          </div>
          {grouped.length ? (
            <div className={styles.groups}>
              {grouped.map((g) => (
                <div key={g.id}>
                  <p className={styles.groupTitle}>{g.title}</p>
                  <ul className={styles.items}>
                    {g.items.map(({ track }) => (
                      <li key={track.id} className={styles.item}>
                        <MusicIcon name="heart" filled className={styles.itemHeart} />
                        <span className={styles.itemTitle}>
                          {track.title}
                          {track.artist && <span className={styles.itemArtist}> – {track.artist}</span>}
                        </span>
                        <button
                          type="button"
                          className={styles.itemRemove}
                          onClick={() => onRemove(track.id)}
                          aria-label={`Bỏ chọn ${track.title}`}
                        >
                          <MusicIcon name="close" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : (
            <div className={styles.empty}>
              <span className={styles.emptyIcon} aria-hidden="true">
                <MusicIcon name="heart" />
              </span>
              <p>{vn('Bạn chưa thả tim bài nào.')}</p>
              <p>{vn('Hãy bấm ♡ Chọn bên cạnh bản nhạc bạn thích khi nghe thử nhé!')}</p>
            </div>
          )}
        </div>

        <form className={styles.form} onSubmit={submit} noValidate>
          <div className={styles.row2}>
            <label className={styles.field}>
              <span className={styles.label}>
                {vn('Tên cô dâu & chú rể')} <span className={styles.req}>*</span>
              </span>
              <input
                ref={namesRef}
                type="text"
                className={`${styles.input} ${errors.names ? styles.invalid : ''}`}
                value={form.names}
                onChange={(e) => set('names', e.target.value)}
                placeholder="Ví dụ: Minh Anh & Hoàng Nam"
                autoComplete="off"
                aria-invalid={!!errors.names}
              />
              {errors.names && <span className={styles.error}>{errors.names}</span>}
            </label>

            <label className={styles.field}>
              <span className={styles.label}>
                {vn('Ngày tổ chức')} <span className={styles.req}>*</span>
              </span>
              <input
                ref={dateRef}
                type="date"
                className={`${styles.input} ${styles.date} ${errors.date ? styles.invalid : ''}`}
                value={form.date}
                onChange={(e) => set('date', e.target.value)}
                aria-invalid={!!errors.date}
              />
              {errors.date && <span className={styles.error}>{errors.date}</span>}
            </label>
          </div>

          <fieldset className={styles.field}>
            <div className={styles.rowsHead}>
              <legend className={styles.label}>{vn('Bài riêng (link YouTube)')}</legend>
              <button type="button" className={styles.add} onClick={() => set('requests', [...form.requests, emptyRequest()])}>
                <MusicIcon name="plus" className={styles.addIcon} />
                {vn('Thêm link')}
              </button>
            </div>
            <div className={styles.tableHead} aria-hidden="true">
              <span>Link YouTube</span>
              <span>{vn('Phát lúc')}</span>
              <span>{vn('Cắt từ')}</span>
              <span>{vn('Đến')}</span>
            </div>
            <div className={styles.requests}>
              {form.requests.map((r, i) => (
                <div key={i} className={styles.request}>
                  <select
                    className={`${styles.input} ${styles.select} ${r.stage ? '' : styles.placeholder}`}
                    value={r.stage}
                    onChange={(e) => setRequest(i, { stage: e.target.value })}
                    aria-label={`Phát lúc nào – bài ${i + 1}`}
                  >
                    <option value="">{vn('Phát lúc nào?')}</option>
                    {stages.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                    <option value="Khác">Khác</option>
                  </select>
                  <input
                    type="url"
                    inputMode="url"
                    className={`${styles.input} ${styles.url}`}
                    value={r.url}
                    onChange={(e) => setRequest(i, { url: e.target.value })}
                    placeholder="https://youtu.be/…"
                    aria-label={`Link YouTube bài ${i + 1}`}
                  />
                  <input
                    type="text"
                    inputMode="numeric"
                    className={`${styles.input} ${styles.from}`}
                    value={r.from}
                    onChange={(e) => setRequest(i, { from: e.target.value })}
                    placeholder="Từ 0:30"
                    aria-label={`Cắt từ phút – bài ${i + 1}`}
                  />
                  <input
                    type="text"
                    inputMode="numeric"
                    className={`${styles.input} ${styles.to}`}
                    value={r.to}
                    onChange={(e) => setRequest(i, { to: e.target.value })}
                    placeholder="Đến 2:15"
                    aria-label={`Cắt đến phút – bài ${i + 1}`}
                  />
                  <button
                    type="button"
                    className={styles.removeReq}
                    onClick={() => removeRequest(i)}
                    aria-label={`Xoá link ${i + 1}`}
                  >
                    <MusicIcon name="close" />
                  </button>
                </div>
              ))}
            </div>
          </fieldset>

          <label className={styles.field}>
            <span className={styles.label}>{vn('Ghi chú thêm')}</span>
            <textarea
              className={`${styles.input} ${styles.textarea}`}
              value={form.notes}
              onChange={(e) => set('notes', e.target.value)}
              placeholder="Ví dụ: Bài trao nhẫn phát nhỏ dần khi MC phát biểu…"
              rows={3}
            />
          </label>

          <div className={styles.actions}>
            <button type="submit" className={styles.send}>
              <MusicIcon name="send" />
              {vn('Gửi danh sách qua Zalo')}
            </button>
            <button type="button" className={styles.copy} onClick={onCopy}>
              <MusicIcon name="copy" />
              {vn('Sao chép phiếu')}
            </button>
          </div>
          <p className={styles.note}>
            {vn(
              'Bấm Gửi: phiếu nhạc được sao chép sẵn và Zalo mở khung chat với MC Anh Tâm – bạn chỉ cần dán (giữ ô nhập › Dán) và gửi.',
            )}
          </p>
        </form>
      </div>
    </section>
  );
});
