import { useState } from 'react';
import styles from './Admins.module.css';

export default function Admins() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section id="admins">
      <h2
        onClick={() => setIsOpen(!isOpen)}
        style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}
      >
        Администрация
        <span style={{
          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
          transition: 'transform 0.3s ease',
          fontSize: '1.5rem'
        }}>
          ▼
        </span>
      </h2>

      <div
        className={styles.adminsGrid}
        style={{
          display: isOpen ? 'grid' : 'none',
          animation: isOpen ? 'fadeIn 0.3s ease-out' : 'none'
        }}
      >
        <div className="glass-card">
          <div className={styles.adminAvatar}>
            <img src="/yank.png" alt="Admin Katenka" />
          </div>
          <span className={styles.adminRole}>Генерал-майор</span>
          <h3>Янк ✨</h3>
          <p className={styles.adminQuote}>
            "Создаем вайб, который невозможно забыть. Правила просты: сияй или уходи."
          </p>
        </div>

        <div className="glass-card">
          <div className={styles.adminAvatar}>
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Vika&backgroundColor=ffdfbf" alt="Admin Vika" />
          </div>
          <span className={styles.adminRole}>Полковник</span>
          <h3>Лелюсик</h3>
          <p className={styles.adminQuote}>
            "Здесь только позитив и поддержка. Хейтеры остаются за бортом."
          </p>
        </div>

        <div className="glass-card">
          <div className={styles.adminAvatar}>
            <img src="/ivan.png" alt="Admin Sasha" />
          </div>
          <span className={styles.adminRole}>Полковник</span>
          <h3>Ванька</h3>
          <p className={styles.adminQuote}>
            "Конченный"
          </p>
        </div>

      </div>
    </section>
  );
}