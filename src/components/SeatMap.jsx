import React from 'react';

const SeatMap = ({ bookedSeats, selectedSeats, onSeatClick }) => {
  const totalSeats = 32; // Стандартна кількість місць у вагоні
  const seats = Array.from({ length: totalSeats }, (_, i) => i + 1);

  return (
    <div className="seat-map-container">
      <h3>Схема місць вагона:</h3>
      
      {/* Легенда кольорів */}
      <div className="legend">
        <div className="legend-item"><span className="sample free"></span> Вільне</div>
        <div className="legend-item"><span className="sample selected"></span> Ваш вибір</div>
        <div className="legend-item"><span className="sample booked"></span> Зайняте</div>
      </div>

      <div className="wagon-body">
        <div className="seats-grid">
          {seats.map((seatNumber) => {
            const isBooked = bookedSeats.includes(seatNumber);
            const isSelected = selectedSeats.includes(seatNumber);
            
            let seatClass = 'seat free';
            if (isBooked) seatClass = 'seat booked';
            else if (isSelected) seatClass = 'seat selected';

            return (
              <button
                key={seatNumber}
                className={seatClass}
                disabled={isBooked}
                onClick={() => onSeatClick(seatNumber)}
              >
                {seatNumber}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default SeatMap;