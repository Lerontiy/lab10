import React from 'react';
import TrainCard from './TrainCard';

const TrainList = ({ trains }) => {
  if (trains.length === 0) {
    return (
      <div className="empty-state">
        За вашим запитом потягів не знайдено. Спробуйте змінити маршрут.
      </div>
    );
  }

  return (
    <div className="train-list">
      {trains.map(train => (
        <TrainCard key={train.id} train={train} />
      ))}
    </div>
  );
};

export default TrainList;