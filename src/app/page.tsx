'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import Login from '@/components/Login';
import Register from '@/components/Register';
import Welcome from '@/components/Welcome';
import Proveedores from '@/components/Proveedores';
import 'bootstrap/dist/css/bootstrap.min.css';

type ViewType = 'login' | 'register' | 'welcome' | 'proveedores';

export default function Home() {
  const { isAuthenticated, user, logout } = useAuth();
  const [currentView, setCurrentView] = useState<ViewType>('login');

  // Mostrar bienvenida cuando se autentica
  React.useEffect(() => {
    if (isAuthenticated && user && currentView === 'login') {
      setCurrentView('welcome');
    }
  }, [isAuthenticated, user, currentView]);

  // Vista autenticado: Proveedores
  if (isAuthenticated && user && currentView === 'proveedores') {
    return <Proveedores />;
  }

  // Vista Welcome
  if (isAuthenticated && user && currentView === 'welcome') {
    return (
      <Welcome
        onContinue={() => setCurrentView('proveedores')}
      />
    );
  }

  // Vista no autenticado: Login/Register
  return (
    <div>
      <nav className="navbar navbar-dark bg-dark mb-5">
        <div className="container-fluid">
          <span className="navbar-brand mb-0 h1">GapsiF - Sistema de Autenticación</span>
        </div>
      </nav>

      <div className="container-fluid">
        <div className="d-flex justify-content-center gap-3 mb-4">
          <button
            className={`btn ${
              currentView === 'login'
                ? 'btn-primary'
                : 'btn-outline-primary'
            }`}
            onClick={() => setCurrentView('login')}
          >
            Iniciar Sesión
          </button>
          <button
            className={`btn ${
              currentView === 'register'
                ? 'btn-success'
                : 'btn-outline-success'
            }`}
            onClick={() => setCurrentView('register')}
          >
            Crear Usuario
          </button>
        </div>

        <div>
          {currentView === 'login' && <Login onGoToRegister={() => setCurrentView('register')} />}
          {currentView === 'register' && <Register onGoToLogin={() => setCurrentView('login')} />}
        </div>
      </div>
    </div>
  );
}
