import React, { useState } from 'react';
import TrainList from '../components/TrainList';
import { trainsData } from '../data/trains';

const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [departure, setDeparture] = useState('');
  const [arrival, setArrival] = useState('');

  // Логіка фільтрації
  const filteredTrains = trainsData.filter(train => {
    const matchesSearch = train.trainNumber.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          train.route.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesDeparture = departure ? train.departureCity.toLowerCase().includes(departure.toLowerCase()) : true;
    const matchesArrival = arrival ? train.arrivalCity.toLowerCase().includes(arrival.toLowerCase()) : true;

    return matchesSearch && matchesDeparture && matchesArrival;
  });

  return (
    <div className="home-page">
      <div className="search-section">
        <h1>Пошук залізничних квитків</h1>
        <div className="search-filters">
          <input 
            type="text" 
            placeholder="Номер потяга..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          <div className="route-inputs">
            <input 
              type="text" 
              placeholder="Звідки (напр. Київ)" 
              value={departure}
              onChange={(e) => setDeparture(e.target.value)}
              className="search-input"
            />
            <span className="arrow-icon">➔</span>
            <input 
              type="text" 
              placeholder="Куди (напр. Львів)" 
              value={arrival}
              onChange={(e) => setArrival(e.target.value)}
              className="search-input"
            />
          </div>
        </div>
      </div>

      <div className="results-section">
        <h2>Доступні рейси ({filteredTrains.length})</h2>
        <TrainList trains={filteredTrains} />
      </div>
    </div>
  );
};

export default Home;