import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroContent}>
        <span className={styles.heroTag}>💅 Exclusive Community</span>
        <h1>Врывайся в самый яркий чат Telegram!</h1>
        <p className={styles.heroText}>
          Гламур, стиль и бесконечный поток эмоций. Стань частью элитного комьюнити уже сегодня.
        </p>
        <a href="https://t.me/+ihhZob7kzBk3YmFi" target="_blank" rel="noreferrer" className={styles.btnRef}>
          EXPLORE CHAT
        </a>
      </div>
    </section>
  );
}