import React from "react";
import styles from "./Profile.module.css";

function Profile({ user }) {
  return (
    <div className={styles.card}>
      <img
        src={user.avatar_url}
        alt="avatar"
        className={styles.avatar}
      />
      <h2 className={styles.name}>{user.name || "No Name"}</h2>
      <p className={styles.username}>@{user.login}</p>
      <p className={styles.bio}>{user.bio}</p>

      <div className={styles.stats}>
        <span>👥 Followers: {user.followers}</span>
        <span>🔗 Following: {user.following}</span>
        <span>📦 Repos: {user.public_repos}</span>
      </div>

      <a
        href={user.html_url}
        target="_blank"
        rel="noreferrer"
        className={styles.link}
      >
        View Profile
      </a>
    </div>
  );
}

export default Profile;
