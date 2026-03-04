'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { authService } from '@/services/apiService';
import { RegisterRequest } from '@/types';
import GapsiLogo from '@/components/GapsiLogo';
import 'bootstrap/dist/css/bootstrap.min.css';

interface RegisterProps {
  onGoToLogin?: () => void;
}

export default function Register({ onGoToLogin }: RegisterProps) {
  const { setUser } = useAuth();
  const [formData, setFormData] = useState<RegisterRequest>({
    nombre: '',
    password: '',
    rol: '',
  });
  const [error, setError] = useState<string>('');
  const [success, setSuccess] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const response = await authService.register(formData);

      if (response.response?.token) {
        const user = {
          token: response.response.token,
          rolApp: response.response.rolApp,
          nombre: formData.nombre,
        };
        setUser(user);
        setSuccess('Usuario creado exitosamente');
        setFormData({ nombre: '', password: '', rol: '' });

        // Redirigir después de 2 segundos
        setTimeout(() => {
          // El componente se ocultará automáticamente al estar autenticado
        }, 2000);
      } else {
        setError('No se recibió token en la respuesta');
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Error en el registro'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div className="card shadow-lg" style={{ width: '100%', maxWidth: '450px' }}>
        <div className="card-body p-5">
          <div className="text-center mb-4">
            <GapsiLogo size={120} />
          </div>
          <h2 className="card-title text-center mb-4">Crear Usuario</h2>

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

          {success && (
            <div className="alert alert-success alert-dismissible fade show" role="alert">
              {success}
              <button
                type="button"
                className="btn-close"
                onClick={() => setSuccess('')}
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
                placeholder="Ingrese el nombre del usuario"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="password" className="form-label">
                Contraseña
              </label>
              <input
                type="password"
                className="form-control"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                placeholder="Ingrese la contraseña"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="rol" className="form-label">
                Rol
              </label>
              <select
                className="form-select"
                id="rol"
                name="rol"
                value={formData.rol}
                onChange={handleChange}
                required
              >
                <option value="">Seleccione un rol</option>
                <option value="admin">Admin</option>
                <option value="usuario">Usuario</option>
                <option value="proveedor">Proveedor</option>
              </select>
            </div>

            <button
              type="submit"
              className="btn btn-success w-100"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span
                    className="spinner-border spinner-border-sm me-2"
                    role="status"
                    aria-hidden="true"
                  ></span>
                  Creando...
                </>
              ) : (
                'Crear Usuario'
              )}
            </button>
          </form>

          <div className="mt-3 text-center text-muted small">
            <p>
              ¿Ya tienes cuenta?{' '}
              <button
                type="button"
                className="btn btn-link p-0"
                onClick={onGoToLogin}
                style={{ textDecoration: 'underline', cursor: 'pointer' }}
              >
                Inicia sesión
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
