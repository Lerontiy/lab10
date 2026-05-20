import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { trainsData } from '../data/trains';
import { BookingService } from '../services/BookingService';
import WagonSelector from '../components/WagonSelector';
import SeatMap from '../components/SeatMap';
import BookingForm from '../components/BookingForm';

const Booking = () => {
  const { trainId } = useParams();
  const [train, setTrain] = useState(null);
  const [selectedWagon, setSelectedWagon] = useState(1);
  const [bookedSeats, setBookedSeats] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [notification, setNotification] = useState(null); // Заміна react-toastify

  // Завантажуємо інформацію про обраний потяг та зайняті місця
  useEffect(() => {
    const foundTrain = trainsData.find(t => t.id === trainId);
    setTrain(foundTrain);
    
    // Отримуємо збережені зайняті місця для цього потяга й вагона
    const booked = BookingService.getBookedSeats(trainId, selectedWagon);
    setBookedSeats(booked);
    setSelectedSeats([]); // скидаємо обрані місця при зміні вагона
  }, [trainId, selectedWagon]);

  const handleSeatClick = (seatNumber) => {
    setSelectedSeats(prev =>
      prev.includes(seatNumber)
        ? prev.filter(s => s !== seatNumber) // прибрати вибір
        : [...prev, seatNumber] // додати до обраних
    );
  };

  const handleBookingSubmit = async (userData) => {
    await BookingService.saveBooking(trainId, selectedWagon, selectedSeats, userData);
    
    // Показуємо кастомне красиве сповіщення про успіх
    setNotification(`Успіх! Оформлено місця [${selectedSeats.join(', ')}] у вагоні №${selectedWagon}. Дякуємо!`);
    
    // Оновлюємо карту зайнятих місць
    setBookedSeats(prev => [...prev, ...selectedSeats]);
    setSelectedSeats([]);

    // Автоматично прибираємо сповіщення через 5 секунд
    setTimeout(() => setNotification(null), 5000);
  };

  if (!train) return <div className="main-content">Потяг не знайдено...</div>;

  return (
    <div className="booking-page">
      <Link to="/" className="btn-back">⬅ Назад до розкладу рейсів</Link>
      
      {notification && (
        <div className="toast-notification">
          🎉 {notification}
        </div>
      )}

      <div className="train-summary-panel">
        <h2>Потяг № {train.trainNumber} — {train.route}</h2>
        <p><strong>Тип:</strong> {train.type} | <strong>Час відправлення:</strong> {new Date(train.departureTime).toLocaleTimeString('uk-UA', {hour: '2-digit', minute:'2-digit'})}</p>
      </div>

      <div className="booking-layout">
        <div className="left-column">
          <WagonSelector 
            selectedWagon={selectedWagon} 
            onSelectWagon={setSelectedWagon} 
          />
          <SeatMap 
            bookedSeats={bookedSeats}
            selectedSeats={selectedSeats}
            onSeatClick={handleSeatClick}
          />
        </div>
        
        <div className="right-column">
          <BookingForm 
            selectedSeats={selectedSeats}
            onSubmitBooking={handleBookingSubmit}
          />
        </div>
      </div>
    </div>
  );
};

export default Booking;