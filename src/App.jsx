import React, { useState } from "react";
import SearchBar from "./components/SearchBar";
import Profile from "./components/Profile";
import Repos from "./components/Repos";
import styles from "./App.module.css";

function App() {
  const [userData, setUserData] = useState(null);
  const [repos, setRepos] = useState([]);
  const [error, setError] = useState("");

  const fetchGitHubUser = async (username) => {
    try {
      setError("");
      setUserData(null);
      setRepos([]);

      const userRes = await fetch(`https://api.github.com/users/${username}`);
      if (!userRes.ok) throw new Error("User not found");
      const userData = await userRes.json();

      const repoRes = await fetch(
        `https://api.github.com/users/${username}/repos?sort=stars&per_page=5`
      );
      const repoData = await repoRes.json();

      setUserData(userData);
      setRepos(repoData);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>🔍 GitHub Profile Checker</h1>
      <SearchBar onSearch={fetchGitHubUser} />
      {error && <p className={styles.error}>{error}</p>}
      {userData && <Profile user={userData} />}
      {repos.length > 0 && <Repos repos={repos} />}
    </div>
  );
}

export default App;
