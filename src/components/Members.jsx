import { useState } from 'react';
import { members } from '../data/mockData';
import styles from './Members.module.css';

export default function Members() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section id="members">
      <h2
        onClick={() => setIsOpen(!isOpen)}
        style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}
      >
        Топ Активных Кокеток
        <span style={{
          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
          transition: 'transform 0.3s ease',
          fontSize: '1.5rem'
        }}>
          ▼
        </span>
      </h2>

      <div
        className={styles.membersContainer}
        style={{
          display: isOpen ? 'flex' : 'none',
          animation: isOpen ? 'fadeIn 0.3s ease-out' : 'none'
        }}
      >
        {members.map((m, index) => (
          <div key={m.id} className={styles.memberRow}>
            <div className={styles.rankBadge}>{index + 1}</div>
            <div className={styles.memberInfo}>
              <span className={styles.memberName}>{m.name}</span>
              <span className={styles.memberStatus}>{m.status}</span>
            </div>
            <div className={styles.memberKarma}>
              {m.karma.toLocaleString()} ✨
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}