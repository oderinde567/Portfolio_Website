// pages/index.js
import Navbar from '../components/Navbar.css';
import Footer from '../components/Footer.css';
import styles from '../styles/Home.css';
import Image from 'next/Image';

export default function Home() {
  return (
    <div className={styles.container}>
      <Navbar />
      <h1>Welcome to My Portfolio</h1>
      <Image src="/profile.jpg" alt="Profile" width={200} height={200} />
      <p>I am a web developer passionate about building awesome apps!</p>
      <Footer />
    </div>
  );
}
