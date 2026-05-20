import React, { useState } from 'react';

const BookingForm = ({ selectedSeats, onSubmitBooking }) => {
  const [formData, setFormData] = useState({ name: '', phone: '', email: '' });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Ім'я є обов'язаковим";
    if (!formData.phone.trim() || !/^\+?[0-9]{10,12}$/.test(formData.phone)) {
      newErrors.phone = "Введіть коректний номер телефону (напр. 0931234567)";
    }
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Введіть коректний Email";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmitBooking(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="booking-form">
      <h3>Дані пасажира</h3>
      
      <div className="form-group">
        <label>Прізвище та ім'я *</label>
        <input 
          type="text" 
          name="name" 
          value={formData.name} 
          onChange={handleChange} 
          placeholder="Назаренко Олександр"
        />
        {errors.name && <span className="error-text">{errors.name}</span>}
      </div>

      <div className="form-group">
        <label>Телефон *</label>
        <input 
          type="text" 
          name="phone" 
          value={formData.phone} 
          onChange={handleChange} 
          placeholder="0931234567"
        />
        {errors.phone && <span className="error-text">{errors.phone}</span>}
      </div>

      <div className="form-group">
        <label>Email *</label>
        <input 
          type="email" 
          name="email" 
          value={formData.email} 
          onChange={handleChange} 
          placeholder="example@domain.com"
        />
        {errors.email && <span className="error-text">{errors.email}</span>}
      </div>

      <button 
        type="submit" 
        className="btn-confirm" 
        disabled={selectedSeats.length === 0}
      >
        Підтвердити бронювання місць: {selectedSeats.join(', ') || 'не обрано'}
      </button>
    </form>
  );
};

export default BookingForm;