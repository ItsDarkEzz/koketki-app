import { useState } from 'react';
import { messages } from '../data/mockData';
import styles from './Feed.module.css';

export default function Feed() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredMessages = messages.filter(m =>
    m.text.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section id="feed">
      <h2>Подслушано в Чате</h2>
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
    </section>
  );
}