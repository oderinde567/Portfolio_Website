// pages/projects.js
import Navbar from '../components/Navbar';
import styles from '../styles/Projects.css';

export default function Projects() {
  const projects = [
    { id: 1, name: "Project One", description: "My first project" },
    { id: 2, name: "Project Two", description: "Another cool project" }
  ];

  return (
    <div className={styles.container}>
      <Navbar />
      <h1>My Projects</h1>
      <ul>
        {projects.map(p => (
          <li key={p.id}>
            <h2>{p.name}</h2>
            <p>{p.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
