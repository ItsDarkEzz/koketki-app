import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.socials}>
          <span>💅</span>
          <span>✨</span>
          <span>🥂</span>
        </div>
        <p className={styles.copyright}>© 2023 KOKETKI Community. All rights reserved.</p>
      </div>
    </footer>
  );
}