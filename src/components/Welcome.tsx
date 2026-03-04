'use client';

import React from 'react';
import { useAuth } from '@/context/AuthContext';
import Image from 'next/image';
import 'bootstrap/dist/css/bootstrap.min.css';

interface WelcomeProps {
  onContinue: () => void;
}

export default function Welcome({ onContinue }: WelcomeProps) {
  const { user } = useAuth();

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
      }}
    >
      {/* Header */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          padding: '20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <h3 style={{ margin: 0, color: '#333' }}>e-Commerce Gapsi</h3>
        <button
          className="btn btn-light"
          style={{
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          ⋮
        </button>
      </div>

      {/* Card */}
      <div
        className="card shadow"
        style={{
          width: '100%',
          maxWidth: '500px',
          borderRadius: '10px',
          border: 'none',
        }}
      >
        <div
          className="card-body"
          style={{
            padding: '60px 40px',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          {/* User Photo Circle */}
          <div
            style={{
              width: '150px',
              height: '150px',
              borderRadius: '50%',
              border: '4px solid #0099cc',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '40px',
              backgroundColor: '#f0f8ff',
              overflow: 'hidden',
            }}
          >
            <Image
              src="/user-photo.jpeg"
              alt="Foto del usuario"
              width={150}
              height={150}
              style={{
                objectFit: 'cover',
                width: '100%',
                height: '100%',
              }}
            />
          </div>

          {/* Welcome Text */}
          <h4
            style={{
              color: '#666',
              marginBottom: '40px',
              fontSize: '24px',
              fontWeight: '300',
            }}
          >
            Bienvenido {user?.nombre || 'Usuario'}
          </h4>

          {/* Continue Button */}
          <button
            onClick={onContinue}
            style={{
              backgroundColor: '#0099cc',
              color: 'white',
              border: 'none',
              padding: '15px 60px',
              fontSize: '18px',
              borderRadius: '5px',
              cursor: 'pointer',
              fontWeight: '500',
              transition: 'background-color 0.3s',
            }}
            onMouseOver={(e) => {
              (e.target as HTMLButtonElement).style.backgroundColor =
                '#0077aa';
            }}
            onMouseOut={(e) => {
              (e.target as HTMLButtonElement).style.backgroundColor =
                '#0099cc';
            }}
          >
            Continuar
          </button>
        </div>
      </div>

      {/* Footer Version */}
      <div
        style={{
          position: 'absolute',
          bottom: '20px',
          right: '20px',
          color: '#999',
          fontSize: '12px',
        }}
      >
        versión 0.0.1
      </div>
    </div>
  );
}
