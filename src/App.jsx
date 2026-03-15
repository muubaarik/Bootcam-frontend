import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import BootcampsPage from './pages/BootcampsPage';
import BootcampDetailPage from './pages/BootcampDetailPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AddBootcampPage from './pages/AddBootcampPage';

function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" />
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/bootcamps" element={<BootcampsPage />} />
        <Route path="/bootcamps/:id" element={<BootcampDetailPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/add-bootcamp" element={<AddBootcampPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
