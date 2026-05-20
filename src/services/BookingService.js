// Ключ для збереження даних у локальному сховищі
const STORAGE_KEY = 'uz_bookings_data';

export const BookingService = {
  // Отримати карту заброньованих місць із localStorage
  getBookedSeats: (trainId, wagonNumber) => {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) {
      // Початкові дефолтні заброньовані місця для демонстрації
      return [3, 7, 12, 14, 22]; 
    }
    const bookings = JSON.parse(data);
    return bookings[`${trainId}_${wagonNumber}`] || [3, 7, 12, 14, 22];
  },

  // Зберегти нові заброньовані місця
  saveBooking: async (trainId, wagonNumber, seatNumbers, userData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const data = localStorage.getItem(STORAGE_KEY);
        const bookings = data ? JSON.parse(data) : {};
        
        const key = `${trainId}_${wagonNumber}`;
        const currentBooked = bookings[key] || [3, 7, 12, 14, 22];
        
        // Об'єднуємо старі заброньовані місця з новими обраними
        bookings[key] = [...currentBooked, ...seatNumbers];
        localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
        
        console.log(`Квитки заброньовано на ім'я ${userData.name}. Місця:`, seatNumbers);
        resolve({ success: true });
      }, 600); // імітація запиту до API
    });
  }
};