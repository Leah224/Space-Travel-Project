import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SpaceTravelApi from '../services/SpaceTravelApi';
import styles from './ConstructionPage.module.css';

const ConstructionPage = () => {
  const [name, setName] = useState('');
  const [capacity, setCapacity] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !capacity || !description) {
      setError('Please fill all required fields.');
      return;
    }
    try {
      await SpaceTravelApi.buildSpacecraft({ name, capacity: parseInt(capacity), description });
      navigate('/spacecrafts');
    } catch (err) {
      alert('Error creating spacecraft');
    }
  };

  return (
    <div className={styles.container}>
      <h1>Build New Spacecraft</h1>
      {error && <p className={styles.error}>{error}</p>}
      <form onSubmit={handleSubmit} className={styles.form}>
        <input type="text" placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
        <input type="number" placeholder="Capacity" value={capacity} onChange={e => setCapacity(e.target.value)} />
        <textarea placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} />
        <button type="submit">Build</button>
      </form>
      <button onClick={() => navigate(-1)}>Back</button>
    </div>
  );
};

export default ConstructionPage;
