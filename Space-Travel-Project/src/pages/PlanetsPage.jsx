import React, { useEffect, useState } from 'react';
import SpaceTravelApi from '../services/SpaceTravelApi';
import LoadingComponent from '../components/LoadingComponent';
import styles from './PlanetsPage.module.css';

const PlanetsPage = () => {
  const [planets, setPlanets] = useState([]);
  const [spacecrafts, setSpacecrafts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    try {
      const planetsResponse = await SpaceTravelApi.getPlanets();
      const spacecraftsResponse = await SpaceTravelApi.getSpacecrafts();
      if (!planetsResponse.isError) setPlanets(planetsResponse.data);
      if (!spacecraftsResponse.isError) setSpacecrafts(spacecraftsResponse.data);
    } catch (err) {
      alert('Error fetching data');
    } finally {
      setLoading(false);
    }
  };

  const handleSend = async (spacecraftId, targetPlanetId) => {
    try {
      await SpaceTravelApi.sendSpacecraftToPlanet({ spacecraftId, targetPlanetId });
      fetchData();
    } catch (err) {
      alert(err.data?.message || 'Error sending spacecraft');
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) return <LoadingComponent />;

  return (
    <div className={styles.container}>
      <h1>Planets</h1>
      {planets.map((planet) => (
        <div key={planet.id} className={styles.planetCard}>
          <h2>{planet.name} (Population: {planet.currentPopulation})</h2>
          <ul>
            {spacecrafts
              .filter(s => s.currentLocation === planet.id)
              .map(s => (
                <li key={s.id}>
                  {s.name} - Capacity: {s.capacity} 
                  <select onChange={e => handleSend(s.id, parseInt(e.target.value))} defaultValue="">
                    <option value="" disabled>Send to...</option>
                    {planets
                      .filter(p => p.id !== planet.id)
                      .map(p => (
                        <option key={p.id} value={p.id}>{p.name}</option>
                      ))}
                  </select>
                </li>
              ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default PlanetsPage;
