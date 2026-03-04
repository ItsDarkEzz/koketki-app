# Top Active Members API Integration Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Integrate the live API endpoint for "Top Active Members" replacing the hardcoded mock data with "Fetch on Expand" loading logic.

**Architecture:** We are using simple native `fetch` with local React state (`useState`, `useEffect`) in the `Members.jsx` component to fetch the data when the section is expanded. We'll map the `messages_count` from the API to our existing `karma` display format.

**Tech Stack:** React, CSS Modules, native `fetch` API.

---

### Task 1: Add State and Fetch Logic to Members Component

**Files:**
- Modify: `src/components/Members.jsx`

**Step 1: Add new states**

```jsx
  const [isOpen, setIsOpen] = useState(false);
  // Add new states:
  const [membersData, setMembersData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
```

**Step 2: Add the fetch function**

```jsx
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
```

**Step 3: Modify the click handler to trigger fetch**

```jsx
  const handleToggle = () => {
    const newIsOpen = !isOpen;
    setIsOpen(newIsOpen);

    // Fetch if opening and we don't have data yet
    if (newIsOpen && membersData.length === 0 && !isLoading) {
      fetchTopMembers();
    }
  };
```

Update the `<h2>` onClick:
```jsx
      <h2
        onClick={handleToggle}
        style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}
      >
```

**Step 4: Update the render logic for loading/error/data states**

Replace the `{members.map(...)}` block with:

```jsx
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
```

**Step 5: Remove mockData import**

Remove this line from the top of the file:
```jsx
import { members } from '../data/mockData';
```

**Step 6: Commit**

```bash
git add src/components/Members.jsx
git commit -m "feat: integrate top members API"
```

### Task 2: Verify application builds and runs

**Step 1: Run build**

```bash
npm run build
```

**Step 2: Commit any final adjustments**

If any adjustments are needed based on the build (e.g. ESLint errors for unused imports), fix them and commit.

```bash
git add .
git commit -m "fix: resolve build issues"
```