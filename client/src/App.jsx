import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import LandingPage from './pages/LandingPage';
import CompaniesPage from './pages/CompaniesPage';
import ActivationPage from './pages/ActivationPage';
import RegisterPage from './pages/RegisterPage';
import DashboardLayout from './components/DashboardLayout';
import DashboardHome from './pages/dashboard/DashboardHome';
import MyLink from './pages/dashboard/MyLink';
import Indications from './pages/dashboard/Indications';
import Payments from './pages/dashboard/Payments';
import Account from './pages/dashboard/Account';
import { Outlet } from 'react-router-dom';
import './index.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Public Routes with Header and Footer */}
          <Route element={<><Header /><Outlet /><Footer /></>}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/companies" element={<CompaniesPage />} />
            <Route path="/ativar-conta" element={<ActivationPage />} />
            <Route path="/cadastro-completo" element={<RegisterPage />} />
          </Route>

          {/* Dashboard Routes */}
          <Route path="/painel" element={<DashboardLayout />}>
            <Route index element={<DashboardHome />} />
            <Route path="meu-link" element={<MyLink />} />
            <Route path="indicacoes" element={<Indications />} />
            <Route path="pagamentos" element={<Payments />} />
            <Route path="conta" element={<Account />} />
          </Route>
        </Routes>
      </div>

    </Router>
  );
}

export default App;
