// components/Footer.js
import styles from '../styles/Footer.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p>© {new Date().getFullYear()} My Portfolio. All rights reserved.</p>
      <p>
        Follow me on 
        <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer"> GitHub</a> | 
        <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer"> LinkedIn</a>
      </p>
    </footer>
  );
}
