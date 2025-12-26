// pages/about.js
import Navbar from '../components/Navbar';
import styles from '../styles/About.css';

export default function About() {
  return (
    <div className={styles.container}>
      <Navbar />
      <h1>About Me</h1>
      <p>Hello! I’m a frontend developer with a love for Next.js projects.</p>
    </div>
  );
}
