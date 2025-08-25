import React from "react";
import styles from "./Repos.module.css";

function Repos({ repos }) {
  return (
    <div className={styles.container}>
      <h3 className={styles.heading}>⭐ Top Repositories</h3>
      <ul className={styles.list}>
        {repos.map((repo) => (
          <li key={repo.id} className={styles.item}>
            <a
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
              className={styles.repoLink}
            >
              {repo.name}
            </a>
            <span className={styles.stars}>⭐ {repo.stargazers_count}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Repos;
