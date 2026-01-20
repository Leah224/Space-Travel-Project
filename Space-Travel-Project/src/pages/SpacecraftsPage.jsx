import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import SpaceTravelApi from '../services/SpaceTravelApi';
import LoadingComponent from '../components/LoadingComponent';
import styles from './SpacecraftsPage.module.css';

const SpacecraftsPage = () => {
  const [spacecrafts, setSpacecrafts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchSpacecrafts = async () => {
    setLoading(true);
    try {
      const response = await SpaceTravelApi.getSpacecrafts();
      if (!response.isError) setSpacecrafts(response.data);
    } catch (error) {
      alert('Error fetching spacecrafts');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to destroy this spacecraft?')) {
      try {
        await SpaceTravelApi.destroySpacecraftById({ id });
        fetchSpacecrafts();
      } catch (error) {
        alert('Error deleting spacecraft');
      }
    }
  };

  useEffect(() => {
    fetchSpacecrafts();
  }, []);

  if (loading) return <LoadingComponent />;

  return (
    <div className={styles.container}>
      <h1>All Spacecrafts</h1>
      <Link to="/spacecrafts/new">Build New Spacecraft</Link>
      <ul className={styles.list}>
        {spacecrafts.map((s) => (
          <li key={s.id} className={styles.card}>
            <h3>{s.name}</h3>
            <p>Capacity: {s.capacity}</p>
            <p>{s.description}</p>
            <div className={styles.actions}>
              <button onClick={() => navigate(`/spacecrafts/${s.id}`)}>Details</button>
              <button onClick={() => handleDelete(s.id)}>Destroy</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SpacecraftsPage;
