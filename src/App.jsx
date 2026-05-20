import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Booking from './pages/Booking'; // Імпортуємо нову сторінку
import './index.css';

function App() {
  return (
    <div className="app-container">
      <header className="navbar">
        <div className="logo">🚆 УкрЗалізниця (Clone)</div>
      </header>
      
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/booking/:trainId" element={<Booking />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;