import React from 'react';
import { Link } from 'react-router-dom';

const formatTime = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit' });
};

const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('uk-UA', { day: '2-digit', month: 'short' });
};

const TrainCard = ({ train }) => {
  return (
    <div className="train-card">
      <div className="train-header">
        <span className="train-number">{train.trainNumber}</span>
        <span className="train-type">{train.type}</span>
      </div>
      
      <div className="train-route-info">
        <div className="station">
          <div className="time">{formatTime(train.departureTime)}</div>
          <div className="city">{train.departureCity}</div>
          <div className="date">{formatDate(train.departureTime)}</div>
        </div>
        
        <div className="duration-line">
          <span className="duration-text">{train.duration}</span>
          <div className="line"></div>
        </div>
        
        <div className="station text-right">
          <div className="time">{formatTime(train.arrivalTime)}</div>
          <div className="city">{train.arrivalCity}</div>
          <div className="date">{formatDate(train.arrivalTime)}</div>
        </div>
      </div>

      <div className="train-footer">
        <div className="price">Від {train.price} ₴</div>
        {/* Кнопка "Вибрати місця" веде на сторінку бронювання (Лаб 10) */}
        <Link to={`/booking/${train.id}`} className="btn-book">Вибрати місця</Link>
      </div>
    </div>
  );
};

export default TrainCard;