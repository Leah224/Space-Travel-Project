import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import SpaceTravelApi from '../services/SpaceTravelApi';
import LoadingComponent from '../components/LoadingComponent';
import styles from './SpacecraftPage.module.css';

const SpacecraftPage = () => {
  const { id } = useParams();
  const [spacecraft, setSpacecraft] = useState(null);
  const [planetName, setPlanetName] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await SpaceTravelApi.getSpacecraftById({ id });
        if (!response.isError) setSpacecraft(response.data);

        const planetsResponse = await SpaceTravelApi.getPlanets();
        if (!planetsResponse.isError) {
          const planet = planetsResponse.data.find(p => p.id === response.data.currentLocation);
          setPlanetName(planet?.name || 'Unknown');
        }
      } catch (err) {
        alert('Error fetching spacecraft data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  if (loading) return <LoadingComponent />;
  if (!spacecraft) return <p>Spacecraft not found.</p>;

  return (
    <div className={styles.container}>
      <h1>{spacecraft.name}</h1>
      <p>Capacity: {spacecraft.capacity}</p>
      <p>Description: {spacecraft.description}</p>
      <p>Current Location: {planetName}</p>
      {spacecraft.pictureUrl && (
        <img src={spacecraft.pictureUrl} alt={spacecraft.name} className={styles.image} />
      )}
      <Link to="/spacecrafts">Back to Spacecrafts</Link>
    </div>
  );
};

export default SpacecraftPage;
