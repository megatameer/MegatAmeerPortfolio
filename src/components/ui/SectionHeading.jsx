import styles from './SectionHeading.module.css';

export default function SectionHeading({ number, label, title, description }) {
  return (
    <div className={styles.heading}>
      <span className={styles.eyebrow}><span>{number}</span> / {label}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
