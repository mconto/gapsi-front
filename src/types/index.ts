// Auth types
export interface LoginRequest {
  nombre: string;
  pwd: string;
}

export interface RegisterRequest {
  nombre: string;
  password: string;
  rol: string;
}

export interface AuthResponse {
  response: {
    token: string;
    rolApp?: number;
  };
}

export interface User {
  token: string;
  rolApp?: number;
  nombre?: string;
}

// Provider types
export interface Proveedor {
  id: number;
  idUnico?: string | null;
  nombre: string;
  razonSocial: string;
  direccion: string;
}

export interface ProveedoresResponse {
  response: {
    content: Proveedor[];
  };
}

export interface PaginationParams {
  page: number;
  size: number;
}
