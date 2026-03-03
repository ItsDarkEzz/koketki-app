import { useState } from 'react';
import { messages } from '../data/mockData';
import styles from './Feed.module.css';

export default function Feed() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const filteredMessages = messages.filter(m =>
    m.text.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section id="feed">
      <h2
        onClick={() => setIsOpen(!isOpen)}
        style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}
      >
        Подслушано в Чате
        <span style={{
          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
          transition: 'transform 0.3s ease',
          fontSize: '1.5rem'
        }}>
          ▼
        </span>
      </h2>

      <div
        style={{
          display: isOpen ? 'block' : 'none',
          animation: isOpen ? 'fadeIn 0.3s ease-out' : 'none'
        }}
      >
        <div className={styles.searchBar}>
          <input
            type="text"
            className={styles.searchInput}
            placeholder="🔍 Найти сообщение..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className={styles.messagesFeed}>
          {filteredMessages.map((m) => (
            <div key={m.id} className={styles.chatBubble}>
              <div className={styles.chatHeader}>
                <span className={styles.chatUser}>{m.user}</span>
                <span className={styles.chatTime}>{m.time}</span>
              </div>
              <p>{m.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}