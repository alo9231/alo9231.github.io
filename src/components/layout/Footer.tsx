import Image from 'next/image';
import { SITE } from '@/data/site';
import styles from './Footer.module.scss';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div>
        <p className={styles.text}>© 2026 {SITE.url.replace('https://', '')}</p>
        <p className={styles.text}>{SITE.status}</p>
        <Image className={styles.cat} src="/images/cat.gif" alt="" width={40} height={41} />
      </div>
    </footer>
  );
}
