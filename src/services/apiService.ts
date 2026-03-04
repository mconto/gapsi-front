import {
  LoginRequest,
  RegisterRequest,
  AuthResponse,
  ProveedoresResponse,
  PaginationParams,
} from '@/types';

const API_BASE_URL = 'http://localhost:8081/gapsi';

export const authService = {
  login: async (credentials: LoginRequest): Promise<AuthResponse> => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });

    if (!response.ok) {
      throw new Error(`Login failed: ${response.statusText}`);
    }

    return response.json();
  },

  register: async (userData: RegisterRequest): Promise<AuthResponse> => {
    const response = await fetch(`${API_BASE_URL}/auth/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      throw new Error(`Registration failed: ${response.statusText}`);
    }

    return response.json();
  },
};

export const proveedoresService = {
  getProveedores: async (
    rolApp: number,
    params: PaginationParams,
    token: string
  ): Promise<ProveedoresResponse> => {
    const query = new URLSearchParams({
      page: params.page.toString(),
      size: params.size.toString(),
    });

    const response = await fetch(
      `${API_BASE_URL}/proveedores/admin/${rolApp}?${query}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch proveedores: ${response.statusText}`);
    }

    return response.json();
  },
};
