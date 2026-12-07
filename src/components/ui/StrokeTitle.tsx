import styles from './StrokeTitle.module.scss';

interface StrokeTitleProps {
  /** 채워진 글자 */
  solid: string;
  /** 외곽선만 있는 글자 */
  stroke: string;
  /** 부모 섹션이 활성화되면 등장 */
  active?: boolean;
  id?: string;
}

export default function StrokeTitle({ solid, stroke, active = true, id }: StrokeTitleProps) {
  return (
    <h2 id={id} className={styles.title} data-active={active}>
      {solid}
      <em className={styles.stroke}>{stroke}</em>
    </h2>
  );
}
