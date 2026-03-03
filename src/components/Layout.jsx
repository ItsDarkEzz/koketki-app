import styles from './Layout.module.css';

export default function Layout({ children }) {
  return (
    <>
      <div className={styles.bgGrid}></div>
      <div className={styles.container}>{children}</div>
    </>
  );
}