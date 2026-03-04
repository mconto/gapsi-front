'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { proveedoresService } from '@/services/apiService';
import { Proveedor, PaginationParams } from '@/types';
import 'bootstrap/dist/css/bootstrap.min.css';

export default function Proveedores() {
  const { user, logout } = useAuth();
  const [proveedores, setProveedores] = useState<Proveedor[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>('');
  const [selectedProveedores, setSelectedProveedores] = useState<Set<number>>(
    new Set()
  );
  const [pagination, setPagination] = useState<PaginationParams>({
    page: 0,
    size: 5,
  });

  const rolApp = user?.rolApp ?? 0;

  useEffect(() => {
    fetchProveedores();
  }, [pagination]);

  const fetchProveedores = async () => {
    if (!user?.token) {
      setError('No autenticado');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await proveedoresService.getProveedores(
        rolApp,
        pagination,
        user.token
      );

      if (response.response?.content) {
        setProveedores(response.response.content);
      } else {
        setError('No se recibieron datos');
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Error al obtener proveedores'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSelectProveedor = (id: number) => {
    const newSelected = new Set(selectedProveedores);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedProveedores(newSelected);
  };

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      const allIds = new Set(proveedores.map((p) => p.id));
      setSelectedProveedores(allIds);
    } else {
      setSelectedProveedores(new Set());
    }
  };

  const handlePageChange = (newPage: number) => {
    setPagination((prev) => ({ ...prev, page: newPage }));
  };

  const handleSizeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setPagination((prev) => ({
      ...prev,
      size: parseInt(e.target.value),
      page: 0,
    }));
  };

  const handleUpdate = () => {
    if (selectedProveedores.size === 0) {
      alert('Seleccione al menos un proveedor para actualizar');
      return;
    }
    console.log('Actualizar proveedores:', Array.from(selectedProveedores));
    // Implementar lógica de actualización
  };

  const handleViewProveedor = (id: number) => {
    console.log('Ver proveedor:', id);
    // Implementar lógica para ver detalles del proveedor
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: '#f5f5f5',
      }}
    >
      {/* Header */}
      <div
        style={{
          backgroundColor: '#f0f0f0',
          padding: '20px 30px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid #ddd',
        }}
      >
        <h3 style={{ margin: 0, color: '#333', fontSize: '18px' }}>
          e-Commerce Gapsi
        </h3>
        <button
          className="btn btn-light"
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '20px',
          }}
        >
          ⋮
        </button>
      </div>

      {/* Main Content Area */}
      <div
        style={{
          flex: 1,
          padding: '20px',
          overflowY: 'auto',
        }}
      >
        {/* Error Alert */}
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

        {/* Loading State */}
        {loading && (
          <div className="text-center p-5">
            <div className="spinner-border" role="status">
              <span className="visually-hidden">Cargando...</span>
            </div>
          </div>
        )}

        {/* Table */}
        {!loading && proveedores.length > 0 && (
          <>
            <div
              style={{
                backgroundColor: 'white',
                borderRadius: '8px',
                padding: '20px',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                marginBottom: '20px',
              }}
            >
              {/* Action Buttons */}
              <div className="mb-4">
                <button
                  className="btn btn-primary"
                  onClick={handleUpdate}
                  disabled={selectedProveedores.size === 0}
                >
                  Actualizar Seleccionados ({selectedProveedores.size})
                </button>
              </div>

              {/* Table */}
              <div className="table-responsive">
                <table className="table table-hover mb-0">
                  <thead style={{ backgroundColor: '#f8f9fa' }}>
                    <tr>
                      <th>
                        <input
                          type="checkbox"
                          checked={
                            selectedProveedores.size === proveedores.length &&
                            proveedores.length > 0
                          }
                          onChange={handleSelectAll}
                        />
                      </th>
                      <th>ID</th>
                      <th>ID Único</th>
                      <th>Nombre</th>
                      <th>Razón Social</th>
                      <th>Dirección</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {proveedores.map((proveedor) => (
                      <tr key={proveedor.id}>
                        <td>
                          <input
                            type="checkbox"
                            checked={selectedProveedores.has(proveedor.id)}
                            onChange={() => handleSelectProveedor(proveedor.id)}
                          />
                        </td>
                        <td>{proveedor.id}</td>
                        <td>{proveedor.idUnico ?? '-'}</td>
                        <td>{proveedor.nombre}</td>
                        <td>{proveedor.razonSocial}</td>
                        <td>{proveedor.direccion}</td>
                        <td>
                          <button
                            className="btn btn-sm btn-info me-2"
                            onClick={() => handleViewProveedor(proveedor.id)}
                          >
                            Ver
                          </button>
                          <button
                            className="btn btn-sm btn-primary"
                            onClick={() =>
                              setSelectedProveedores(new Set([proveedor.id]))
                            }
                          >
                            Editar
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination Controls */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginTop: '20px',
                  paddingTop: '20px',
                  borderTop: '1px solid #ddd',
                }}
              >
                <div>
                  <label htmlFor="pageSize" className="form-label me-2">
                    Registros por página:
                  </label>
                  <select
                    id="pageSize"
                    className="form-select d-inline-block"
                    style={{ width: 'auto' }}
                    value={pagination.size}
                    onChange={handleSizeChange}
                  >
                    <option value={5}>5</option>
                    <option value={10}>10</option>
                    <option value={20}>20</option>
                  </select>
                </div>

                <div>
                  <button
                    className="btn btn-outline-secondary me-2"
                    onClick={() =>
                      handlePageChange(Math.max(0, pagination.page - 1))
                    }
                    disabled={pagination.page === 0}
                  >
                    Anterior
                  </button>
                  <span className="mx-3">Página {pagination.page + 1}</span>
                  <button
                    className="btn btn-outline-secondary"
                    onClick={() => handlePageChange(pagination.page + 1)}
                    disabled={proveedores.length < pagination.size}
                  >
                    Siguiente
                  </button>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Empty State */}
        {!loading && proveedores.length === 0 && !error && (
          <div
            style={{
              backgroundColor: 'white',
              borderRadius: '8px',
              padding: '60px 20px',
              textAlign: 'center',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            }}
          >
            <p style={{ color: '#666', fontSize: '16px' }}>
              No hay proveedores registrados
            </p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div
        style={{
          backgroundColor: '#f0f0f0',
          padding: '20px 30px',
          borderTop: '1px solid #ddd',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div style={{ color: '#666', fontSize: '12px' }}>
          Usuario: {user?.nombre} | Rol:{' '}
          {user?.rolApp === 0 ? 'Usuario' : 'Admin'}
        </div>
        <button
          className="btn btn-sm btn-outline-danger"
          onClick={() => {
            logout();
            window.location.href = '/';
          }}
        >
          Cerrar Sesión
        </button>
      </div>

      {/* Version */}
      <div
        style={{
          textAlign: 'right',
          padding: '10px 30px',
          color: '#999',
          fontSize: '12px',
          backgroundColor: '#fafafa',
        }}
      >
        versión 0.0.1
      </div>
    </div>
  );
}
