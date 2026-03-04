import { useState } from 'react';
import styles from './Members.module.css';

export default function Members() {
  const [isOpen, setIsOpen] = useState(false);
  const [membersData, setMembersData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchTopMembers = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch('https://api.thecortes.ru/v1/chats/getTopChat?chat_id=-1003370618447&k=5');
      if (!response.ok) {
        throw new Error('Не удалось загрузить данные');
      }
      const data = await response.json();

      // Map API data to our format
      if (data && data.top_members) {
        const formattedData = data.top_members.map((member, index) => ({
          id: index,
          name: member.name,
          status: 'Участник', // Default fallback since API doesn't have status
          karma: member.messages_count
        }));
        setMembersData(formattedData);
      } else {
        throw new Error('Неверный формат данных');
      }
    } catch (err) {
      setError(err.message || 'Произошла ошибка');
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggle = () => {
    const newIsOpen = !isOpen;
    setIsOpen(newIsOpen);

    // Fetch if opening and we don't have data yet
    if (newIsOpen && membersData.length === 0 && !isLoading) {
      fetchTopMembers();
    }
  };

  return (
    <section id="members">
      <h2
        onClick={handleToggle}
        style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}
      >
        Топ Активных Кокеток
      </h2>

      <div
        className={styles.membersContainer}
        style={{
          display: isOpen ? 'flex' : 'none',
          animation: isOpen ? 'fadeIn 0.3s ease-out' : 'none'
        }}
      >
        {isLoading && <div style={{ textAlign: 'center', padding: '20px' }}>Загрузка топ-5...</div>}
        {error && <div style={{ textAlign: 'center', padding: '20px', color: 'red' }}>{error}</div>}

        {!isLoading && !error && membersData.map((m, index) => (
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
