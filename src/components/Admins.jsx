import styles from './Admins.module.css';

export default function Admins() {
  return (
    <section id="admins">
      <h2>Королевы Чата</h2>
      <div className={styles.adminsGrid}>

        <div className="glass-card">
          <div className={styles.adminAvatar}>
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Katenka&backgroundColor=b6e3f4" alt="Admin Katenka" />
          </div>
          <span className={styles.adminRole}>Founder</span>
          <h3>Katenka ✨</h3>
          <p className={styles.adminQuote}>
            "Создаем вайб, который невозможно забыть. Правила просты: сияй или уходи."
          </p>
        </div>

        <div className="glass-card">
          <div className={styles.adminAvatar}>
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Vika&backgroundColor=ffdfbf" alt="Admin Vika" />
          </div>
          <span className={styles.adminRole}>Moderator</span>
          <h3>Vika 🥂</h3>
          <p className={styles.adminQuote}>
            "Здесь только позитив и поддержка. Хейтеры остаются за бортом."
          </p>
        </div>

        <div className="glass-card">
          <div className={styles.adminAvatar}>
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sasha&backgroundColor=c0aede" alt="Admin Sasha" />
          </div>
          <span className={styles.adminRole}>Event Manager</span>
          <h3>Sasha 🎀</h3>
          <p className={styles.adminQuote}>
            "Каждую пятницу устраиваем онлайн-вечеринки. Готовь лучшие стикеры!"
          </p>
        </div>

      </div>
    </section>
  );
}