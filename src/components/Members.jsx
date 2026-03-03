import { members } from '../data/mockData';
import styles from './Members.module.css';

export default function Members() {
  return (
    <section id="members">
      <h2>Топ Активных Кокеток</h2>
      <div className={styles.membersContainer}>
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