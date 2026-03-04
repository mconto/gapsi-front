'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { authService } from '@/services/apiService';
import { LoginRequest } from '@/types';
import GapsiLogo from '@/components/GapsiLogo';
import 'bootstrap/dist/css/bootstrap.min.css';

interface LoginProps {
  onGoToRegister?: () => void;
}

export default function Login({ onGoToRegister }: LoginProps) {
  const { setUser } = useAuth();
  const [formData, setFormData] = useState<LoginRequest>({
    nombre: '',
    pwd: '',
  });
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await authService.login(formData);
      
      if (response.response?.token) {
        const user = {
          token: response.response.token,
          rolApp: response.response.rolApp,
          nombre: formData.nombre,
        };
        setUser(user);
        setFormData({ nombre: '', pwd: '' });
      } else {
        setError('No se recibió token en la respuesta');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error en el login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div className="card shadow-lg" style={{ width: '100%', maxWidth: '400px' }}>
        <div className="card-body p-5">
          <div className="text-center mb-4">
            <GapsiLogo size={120} />
          </div>
          <h2 className="card-title text-center mb-4">Iniciar Sesión</h2>

          {error && (
            <div className="alert alert-danger alert-dismissible fade show" role="alert">
              {error}
              <button
                type="button"
                className="btn-close"
                onClick={() => setError('')}
              ></button>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="nombre" className="form-label">
                Nombre
              </label>
              <input
                type="text"
                className="form-control"
                id="nombre"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                required
                placeholder="Ingrese su nombre"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="pwd" className="form-label">
                Contraseña
              </label>
              <input
                type="password"
                className="form-control"
                id="pwd"
                name="pwd"
                value={formData.pwd}
                onChange={handleChange}
                required
                placeholder="Ingrese su contraseña"
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span
                    className="spinner-border spinner-border-sm me-2"
                    role="status"
                    aria-hidden="true"
                  ></span>
                  Cargando...
                </>
              ) : (
                'Iniciar Sesión'
              )}
            </button>
          </form>

          <div className="mt-3 text-center text-muted small">
            <p>
              ¿No tienes cuenta?{' '}
              <button
                type="button"
                className="btn btn-link p-0"
                onClick={onGoToRegister}
                style={{ textDecoration: 'underline', cursor: 'pointer' }}
              >
                Ve al módulo de registro
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
