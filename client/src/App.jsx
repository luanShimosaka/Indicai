import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import LandingPage from './pages/LandingPage';
import CompaniesPage from './pages/CompaniesPage';
import './index.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/companies" element={<CompaniesPage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
