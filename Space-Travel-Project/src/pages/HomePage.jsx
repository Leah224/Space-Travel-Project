import React from 'react';
import { Link } from 'react-router-dom';
import styles from './HomePage.module.css';

const HomePage = () => {
  return (
    <div className={styles.home}>
      <h1>Welcome to Space Travel</h1>
      <p>
        Explore spacecrafts, manage planets, and help humanity evacuate Earth to a new home!
      </p>
      <nav className={styles.nav}>
        <Link to="/spacecrafts">View Spacecrafts</Link>
        <Link to="/planets">View Planets</Link>
      </nav>
    </div>
  );
};

export default HomePage;
