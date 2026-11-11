import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import CitizenDashboard from './pages/CitizenDashboard';
import EventSearch from './pages/EventSearch';
import AdminDashboard from './pages/AdminDashboard';
import DeptManagerDashboard from './pages/DeptManagerDashboard';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<CitizenDashboard />} />
          <Route path="/events" element={<EventSearch />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/manager" element={<DeptManagerDashboard />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
